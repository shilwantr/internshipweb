import type { IncomingMessage, ServerResponse } from 'http';
import { cert, getApps, initializeApp, type ServiceAccount } from 'firebase-admin/app';
import { FieldValue, getFirestore, type Firestore } from 'firebase-admin/firestore';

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

function getDb(): Firestore | null {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  if (!getApps().length) {
    initializeApp({
      credential: cert(JSON.parse(raw) as ServiceAccount),
    });
  }
  return getFirestore();
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const db = getDb();
  if (!db) {
    return sendJson(res, 200, {
      ok: true,
      configured: false,
      solvedSlugs: [],
      progressBySlug: {},
    });
  }

  const reqUrl = new URL(req.url || '/api/blind75/progress', 'http://localhost');

  if (req.method === 'GET') {
    const userId = reqUrl.searchParams.get('userId') || (req.headers['x-user-id'] as string | undefined);
    if (!userId) {
      return sendJson(res, 401, { error: 'Missing userId' });
    }

    const snap = await db.collection('users').doc(userId).collection('dsaProgress').get();
    const solvedSlugs: string[] = [];
    const progressBySlug: Record<string, unknown> = {};

    for (const d of snap.docs) {
      const data = d.data();
      progressBySlug[d.id] = {
        status: data.status || 'UNSOLVED',
        lastLanguage: data.lastLanguage || 'cpp',
        solvedAt: data.solvedAt || null,
        bestRuntimeMs: data.bestRuntimeMs ?? null,
      };
      if (data.status === 'SOLVED') {
        solvedSlugs.push(d.id);
      }
    }

    return sendJson(res, 200, { solvedSlugs, progressBySlug });
  }

  if (req.method === 'POST') {
    try {
      const body = JSON.parse(await readRawBody(req)) as {
        userId?: string;
        slug?: string;
        language?: string;
        code?: string;
        verdict?: string;
        passedCount?: number;
        totalCount?: number;
        runtimeMs?: number;
        allPassed?: boolean;
      };

      const { userId, slug, language = 'cpp', code = '', verdict = 'FAILED', passedCount = 0, totalCount = 0, runtimeMs = 0, allPassed = false } = body;
      if (!userId || !slug) {
        return sendJson(res, 400, { error: 'Missing userId or slug' });
      }

      const now = new Date().toISOString();
      const userRef = db.collection('users').doc(userId);

      await userRef.collection('dsaSubmissions').add({
        problemSlug: slug,
        language,
        code,
        verdict,
        passedCount,
        totalCount,
        runtimeMs,
        createdAt: now,
      });

      const progRef = userRef.collection('dsaProgress').doc(slug);
      const existing = await progRef.get();
      const prev = existing.exists ? existing.data() : null;
      const alreadySolved = prev?.status === 'SOLVED';

      await progRef.set(
        {
          status: alreadySolved || allPassed ? 'SOLVED' : 'UNSOLVED',
          lastLanguage: language,
          lastCode: code,
          bestRuntimeMs:
            allPassed && runtimeMs > 0
              ? prev?.bestRuntimeMs
                ? Math.min(prev.bestRuntimeMs, runtimeMs)
                : runtimeMs
              : prev?.bestRuntimeMs ?? null,
          attempts: FieldValue.increment(1),
          solvedAt: prev?.solvedAt || (allPassed ? now : null),
          updatedAt: now,
        },
        { merge: true }
      );

      return sendJson(res, 200, { ok: true, status: alreadySolved || allPassed ? 'SOLVED' : 'UNSOLVED' });
    } catch (err) {
      return sendJson(res, 500, {
        error: err instanceof Error ? err.message : 'Failed to save progress',
      });
    }
  }

  return sendJson(res, 405, { error: 'Method not allowed' });
}
