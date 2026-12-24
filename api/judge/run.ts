import type { IncomingMessage, ServerResponse } from 'http';
import { getProblemBySlug, type SupportedLanguage } from '../../src/data/blind75';
import { executeSingleCase } from '../../src/lib/judge/executor';
import { outputsMatch } from '../../src/lib/judge/compare';

const MAX_CODE_BYTES = 32 * 1024; // 32 KB
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;

const VALID_LANGUAGES = new Set<SupportedLanguage>(['cpp', 'c', 'java', 'python']);
const ipHits = new Map<string, number[]>();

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
      configured:
        provider === 'piston'
          ? Boolean(process.env.PISTON_SELF_HOSTED_URL)
          : Boolean(process.env.JUDGE0_API_KEY || process.env.JUDGE0_API_URL),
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

  const problem = getProblemBySlug(slug);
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
        Math.max(1, problem.timeLimitMs / 1000)
      );

      // Stop early on compile error so we don't waste API quota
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
        // Mask hidden test case I/O so users cannot inspect secret cases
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
