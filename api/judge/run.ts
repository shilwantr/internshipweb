import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { IncomingMessage, ServerResponse } from 'http';

type SupportedLanguage = 'cpp' | 'c' | 'java' | 'python';
type CompareMode = 'exact' | 'unordered_lines' | 'unordered_tokens' | 'float_1e5';

interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
  explanation?: string;
}

interface StoredProblem {
  compareMode: CompareMode;
  timeLimitMs: number;
  testCases: TestCase[];
}

interface RawExecResult {
  stdout: string;
  stderr: string;
  compileOutput: string;
  statusCode: 'OK' | 'COMPILE_ERROR' | 'RUNTIME_ERROR' | 'TLE';
  timeMs: number;
  memoryKb: number;
}

const MAX_CODE_BYTES = 32 * 1024; // 32 KB
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;

const VALID_LANGUAGES = new Set<SupportedLanguage>(['cpp', 'c', 'java', 'python']);
const JUDGE0_LANG_ID: Record<SupportedLanguage, number> = {
  cpp: 54,
  c: 50,
  java: 62,
  python: 71,
};
const PISTON_LANG: Record<SupportedLanguage, { language: string; version: string }> = {
  cpp: { language: 'c++', version: '*' },
  c: { language: 'c', version: '*' },
  java: { language: 'java', version: '*' },
  python: { language: 'python', version: '*' },
};
const ONLINECOMPILER_LANG: Record<SupportedLanguage, string> = {
  cpp: 'g++-15',
  c: 'gcc-15',
  java: 'openjdk-25',
  python: 'python-3.14',
};

const ipHits = new Map<string, number[]>();
let cachedProblems: Record<string, StoredProblem> | null = null;

function loadProblems(): Record<string, StoredProblem> {
  if (cachedProblems) return cachedProblems;
  const dir = path.dirname(fileURLToPath(import.meta.url));
  const raw = fs.readFileSync(path.join(dir, 'problems.json'), 'utf8');
  cachedProblems = JSON.parse(raw) as Record<string, StoredProblem>;
  return cachedProblems;
}

function normalizeOutput(raw: string): string {
  return raw
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

function outputsMatch(actualRaw: string, expectedRaw: string, mode: CompareMode = 'exact'): boolean {
  const actual = normalizeOutput(actualRaw);
  const expected = normalizeOutput(expectedRaw);

  if (mode === 'exact') return actual === expected;

  if (mode === 'unordered_lines') {
    const a = actual ? actual.split('\n').sort() : [];
    const b = expected ? expected.split('\n').sort() : [];
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }

  if (mode === 'unordered_tokens') {
    const a = actual.split(/\s+/).filter(Boolean).sort();
    const b = expected.split(/\s+/).filter(Boolean).sort();
    return a.length === b.length && a.every((v, i) => v === b[i]);
  }

  if (mode === 'float_1e5') {
    const a = actual.split(/\s+/).filter(Boolean).map(Number);
    const b = expected.split(/\s+/).filter(Boolean).map(Number);
    return a.length === b.length && a.every((v, i) => !Number.isNaN(v) && Math.abs(v - b[i]) <= 1e-5);
  }

  return actual === expected;
}

async function executeSingleCase(
  language: SupportedLanguage,
  sourceCode: string,
  stdin: string,
  timeLimitSec = 2
): Promise<RawExecResult> {
  const provider = (process.env.EXECUTION_PROVIDER || 'judge0').toLowerCase();

  if (provider === 'onlinecompiler') {
    const apiKey = process.env.ONLINECOMPILER_API_KEY;
    if (!apiKey) {
      throw new Error(
        'ONLINECOMPILER_API_KEY is not set in Vercel. Add EXECUTION_PROVIDER=onlinecompiler and ONLINECOMPILER_API_KEY in Vercel Project Settings → Environment Variables, then redeploy.'
      );
    }

    const endpoint =
      process.env.ONLINECOMPILER_API_URL || 'https://api.onlinecompiler.io/api/run-code-sync/';

    const compilerOverride: Record<SupportedLanguage, string> = {
      cpp: process.env.ONLINECOMPILER_CPP_COMPILER || ONLINECOMPILER_LANG.cpp,
      c: process.env.ONLINECOMPILER_C_COMPILER || ONLINECOMPILER_LANG.c,
      java: process.env.ONLINECOMPILER_JAVA_COMPILER || ONLINECOMPILER_LANG.java,
      python: process.env.ONLINECOMPILER_PYTHON_COMPILER || ONLINECOMPILER_LANG.python,
    };

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        compiler: compilerOverride[language],
        code: sourceCode,
        input: stdin,
      }),
    });

    const data = (await res.json()) as {
      output?: string;
      error?: string;
      status?: string;
      exit_code?: number;
      time?: number | string;
      memory?: number;
      detail?: string;
    };

    if (!res.ok) {
      throw new Error(
        data.detail || data.error || `OnlineCompiler request failed with HTTP ${res.status}`
      );
    }

    const errText = data.error || '';
    const statusLower = String(data.status || '').toLowerCase();
    const isCompileErr =
      statusLower.includes('compile') ||
      (data.exit_code !== 0 &&
        /error:|SyntaxError|cannot find symbol|undefined reference/i.test(errText));
    const isTle = statusLower.includes('time') || statusLower.includes('timeout');

    let statusCode: RawExecResult['statusCode'] = 'OK';
    if (isTle) statusCode = 'TLE';
    else if (isCompileErr) statusCode = 'COMPILE_ERROR';
    else if ((data.exit_code ?? 0) !== 0 || statusLower === 'error') statusCode = 'RUNTIME_ERROR';

    const rawTime = typeof data.time === 'string' ? parseFloat(data.time) : Number(data.time || 0);

    return {
      stdout: data.output || '',
      stderr: isCompileErr ? '' : errText,
      compileOutput: isCompileErr ? errText : '',
      statusCode,
      timeMs: Number.isFinite(rawTime) ? Math.round(rawTime * 1000) : 0,
      memoryKb: data.memory ? Math.round(data.memory / 1024) : 0,
    };
  }

  if (provider === 'piston') {
    const pistonUrl = process.env.PISTON_SELF_HOSTED_URL;
    if (!pistonUrl) {
      throw new Error('PISTON_SELF_HOSTED_URL is not configured in Vercel environment variables.');
    }

    const rt = PISTON_LANG[language];
    const res = await fetch(pistonUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        language: rt.language,
        version: rt.version,
        files: [{ name: language === 'java' ? 'Main.java' : undefined, content: sourceCode }],
        stdin,
        run_timeout: timeLimitSec * 1000,
      }),
    });

    if (!res.ok) {
      throw new Error(`Piston execution request failed with HTTP ${res.status}`);
    }

    const data = (await res.json()) as {
      compile?: { code?: number; stderr?: string; output?: string };
      run?: { code?: number; signal?: string; stdout?: string; stderr?: string };
    };

    if (data.compile && data.compile.code !== 0) {
      return {
        stdout: '',
        stderr: data.compile.stderr || '',
        compileOutput: data.compile.output || data.compile.stderr || 'Compilation failed',
        statusCode: 'COMPILE_ERROR',
        timeMs: 0,
        memoryKb: 0,
      };
    }

    const timedOut = data.run?.signal === 'SIGKILL';
    return {
      stdout: data.run?.stdout || '',
      stderr: data.run?.stderr || '',
      compileOutput: '',
      statusCode: timedOut ? 'TLE' : data.run?.code === 0 ? 'OK' : 'RUNTIME_ERROR',
      timeMs: 0,
      memoryKb: 0,
    };
  }

  // Default: Judge0 CE
  const apiUrl = (process.env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com').replace(/\/$/, '');
  const apiKey = process.env.JUDGE0_API_KEY;
  if (!apiKey && apiUrl.includes('rapidapi.com')) {
    throw new Error(
      'JUDGE0_API_KEY is not set in Vercel. Add EXECUTION_PROVIDER, JUDGE0_API_URL, JUDGE0_API_KEY, and JUDGE0_API_HOST in Vercel Project Settings → Environment Variables, then redeploy.'
    );
  }

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (apiKey) {
    headers['X-RapidAPI-Key'] = apiKey;
    headers['X-Auth-Token'] = apiKey;
  }
  if (process.env.JUDGE0_API_HOST) {
    headers['X-RapidAPI-Host'] = process.env.JUDGE0_API_HOST;
  }

  const res = await fetch(`${apiUrl}/submissions?base64_encoded=true&wait=true`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      language_id: JUDGE0_LANG_ID[language],
      source_code: Buffer.from(sourceCode, 'utf8').toString('base64'),
      stdin: Buffer.from(stdin, 'utf8').toString('base64'),
      cpu_time_limit: timeLimitSec,
    }),
  });

  if (!res.ok) {
    throw new Error(`Judge0 request failed with HTTP ${res.status}`);
  }

  const data = (await res.json()) as {
    stdout?: string | null;
    stderr?: string | null;
    compile_output?: string | null;
    time?: string | null;
    memory?: number | null;
    status?: { id?: number };
  };

  const decode = (v?: string | null) => (v ? Buffer.from(v, 'base64').toString('utf8') : '');
  const statusId = data.status?.id ?? 0;

  let statusCode: RawExecResult['statusCode'] = 'OK';
  if (statusId === 6) statusCode = 'COMPILE_ERROR';
  else if (statusId === 5) statusCode = 'TLE';
  else if (statusId >= 7 && statusId <= 14) statusCode = 'RUNTIME_ERROR';

  return {
    stdout: decode(data.stdout),
    stderr: decode(data.stderr),
    compileOutput: decode(data.compile_output),
    statusCode,
    timeMs: Math.round(parseFloat(data.time || '0') * 1000),
    memoryKb: data.memory || 0,
  };
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function readRawBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, statusCode: number, body: Record<string, unknown>) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(body));
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method === 'GET') {
    const provider = (process.env.EXECUTION_PROVIDER || 'judge0').toLowerCase();
    return sendJson(res, 200, {
      ok: true,
      endpoint: 'judge/run',
      provider,
      problemCount: Object.keys(loadProblems()).length,
      configured:
        provider === 'onlinecompiler'
          ? Boolean(process.env.ONLINECOMPILER_API_KEY)
          : provider === 'piston'
          ? Boolean(process.env.PISTON_SELF_HOSTED_URL)
          : Boolean(process.env.JUDGE0_API_KEY),
    });
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : '') ||
    req.socket?.remoteAddress ||
    'unknown';

  if (isRateLimited(clientIp)) {
    return sendJson(res, 429, {
      error: 'Rate limit exceeded (max 10 runs per minute). Please wait a moment.',
    });
  }

  let body: {
    slug?: string;
    language?: SupportedLanguage;
    code?: string;
    mode?: 'run' | 'submit';
  };

  try {
    const raw = await readRawBody(req);
    body = JSON.parse(raw) as typeof body;
  } catch {
    return sendJson(res, 400, { error: 'Invalid JSON request body' });
  }

  const { slug, language, code, mode = 'run' } = body;

  if (!slug || typeof slug !== 'string') {
    return sendJson(res, 400, { error: 'Missing problem slug' });
  }
  if (!language || !VALID_LANGUAGES.has(language)) {
    return sendJson(res, 400, { error: 'Unsupported language. Use cpp, c, java, or python.' });
  }
  if (!code || !code.trim()) {
    return sendJson(res, 400, { error: 'Code cannot be empty' });
  }
  if (Buffer.byteLength(code, 'utf8') > MAX_CODE_BYTES) {
    return sendJson(res, 413, { error: 'Code payload exceeds the 32 KB limit.' });
  }

  const problem = loadProblems()[slug];
  if (!problem) {
    return sendJson(res, 404, { error: 'Problem not found' });
  }

  const casesToRun =
    mode === 'submit' ? problem.testCases : problem.testCases.filter((tc) => !tc.isHidden);

  const results = [];
  let allPassed = true;

  try {
    for (const tc of casesToRun) {
      const exec = await executeSingleCase(
        language,
        code,
        tc.input,
        Math.max(1, (problem.timeLimitMs || 2000) / 1000)
      );

      if (exec.statusCode === 'COMPILE_ERROR') {
        return sendJson(res, 200, {
          allPassed: false,
          verdict: 'COMPILE_ERROR',
          compileError: exec.compileOutput,
          passedCount: 0,
          totalCount: casesToRun.length,
          results: [],
        });
      }

      const passed =
        exec.statusCode === 'OK' &&
        outputsMatch(exec.stdout, tc.expectedOutput, problem.compareMode);

      if (!passed) allPassed = false;

      results.push({
        id: tc.id,
        isHidden: Boolean(tc.isHidden),
        passed,
        verdict: passed ? 'ACCEPTED' : exec.statusCode === 'OK' ? 'WRONG_ANSWER' : exec.statusCode,
        input: tc.isHidden ? '[Hidden Test Case]' : tc.input,
        expectedOutput: tc.isHidden ? '[Hidden]' : tc.expectedOutput,
        actualOutput: tc.isHidden ? (passed ? '[Matched]' : '[Mismatch]') : exec.stdout,
        stderr: exec.stderr,
        timeMs: exec.timeMs,
        memoryKb: exec.memoryKb,
      });
    }
  } catch (err) {
    return sendJson(res, 502, {
      error:
        err instanceof Error
          ? err.message
          : 'Execution engine error. Check JUDGE0_API_KEY / EXECUTION_PROVIDER in Vercel.',
    });
  }

  return sendJson(res, 200, {
    allPassed,
    verdict: allPassed ? 'ACCEPTED' : 'FAILED',
    passedCount: results.filter((r) => r.passed).length,
    totalCount: casesToRun.length,
    results,
  });
}
