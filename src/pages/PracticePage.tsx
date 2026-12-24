import React, { useState } from 'react';
import { getProblemBySlug, type SupportedLanguage } from '../data/blind75';
import { Blind75Sheet } from '../components/blind75/Blind75Sheet';
import { ProblemWorkspace } from '../components/blind75/ProblemWorkspace';
import type { EditorThemeId } from '../components/editor/comicsyThemes';
import { useAuth } from '../context/AuthContext';
import { useBlind75Progress } from '../hooks/useBlind75Progress';

const THEME_KEY = 'blind75_editor_theme';

function loadSavedCode(slug: string, lang: SupportedLanguage): string | null {
  try {
    return window.localStorage.getItem(`blind75_code:${slug}:${lang}`);
  } catch {
    return null;
  }
}

function saveCodeDraft(slug: string, lang: SupportedLanguage, value: string): void {
  try {
    window.localStorage.setItem(`blind75_code:${slug}:${lang}`, value);
  } catch {
    // Ignore quota errors
  }
}

function loadEditorTheme(): EditorThemeId {
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    if (raw === 'whitecula-comicsy' || raw === 'darkula-comicsy') return raw;
  } catch {
    // Ignore
  }
  return 'darkula-comicsy';
}

function getInitialSlugFromUrl(): string | null {
  if (typeof window === 'undefined') return null;
  const clean = window.location.pathname.replace(/\/+$/, '');
  const prefix = '/practice/blind75/';
  if (clean.startsWith(prefix)) {
    const slug = clean.slice(prefix.length);
    return getProblemBySlug(slug) ? slug : null;
  }
  return null;
}

export function PracticePage() {
  const { profile } = useAuth();
  const { solvedSet, markSolved } = useBlind75Progress(profile?.uid ?? null);

  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => getInitialSlugFromUrl());
  const [language, setLanguage] = useState<SupportedLanguage>('cpp');
  const [editorTheme, setEditorTheme] = useState<EditorThemeId>(() => loadEditorTheme());
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const selectProblemSlug = (slug: string | null) => {
    setSelectedSlug(slug);
    if (typeof window !== 'undefined') {
      const target = slug ? `/practice/blind75/${slug}` : '/practice/blind75';
      if (window.location.pathname !== target) {
        window.history.pushState({}, '', target);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleEditorTheme = () => {
    setEditorTheme((prev) => {
      const next: EditorThemeId =
        prev === 'darkula-comicsy' ? 'whitecula-comicsy' : 'darkula-comicsy';
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const activeProblem = selectedSlug ? getProblemBySlug(selectedSlug) : undefined;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      {activeProblem ? (
        <ProblemWorkspace
          problem={activeProblem}
          isSolved={solvedSet.has(activeProblem.slug)}
          language={language}
          onLanguageChange={setLanguage}
          code={
            drafts[`${activeProblem.slug}:${language}`] ??
            loadSavedCode(activeProblem.slug, language) ??
            activeProblem.starterCode[language]
          }
          onCodeChange={(val) => {
            const key = `${activeProblem.slug}:${language}`;
            setDrafts((prev) => ({ ...prev, [key]: val }));
            saveCodeDraft(activeProblem.slug, language, val);
          }}
          editorTheme={editorTheme}
          onThemeToggle={toggleEditorTheme}
          onResetCode={() => {
            const key = `${activeProblem.slug}:${language}`;
            const starter = activeProblem.starterCode[language];
            setDrafts((prev) => ({ ...prev, [key]: starter }));
            try {
              window.localStorage.removeItem(`blind75_code:${activeProblem.slug}:${language}`);
            } catch {
              // Ignore
            }
          }}
          onBack={() => selectProblemSlug(null)}
          onNextProblem={(nextSlug) => selectProblemSlug(nextSlug)}
          onMarkSolved={(slug, lang, code, maxTimeMs) =>
            markSolved(slug, lang, code, maxTimeMs)
          }
        />
      ) : (
        <Blind75Sheet
          solvedSet={solvedSet}
          onSelectProblem={(slug) => selectProblemSlug(slug)}
        />
      )}
    </section>
  );
}
