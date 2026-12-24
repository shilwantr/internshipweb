import React, { useMemo, useState } from 'react';
import { getProblemBySlug, type SupportedLanguage } from '../data/blind75';
import { Blind75Sheet } from '../components/blind75/Blind75Sheet';
import { ProblemWorkspace } from '../components/blind75/ProblemWorkspace';
import type { EditorThemeId } from '../components/editor/comicsyThemes';

const SOLVED_KEY = 'ug_backpage_blind75_solved_v1';
const THEME_KEY = 'blind75_editor_theme';

function loadSolved(): string[] {
  try {
    const raw = window.localStorage.getItem(SOLVED_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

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

export function PracticePage() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [language, setLanguage] = useState<SupportedLanguage>('cpp');
  const [editorTheme, setEditorTheme] = useState<EditorThemeId>(() => loadEditorTheme());
  const [solved, setSolved] = useState<string[]>(() => loadSolved());
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  const solvedSet = useMemo(() => new Set(solved), [solved]);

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

  const markProblemSolved = (slug: string) => {
    setSolved((prev) => {
      if (prev.includes(slug)) return prev;
      const next = [...prev, slug];
      try {
        window.localStorage.setItem(SOLVED_KEY, JSON.stringify(next));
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
          onBack={() => setSelectedSlug(null)}
          onNextProblem={(nextSlug) => {
            setSelectedSlug(nextSlug);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onMarkSolved={(slug) => markProblemSolved(slug)}
        />
      ) : (
        <Blind75Sheet
          solvedSet={solvedSet}
          onSelectProblem={(slug) => {
            setSelectedSlug(slug);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}
    </section>
  );
}
