import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  setDoc,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { SupportedLanguage } from '../data/blind75/types';

export interface DsaProgressEntry {
  status: 'UNSOLVED' | 'SOLVED';
  lastLanguage: SupportedLanguage;
  lastCode?: string;
  bestRuntimeMs?: number | null;
  attempts: number;
  solvedAt?: string | null;
  updatedAt: string;
}

export async function fetchUserDsaProgress(uid: string): Promise<{
  solvedSlugs: string[];
  progressBySlug: Record<string, DsaProgressEntry>;
}> {
  const snap = await getDocs(collection(db, 'users', uid, 'dsaProgress'));
  const progressBySlug: Record<string, DsaProgressEntry> = {};
  const solvedSlugs: string[] = [];

  for (const d of snap.docs) {
    const data = d.data() as DsaProgressEntry;
    progressBySlug[d.id] = data;
    if (data.status === 'SOLVED') {
      solvedSlugs.push(d.id);
    }
  }

  return { solvedSlugs, progressBySlug };
}

export async function recordDsaSubmission(params: {
  uid: string;
  slug: string;
  language: SupportedLanguage;
  code: string;
  verdict: string;
  passedCount: number;
  totalCount: number;
  runtimeMs: number;
  allPassed: boolean;
}): Promise<void> {
  const { uid, slug, language, code, verdict, passedCount, totalCount, runtimeMs, allPassed } =
    params;
  const now = new Date().toISOString();

  // Always record submission history entry
  await addDoc(collection(db, 'users', uid, 'dsaSubmissions'), {
    problemSlug: slug,
    language,
    code,
    verdict,
    passedCount,
    totalCount,
    runtimeMs,
    createdAt: now,
  });

  // Upsert progress doc — never downgrade a previously SOLVED problem back to UNSOLVED
  const progRef = doc(db, 'users', uid, 'dsaProgress', slug);
  const existingSnap = await getDoc(progRef);
  const existing = existingSnap.exists() ? (existingSnap.data() as DsaProgressEntry) : null;

  const alreadySolved = existing?.status === 'SOLVED';
  const nextStatus: 'UNSOLVED' | 'SOLVED' = alreadySolved || allPassed ? 'SOLVED' : 'UNSOLVED';
  const prevBest = existing?.bestRuntimeMs ?? null;
  const nextBest =
    allPassed && runtimeMs > 0
      ? prevBest === null
        ? runtimeMs
        : Math.min(prevBest, runtimeMs)
      : prevBest;

  await setDoc(
    progRef,
    {
      status: nextStatus,
      lastLanguage: language,
      lastCode: code,
      bestRuntimeMs: nextBest,
      attempts: increment(1),
      solvedAt: existing?.solvedAt || (allPassed ? now : null),
      updatedAt: now,
    },
    { merge: true }
  );
}
