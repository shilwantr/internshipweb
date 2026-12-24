import type { SupportedLanguage } from '../../data/blind75/types';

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

export interface RawExecResult {
  stdout: string;
  stderr: string;
  compileOutput: string;
  statusCode: 'OK' | 'COMPILE_ERROR' | 'RUNTIME_ERROR' | 'TLE';
  timeMs: number;
  memoryKb: number;
}

export async function executeSingleCase(
  language: SupportedLanguage,
  sourceCode: string,
  stdin: string,
  timeLimitSec = 2
): Promise<RawExecResult> {
  const provider = (process.env.EXECUTION_PROVIDER || 'judge0').toLowerCase();

  if (provider === 'piston') {
    const pistonUrl = process.env.PISTON_SELF_HOSTED_URL;
    if (!pistonUrl) {
      throw new Error('PISTON_SELF_HOSTED_URL is not configured in environment variables.');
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

  // Default: Judge0 CE (synchronous wait=true for low-latency test runs)
  const apiUrl = (process.env.JUDGE0_API_URL || 'https://judge0-ce.p.rapidapi.com').replace(
    /\/$/,
    ''
  );
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (process.env.JUDGE0_API_KEY) {
    headers['X-RapidAPI-Key'] = process.env.JUDGE0_API_KEY;
    headers['X-Auth-Token'] = process.env.JUDGE0_API_KEY;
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
