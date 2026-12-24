import { useEffect, useState, useCallback } from 'react';
import type { SupportedLanguage } from '../data/blind75/types';
import {
  fetchUserDsaProgress,
  recordDsaSubmission,
} from '../services/blind75ProgressService';

const LOCAL_KEY = 'blind75_solved_slugs_v1';

export function useBlind75Progress(uid: string | null) {
  const [solvedSet, setSolvedSet] = useState<Set<string>>(() => {
    if (typeof window === 'undefined') return new Set();
    try {
      const saved = JSON.parse(window.localStorage.getItem(LOCAL_KEY) || '[]') as string[];
      return new Set<string>(saved);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    if (!uid) return;
    let cancelled = false;
    fetchUserDsaProgress(uid)
      .then((data) => {
        if (cancelled) return;
        setSolvedSet((prev) => {
          const merged = new Set([...prev, ...data.solvedSlugs]);
          try {
            window.localStorage.setItem(LOCAL_KEY, JSON.stringify(Array.from(merged)));
          } catch {
            // Ignore
          }
          return merged;
        });
      })
      .catch(() => {
        // Fallback silently to localStorage if offline / Firestore rules block
      });
    return () => {
      cancelled = true;
    };
  }, [uid]);

  const markSolved = useCallback(
    (slug: string, language: SupportedLanguage, code: string, runtimeMs = 0) => {
      setSolvedSet((prev) => {
        const next = new Set(prev);
        next.add(slug);
        try {
          window.localStorage.setItem(LOCAL_KEY, JSON.stringify(Array.from(next)));
        } catch {
          // Ignore
        }
        return next;
      });

      if (uid) {
        recordDsaSubmission({
          uid,
          slug,
          language,
          code,
          verdict: 'ACCEPTED',
          passedCount: 1,
          totalCount: 1,
          runtimeMs,
          allPassed: true,
        }).catch(() => {
          // Keep optimistic local solved state
        });
      }
    },
    [uid]
  );

  return { solvedSet, markSolved };
}
