import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  Lightbulb,
  Loader2,
  Play,
  RotateCcw,
  Search,
  Send,
  XCircle,
} from 'lucide-react';
import {
  BLIND75_CATALOG,
  BLIND75_CATEGORIES,
  getProblemBySlug,
  type Difficulty,
  type SupportedLanguage,
} from '../data/blind75';

const SOLVED_KEY = 'ug_backpage_blind75_solved_v1';

const LANG_LABELS: Record<SupportedLanguage, string> = {
  cpp: 'C++',
  c: 'C',
  java: 'Java',
  python: 'Python',
};

const DIFF_STYLE: Record<Difficulty, string> = {
  Easy: 'bg-[#eef9ec] text-[#1c7a09] border-[#28aa0d]/40',
  Medium: 'bg-[#fef6e4] text-[#9a6300] border-[#d99b1e]/40',
  Hard: 'bg-comic-red-soft text-comic-red border-comic-red/40',
};

function loadSolved(): string[] {
  try {
    const raw = window.localStorage.getItem(SOLVED_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

interface JudgeCaseResult {
  id: string;
  isHidden: boolean;
  passed: boolean;
  verdict: string;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  stderr: string;
  timeMs: number;
  memoryKb: number;
}

interface JudgeResponse {
  allPassed: boolean;
  verdict: string;
  compileError?: string;
  passedCount: number;
  totalCount: number;
  results: JudgeCaseResult[];
  error?: string;
}

export function PracticePage() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'All'>('All');
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState<SupportedLanguage>('cpp');
  const [showHints, setShowHints] = useState(false);
  const [copied, setCopied] = useState(false);
  const [solved, setSolved] = useState<string[]>(() => loadSolved());
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [runningMode, setRunningMode] = useState<'run' | 'submit' | null>(null);
  const [judgeResult, setJudgeResult] = useState<JudgeResponse | null>(null);
  const [judgeError, setJudgeError] = useState<string | null>(null);

  const toggleSolved = (slug: string) => {
    setSolved((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        window.localStorage.setItem(SOLVED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLIND75_CATALOG.filter((p) => {
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
      if (difficultyFilter !== 'All' && p.difficulty !== difficultyFilter) return false;
      if (
        q &&
        !`${p.title} ${p.patternTag} ${p.category} ${p.lcNumber}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [categoryFilter, difficultyFilter, query]);

  const activeProblem = selectedSlug ? getProblemBySlug(selectedSlug) : undefined;

  const copyStarterCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard errors
    }
  };

  const markSolved = (slug: string) => {
    setSolved((prev) => {
      if (prev.includes(slug)) return prev;
      const next = [...prev, slug];
      try {
        window.localStorage.setItem(SOLVED_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleJudge = async (mode: 'run' | 'submit') => {
    if (!activeProblem) return;
    const draftKey = `${activeProblem.slug}:${language}`;
    const code = drafts[draftKey] ?? activeProblem.starterCode[language];
    setRunningMode(mode);
    setJudgeError(null);
    setJudgeResult(null);
    try {
      const res = await fetch('/api/judge/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: activeProblem.slug,
          language,
          code,
          mode,
        }),
      });
      const data = (await res.json()) as JudgeResponse;
      if (!res.ok) {
        setJudgeError(data.error || `Request failed with HTTP ${res.status}`);
        return;
      }
      setJudgeResult(data);
      // Only mark SOLVED when submitting all test cases and all pass
      if (mode === 'submit' && data.allPassed) {
        markSolved(activeProblem.slug);
      }
    } catch (err) {
      setJudgeError(
        err instanceof Error ? err.message : 'Unable to reach execution server.'
      );
    } finally {
      setRunningMode(null);
    }
  };

  if (activeProblem) {
    const isSolved = solved.includes(activeProblem.slug);
    const visibleTests = activeProblem.testCases.filter((t) => !t.isHidden);
    const hiddenCount = activeProblem.testCases.filter((t) => t.isHidden).length;
    const draftKey = `${activeProblem.slug}:${language}`;
    const currentCode = drafts[draftKey] ?? activeProblem.starterCode[language];

    return (
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={() => {
              setSelectedSlug(null);
              setShowHints(false);
              setJudgeResult(null);
              setJudgeError(null);
            }}
            className="inline-flex items-center gap-1.5 text-sm font-sans font-semibold text-ink-muted hover:text-comic-red cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blind 75 Sheet
          </button>

          <button
            type="button"
            onClick={() => toggleSolved(activeProblem.slug)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold border-2 border-ink cursor-pointer transition-colors ${
              isSolved
                ? 'bg-[#28aa0d] text-white'
                : 'bg-[#FEFCF8] text-ink hover:bg-paper-alt'
            }`}
          >
            {isSolved ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
            {isSolved ? 'Solved' : 'Mark as Solved'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Statement, constraints, hints, visible tests */}
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-[#FEFCF8] border-2 border-ink p-5 sm:p-6 shadow-[4px_4px_0px_#191716] space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono font-bold text-ink-muted">#{activeProblem.id}</span>
                <span className="font-sans px-2 py-0.5 border border-ink/30 bg-paper text-ink">
                  {activeProblem.category}
                </span>
                <span className={`font-sans font-semibold px-2 py-0.5 border ${DIFF_STYLE[activeProblem.difficulty]}`}>
                  {activeProblem.difficulty}
                </span>
                <span className="font-editorial italic text-comic-blue">
                  {activeProblem.patternTag}
                </span>
              </div>

              <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-ink leading-tight">
                {activeProblem.title}
              </h1>

              <div className="space-y-2 text-sm text-ink/90 whitespace-pre-line leading-relaxed border-t border-ink-faint pt-4">
                {activeProblem.statement}
              </div>

              <div className="pt-2 border-t border-ink-faint">
                <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">
                  Constraints
                </h2>
                <ul className="list-disc pl-5 space-y-1 text-xs font-mono text-ink">
                  {activeProblem.constraints.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-ink-faint">
                <button
                  type="button"
                  onClick={() => setShowHints((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-comic-blue hover:text-ink cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {showHints ? 'Hide Pattern Hints' : `Show Pattern Hints (${activeProblem.hints.length})`}
                </button>
                {showHints && (
                  <ul className="mt-2 space-y-1.5 text-xs text-ink-muted bg-comic-blue-soft/60 border border-comic-blue/30 p-3 list-disc pl-6">
                    {activeProblem.hints.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="bg-[#FEFCF8] border-2 border-ink p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial font-bold text-lg text-ink">
                  Sample Test Cases ({visibleTests.length})
                </h2>
                <span className="text-[11px] font-sans text-ink-muted">
                  + {hiddenCount} hidden validation cases
                </span>
              </div>

              <div className="space-y-3">
                {visibleTests.map((t, idx) => (
                  <div key={t.id} className="border border-ink/30 bg-paper p-3 space-y-2 text-xs font-mono">
                    <div className="flex items-center justify-between font-sans font-semibold text-ink-muted">
                      <span>Case {idx + 1}</span>
                      {t.explanation && <span className="font-normal italic">{t.explanation}</span>}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div>
                        <p className="text-[10px] uppercase font-sans text-ink-muted mb-0.5">stdin</p>
                        <pre className="bg-[#FEFCF8] border border-ink/20 p-2 overflow-x-auto whitespace-pre">
                          {t.input.trimEnd() || '(empty)'}
                        </pre>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-sans text-ink-muted mb-0.5">stdout</p>
                        <pre className="bg-[#FEFCF8] border border-ink/20 p-2 overflow-x-auto whitespace-pre">
                          {t.expectedOutput || '(empty)'}
                        </pre>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live editable code editor + Run/Submit judge */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-[#191716] border-2 border-ink shadow-[4px_4px_0px_#D63342] text-[#FBF8F3] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/15 bg-[#24211f]">
                <div className="flex items-center gap-1.5">
                  <Code2 className="w-4 h-4 text-[#D63342] mr-1" />
                  {(['cpp', 'c', 'java', 'python'] as SupportedLanguage[]).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => {
                        setLanguage(lang);
                        setJudgeResult(null);
                        setJudgeError(null);
                      }}
                      className={`px-2.5 py-1 text-xs font-sans font-semibold cursor-pointer transition-colors ${
                        language === lang
                          ? 'bg-[#D63342] text-white'
                          : 'text-white/70 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {LANG_LABELS[lang]}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setDrafts((prev) => ({
                        ...prev,
                        [draftKey]: activeProblem.starterCode[language],
                      }))
                    }
                    title="Reset to starter code"
                    className="inline-flex items-center gap-1 text-xs font-sans text-white/70 hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => copyStarterCode(currentCode)}
                    className="inline-flex items-center gap-1 text-xs font-sans text-white/80 hover:text-white cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <textarea
                value={currentCode}
                onChange={(e) =>
                  setDrafts((prev) => ({ ...prev, [draftKey]: e.target.value }))
                }
                spellCheck={false}
                aria-label="Code editor"
                className="w-full min-h-[340px] p-4 bg-[#191716] text-[#FBF8F3] text-xs sm:text-[13px] font-mono leading-relaxed focus:outline-none resize-y"
              />

              <div className="px-4 py-3 border-t border-white/15 bg-[#24211f] flex flex-wrap items-center justify-between gap-3">
                <div className="text-[11px] font-sans text-white/60">
                  {activeProblem.compareMode} · {activeProblem.timeLimitMs} ms
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={runningMode !== null}
                    onClick={() => handleJudge('run')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold border border-white/30 bg-white/10 text-white hover:bg-white/20 cursor-pointer disabled:opacity-50"
                  >
                    {runningMode === 'run' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Play className="w-3.5 h-3.5" />
                    )}
                    Run Samples
                  </button>
                  <button
                    type="button"
                    disabled={runningMode !== null}
                    onClick={() => handleJudge('submit')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans font-semibold bg-[#28aa0d] text-white hover:brightness-110 cursor-pointer disabled:opacity-50"
                  >
                    {runningMode === 'submit' ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    Submit All
                  </button>
                </div>
              </div>
            </div>

            {/* Judge Error */}
            {judgeError && (
              <div className="p-4 bg-comic-red-soft border-2 border-comic-red text-xs font-sans text-comic-red">
                {judgeError}
              </div>
            )}

            {/* Judge Verdicts */}
            {judgeResult && (
              <div className="bg-[#FEFCF8] border-2 border-ink p-4 space-y-3">
                <div className="flex items-center justify-between border-b border-ink-faint pb-2">
                  <div className="flex items-center gap-2">
                    {judgeResult.allPassed ? (
                      <CheckCircle2 className="w-4 h-4 text-[#28aa0d]" />
                    ) : (
                      <XCircle className="w-4 h-4 text-comic-red" />
                    )}
                    <span
                      className={`font-sans text-sm font-bold ${
                        judgeResult.allPassed ? 'text-[#1c7a09]' : 'text-comic-red'
                      }`}
                    >
                      {judgeResult.verdict}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {judgeResult.passedCount} / {judgeResult.totalCount} passed
                  </span>
                </div>

                {judgeResult.compileError && (
                  <pre className="p-3 bg-comic-red-soft border border-comic-red/40 text-xs font-mono text-comic-red overflow-x-auto whitespace-pre-wrap">
                    {judgeResult.compileError}
                  </pre>
                )}

                <div className="space-y-2 max-h-72 overflow-y-auto">
                  {judgeResult.results.map((r, i) => (
                    <div
                      key={r.id}
                      className={`p-2.5 border text-xs font-mono space-y-1 ${
                        r.passed
                          ? 'bg-[#eef9ec] border-[#28aa0d]/40'
                          : 'bg-comic-red-soft/60 border-comic-red/40'
                      }`}
                    >
                      <div className="flex items-center justify-between font-sans font-semibold">
                        <span>
                          Case {i + 1} {r.isHidden ? '(Hidden)' : ''} — {r.verdict}
                        </span>
                        <span className="text-[11px] font-normal text-ink-muted tabular-nums">
                          {r.timeMs}ms · {r.memoryKb}KB
                        </span>
                      </div>
                      {!r.passed && !r.isHidden && (
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <div>
                            <span className="text-[10px] font-sans uppercase text-ink-muted">Expected</span>
                            <pre className="whitespace-pre-wrap">{r.expectedOutput || '(empty)'}</pre>
                          </div>
                          <div>
                            <span className="text-[10px] font-sans uppercase text-ink-muted">Actual</span>
                            <pre className="whitespace-pre-wrap">{r.actualOutput || '(empty)'}</pre>
                          </div>
                        </div>
                      )}
                      {r.stderr && (
                        <pre className="text-[11px] text-comic-red whitespace-pre-wrap">{r.stderr}</pre>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-5">
        <div>
          <p className="font-editorial italic text-sm text-comic-red">
            Blind 75 Master Sheet · 18 Pattern Categories
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-ink mt-1 tracking-tight">
            DSA Practice Lab
          </h1>
        </div>
        <div className="bg-[#FEFCF8] border-2 border-ink px-4 py-2 shadow-[3px_3px_0px_#191716] text-right">
          <p className="text-[11px] font-sans uppercase tracking-wider text-ink-muted">Progress</p>
          <p className="font-editorial text-2xl font-bold text-ink tabular-nums">
            {solved.length} <span className="text-base text-ink-muted font-normal">/ {BLIND75_CATALOG.length}</span>
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-5 relative">
          <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search problem, pattern, or #..."
            className="w-full pl-9 pr-3 py-2 border-2 border-ink bg-[#FEFCF8] text-sm font-sans text-ink"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="sm:col-span-4 px-3 py-2 border-2 border-ink bg-[#FEFCF8] text-sm font-sans text-ink"
        >
          <option value="All">All 18 Categories</option>
          {BLIND75_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value as Difficulty | 'All')}
          className="sm:col-span-3 px-3 py-2 border-2 border-ink bg-[#FEFCF8] text-sm font-sans text-ink"
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {/* Problem List */}
      <div className="bg-[#FEFCF8] border-2 border-ink shadow-[4px_4px_0px_#191716] overflow-x-auto">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="border-b-2 border-ink bg-paper-alt font-sans text-xs uppercase tracking-wider text-ink-muted">
              <th className="py-3 px-3 w-12">Done</th>
              <th className="py-3 px-3 w-14">#</th>
              <th className="py-3 px-3">Problem</th>
              <th className="py-3 px-3 hidden md:table-cell">Category</th>
              <th className="py-3 px-3 hidden sm:table-cell">Pattern</th>
              <th className="py-3 px-3 text-right">Difficulty</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const isSolved = solved.includes(p.slug);
              return (
                <tr
                  key={p.slug}
                  className="border-b border-ink-faint last:border-b-0 hover:bg-paper transition-colors"
                >
                  <td className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => toggleSolved(p.slug)}
                      aria-label={isSolved ? `Unmark ${p.title}` : `Mark ${p.title} solved`}
                      className="cursor-pointer text-ink-muted hover:text-[#28aa0d]"
                    >
                      {isSolved ? (
                        <CheckCircle2 className="w-4 h-4 text-[#28aa0d]" />
                      ) : (
                        <Circle className="w-4 h-4" />
                      )}
                    </button>
                  </td>
                  <td className="py-3 px-3 font-mono text-xs text-ink-muted tabular-nums">
                    {p.id}
                  </td>
                  <td className="py-3 px-3">
                    <button
                      type="button"
                      onClick={() => setSelectedSlug(p.slug)}
                      className="font-sans font-semibold text-ink hover:text-comic-blue text-left cursor-pointer"
                    >
                      {p.title}
                    </button>
                  </td>
                  <td className="py-3 px-3 hidden md:table-cell text-xs text-ink-muted">
                    {p.category}
                  </td>
                  <td className="py-3 px-3 hidden sm:table-cell text-xs font-editorial italic text-ink-muted">
                    {p.patternTag}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className={`inline-block text-[11px] font-sans font-semibold px-2 py-0.5 border ${DIFF_STYLE[p.difficulty]}`}>
                      {p.difficulty}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
