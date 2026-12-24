import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  GripVertical,
  Lightbulb,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import {
  BLIND75_CATALOG,
  type Blind75ProblemDetail,
  type Difficulty,
  type SupportedLanguage,
} from '../../data/blind75';
import { ComicsyCodeEditor } from '../editor/ComicsyCodeEditor';
import type { EditorThemeId } from '../editor/comicsyThemes';
import { SeoHead, buildBreadcrumbSchema } from '../seo/SeoHead';
import { Breadcrumbs } from '../seo/Breadcrumbs';
import { SITE_CONFIG } from '../../config/site';

const SPLIT_STORAGE_KEY = 'blind75_split_pct';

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

interface ProblemWorkspaceProps {
  problem: Blind75ProblemDetail;
  isSolved: boolean;
  language: SupportedLanguage;
  onLanguageChange: (lang: SupportedLanguage) => void;
  code: string;
  onCodeChange: (val: string) => void;
  editorTheme: EditorThemeId;
  onThemeToggle: () => void;
  onResetCode: () => void;
  onBack: () => void;
  onNextProblem: (nextSlug: string) => void;
  onMarkSolved: (slug: string, language: SupportedLanguage, code: string, maxTimeMs: number) => void;
}

type LayoutMode = 'split' | 'question' | 'editor';

const DIFF_PILL: Record<Difficulty, string> = {
  Easy: 'bg-[#D9FDE5] text-[#111111] border-2 border-[#111111]',
  Medium: 'bg-[#FFE600] text-[#111111] border-2 border-[#111111]',
  Hard: 'bg-[#FF3B30] text-white border-2 border-[#111111]',
};

function loadSplitPct(): number {
  try {
    const raw = Number(window.localStorage.getItem(SPLIT_STORAGE_KEY));
    if (Number.isFinite(raw) && raw >= 25 && raw <= 75) return raw;
  } catch {
    // Ignore
  }
  return 42;
}

export const ProblemWorkspace: React.FC<ProblemWorkspaceProps> = ({
  problem,
  isSolved,
  language,
  onLanguageChange,
  code,
  onCodeChange,
  editorTheme,
  onThemeToggle,
  onResetCode,
  onBack,
  onNextProblem,
  onMarkSolved,
}) => {
  const [hintsOpen, setHintsOpen] = useState(false);
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [judgeResult, setJudgeResult] = useState<JudgeResponse | null>(null);
  const [judgeError, setJudgeError] = useState<string | null>(null);
  const [lastMode, setLastMode] = useState<'run' | 'submit' | null>(null);

  // Fullscreen & draggable split-pane slider state
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('split');
  const [leftPct, setLeftPct] = useState<number>(() => loadSplitPct());
  const [isDragging, setIsDragging] = useState(false);
  const splitContainerRef = useRef<HTMLDivElement>(null);

  const visibleCases = problem.testCases.filter((t) => !t.isHidden);
  const hiddenCount = problem.testCases.filter((t) => t.isHidden).length;
  const activeCase = visibleCases[activeCaseIdx] ?? visibleCases[0];
  const activeCaseResult = judgeResult?.results.find((r) => r.id === activeCase?.id);
  const nextMeta = BLIND75_CATALOG.find((p) => p.id === problem.id + 1);

  // Exit fullscreen on Escape & lock background scroll while fullscreen
  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen]);

  // Smooth horizontal drag resizing between question pane & editor pane
  useEffect(() => {
    if (!isDragging) return;
    const handleMove = (e: PointerEvent) => {
      const el = splitContainerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) return;
      const rawPct = ((e.clientX - rect.left) / rect.width) * 100;
      const clamped = Math.max(25, Math.min(75, Math.round(rawPct * 10) / 10));
      setLeftPct(clamped);
    };
    const handleUp = () => {
      setIsDragging(false);
      try {
        window.localStorage.setItem(SPLIT_STORAGE_KEY, String(leftPct));
      } catch {
        // Ignore
      }
    };
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [isDragging, leftPct]);

  const executeJudge = async (mode: 'run' | 'submit') => {
    setIsRunning(true);
    setLastMode(mode);
    setJudgeError(null);
    setJudgeResult(null);
    try {
      const res = await fetch('/api/judge/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: problem.slug,
          language,
          code,
          mode,
        }),
      });
      const rawText = await res.text();
      let data: JudgeResponse;
      try {
        data = JSON.parse(rawText) as JudgeResponse;
      } catch {
        setJudgeError(
          `Execution server returned non-JSON response (HTTP ${res.status}): ${rawText.slice(0, 140)}`
        );
        return;
      }
      if (!res.ok) {
        setJudgeError(data.error || `Request failed with HTTP ${res.status}`);
        return;
      }
      setJudgeResult(data);
      if (mode === 'submit' && data.allPassed) {
        const maxTimeMs = data.results.reduce((acc, r) => Math.max(acc, r.timeMs || 0), 0);
        onMarkSolved(problem.slug, language, code, maxTimeMs);
      }
    } catch (err) {
      setJudgeError(
        err instanceof Error ? err.message : 'Unable to reach execution engine.'
      );
    } finally {
      setIsRunning(false);
    }
  };

  const firstFailedIndex = judgeResult
    ? judgeResult.results.findIndex((r) => !r.passed)
    : -1;

  const wrapperClass = isFullscreen
    ? 'fixed inset-0 z-50 bg-[#FFFDF7] p-3 sm:p-5 flex flex-col gap-3 overflow-hidden'
    : 'space-y-4';

  const leftStyle: React.CSSProperties =
    layoutMode === 'split'
      ? { flexBasis: `${leftPct}%`, flexShrink: 0, flexGrow: 0 }
      : { flex: '1 1 100%' };

  const rightStyle: React.CSSProperties =
    layoutMode === 'split'
      ? { flex: '1 1 0%', minWidth: 0 }
      : { flex: '1 1 100%' };

  const learningResourceSchema = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: `${problem.title} — Blind 75 Practice (${problem.category})`,
    description: `Practice ${problem.title} (${problem.difficulty}, ${problem.patternTag}) with instant C++, C, Java & Python code execution and automated test cases.`,
    educationalLevel: problem.difficulty,
    learningResourceType: 'Coding Exercise',
    teaches: [problem.category, problem.patternTag, 'Data Structures and Algorithms'],
    provider: { '@type': 'Organization', name: SITE_CONFIG.name, url: SITE_CONFIG.url },
  };

  return (
    <div className={wrapperClass}>
      <SeoHead
        title={`${problem.title} (${problem.difficulty}) — Blind 75 IDE`}
        description={`Solve ${problem.title} (${problem.category}, ${problem.patternTag}) using C++, C, Java & Python and validate solutions against automated test cases.`}
        path={`/practice/blind75/${problem.slug}`}
        keywords={[
          problem.title.toLowerCase(),
          problem.category.toLowerCase(),
          problem.patternTag.toLowerCase(),
          'blind 75',
          'dsa practice',
        ]}
        schemas={[
          learningResourceSchema,
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blind 75 DSA', path: '/practice/blind75' },
            { name: problem.title, path: `/practice/blind75/${problem.slug}` },
          ]),
        ]}
      />

      {!isFullscreen && (
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Blind 75 DSA', path: '/practice/blind75' },
            { name: problem.title },
          ]}
          onNavigate={(path) => {
            if (path === '/practice/blind75') {
              onBack();
            } else if (path === '/') {
              window.location.href = '/';
            }
          }}
        />
      )}

      {/* Top Bar: Back + Layout Switcher + Fullscreen + Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => {
              setIsFullscreen(false);
              onBack();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black uppercase bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#FFE600] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Sheet
          </button>

          {/* Pane Focus Switcher */}
          <div className="hidden sm:inline-flex border-2 border-[#111111] bg-white shadow-[3px_3px_0px_#111111] overflow-hidden">
            {(
              [
                { id: 'question', label: 'Question' },
                { id: 'split', label: 'Split' },
                { id: 'editor', label: 'Editor' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLayoutMode(opt.id)}
                className={`px-2.5 py-1.5 text-[11px] font-black uppercase cursor-pointer border-r-2 last:border-r-0 border-[#111111] ${
                  layoutMode === opt.id
                    ? 'bg-[#FFE600] text-[#111111]'
                    : 'bg-white text-ink-muted hover:text-[#111111]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setIsFullscreen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black uppercase bg-[#A78BFA] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:brightness-105 cursor-pointer"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                Exit Fullscreen
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                Fullscreen
              </>
            )}
          </button>

          <span
            className={`px-3 py-1 text-xs font-black uppercase tracking-wider ${
              isSolved ? 'comic-badge-green animate-comic-pop' : 'comic-badge-red'
            }`}
          >
            {isSolved ? 'SOLVED! ✓' : 'UNSOLVED'}
          </span>

          {nextMeta && isSolved && (
            <button
              type="button"
              onClick={() => onNextProblem(nextMeta.slug)}
              className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-black uppercase bg-[#FFE600] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#ffd800] cursor-pointer"
            >
              Next Problem
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Resizable Split-Pane Workspace */}
      <div
        ref={splitContainerRef}
        className={`flex flex-col lg:flex-row gap-4 lg:gap-0 items-stretch ${
          isFullscreen ? 'flex-1 min-h-0' : ''
        } ${isDragging ? 'select-none cursor-col-resize' : ''}`}
      >
        {/* Left Pane: Question / Statement / Constraints / Hints */}
        {layoutMode !== 'editor' && (
          <div
            style={leftStyle}
            className={`w-full lg:w-auto min-w-0 ${
              isFullscreen ? 'overflow-y-auto pr-1' : ''
            }`}
          >
            <div
              className={`p-5 sm:p-6 space-y-4 ${
                isSolved ? 'comic-card-solved' : 'comic-card-unsolved'
              }`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-[#111111]/70">
                  #{problem.id} · LC {problem.lcNumber}
                </span>
                <span className="px-2 py-0.5 text-[11px] font-bold bg-white border-2 border-[#111111]">
                  {problem.category}
                </span>
                <span className={`px-2 py-0.5 text-[11px] font-black uppercase ${DIFF_PILL[problem.difficulty]}`}>
                  {problem.difficulty}
                </span>
              </div>

              <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111111] leading-tight">
                {problem.title}
              </h1>

              <span className="inline-block px-2.5 py-0.5 text-xs font-bold bg-white border-2 border-[#111111] text-[#111111]">
                Pattern: {problem.patternTag}
              </span>

              <div className="bg-white/95 border-2 border-[#111111] p-4 text-sm text-[#111111] whitespace-pre-line leading-relaxed">
                {problem.statement}
              </div>

              <div className="bg-white/95 border-2 border-[#111111] p-4 space-y-2">
                <h2 className="text-xs font-black uppercase tracking-wider text-[#111111]">
                  Constraints
                </h2>
                <ul className="list-disc pl-5 space-y-1 text-xs font-mono text-[#111111]">
                  {problem.constraints.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              {/* Collapsible Reveal Pattern Hints */}
              <div className="border-2 border-[#111111] bg-white">
                <button
                  type="button"
                  onClick={() => setHintsOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-black uppercase tracking-wider text-[#111111] bg-[#FFE600] hover:bg-[#ffd800] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4" />
                    Reveal Pattern Hints ({problem.hints.length})
                  </span>
                  {hintsOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                {hintsOpen && (
                  <ul className="p-3.5 list-disc pl-7 space-y-1.5 text-xs font-sans text-[#111111] border-t-2 border-[#111111]">
                    {problem.hints.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Draggable Split-Pane Slider Handle (Desktop Split Mode) */}
        {layoutMode === 'split' && (
          <div
            role="separator"
            aria-orientation="vertical"
            aria-label="Drag to resize question and editor panes"
            aria-valuenow={Math.round(leftPct)}
            aria-valuemin={25}
            aria-valuemax={75}
            title="Drag to resize (double-click to reset)"
            onPointerDown={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDoubleClick={() => {
              setLeftPct(42);
              try {
                window.localStorage.setItem(SPLIT_STORAGE_KEY, '42');
              } catch {
                // Ignore
              }
            }}
            className="hidden lg:flex items-center justify-center w-4 shrink-0 cursor-col-resize group select-none"
          >
            <div
              className={`w-2 h-24 rounded-full border-2 border-[#111111] flex items-center justify-center transition-colors ${
                isDragging ? 'bg-[#FFE600]' : 'bg-white group-hover:bg-[#FFE600]'
              }`}
            >
              <GripVertical className="w-3 h-3 text-[#111111]" />
            </div>
          </div>
        )}

        {/* Right Pane: Monaco Editor + Test-Case Console */}
        {layoutMode !== 'question' && (
          <div
            style={rightStyle}
            className={`w-full lg:w-auto flex flex-col gap-4 min-w-0 ${
              isFullscreen ? 'min-h-0 overflow-hidden' : ''
            }`}
          >
            <div className={isFullscreen ? 'flex-1 min-h-0' : 'min-h-[440px] flex flex-col'}>
              <ComicsyCodeEditor
                slug={problem.slug}
                language={language}
                onLanguageChange={(lang) => {
                  onLanguageChange(lang);
                  setJudgeResult(null);
                  setJudgeError(null);
                }}
                code={code}
                onCodeChange={onCodeChange}
                theme={editorTheme}
                onThemeToggle={onThemeToggle}
                onReset={() => {
                  onResetCode();
                  setJudgeResult(null);
                  setJudgeError(null);
                }}
                onRun={() => executeJudge('run')}
                onSubmit={() => executeJudge('submit')}
                isRunning={isRunning}
              />
            </div>

            {/* Aggregate Verdict Burst */}
            {judgeError && (
              <div className="p-3.5 shrink-0 border-[3px] border-[#111111] bg-[#FFE3E1] shadow-[4px_4px_0px_#111111] text-xs font-bold text-[#FF3B30]">
                {judgeError}
              </div>
            )}

            {judgeResult && (
              <div
                className={`p-3.5 shrink-0 border-[3px] border-[#111111] shadow-[5px_5px_0px_#111111] animate-comic-pop flex flex-wrap items-center justify-between gap-3 ${
                  judgeResult.allPassed ? 'bg-[#00D26A] text-[#111111]' : 'bg-[#FF3B30] text-white'
                }`}
              >
                <div>
                  <p className="font-comic text-xl tracking-wide leading-none">
                    {judgeResult.allPassed
                      ? lastMode === 'submit'
                        ? `POW! ALL ${judgeResult.passedCount}/${judgeResult.totalCount} TEST CASES PASSED!`
                        : `NICE! ${judgeResult.passedCount}/${judgeResult.totalCount} SAMPLES PASSED!`
                      : judgeResult.verdict === 'COMPILE_ERROR'
                      ? 'BOOM! COMPILE ERROR!'
                      : `OOPS! FAILED ON CASE ${firstFailedIndex >= 0 ? firstFailedIndex + 1 : '?'}`}
                  </p>
                  <p className="text-xs font-bold mt-1 opacity-90">
                    {judgeResult.passedCount} / {judgeResult.totalCount} cases passed
                    {judgeResult.allPassed && lastMode === 'submit'
                      ? ' · Problem flipped to Comicsy Green!'
                      : ''}
                  </p>
                </div>

                {judgeResult.allPassed && lastMode === 'submit' && nextMeta && (
                  <button
                    type="button"
                    onClick={() => onNextProblem(nextMeta.slug)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-black uppercase bg-white text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] cursor-pointer"
                  >
                    Next Problem →
                  </button>
                )}
              </div>
            )}

            {/* Comicsy Test-Case Console */}
            <div
              className={`bg-[#FFFDF7] border-[3px] border-[#111111] shadow-[5px_5px_0px_#111111] overflow-hidden flex flex-col ${
                isFullscreen ? 'max-h-[34vh] shrink-0' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#FFE600] border-b-[3px] border-[#111111] shrink-0">
                <div className="flex items-center gap-2 flex-wrap">
                  {visibleCases.map((tc, idx) => {
                    const res = judgeResult?.results.find((r) => r.id === tc.id);
                    const active = idx === activeCaseIdx;
                    return (
                      <button
                        key={tc.id}
                        type="button"
                        onClick={() => setActiveCaseIdx(idx)}
                        className={`px-2.5 py-1 text-xs font-black uppercase border-2 border-[#111111] cursor-pointer ${
                          active
                            ? 'bg-[#111111] text-white'
                            : res
                            ? res.passed
                              ? 'bg-[#00D26A] text-[#111111]'
                              : 'bg-[#FF3B30] text-white'
                            : 'bg-white text-[#111111]'
                        }`}
                      >
                        Case {idx + 1}
                      </button>
                    );
                  })}
                </div>

                <span className="text-[11px] font-black uppercase text-[#111111]">
                  + {hiddenCount} hidden cases
                </span>
              </div>

              <div className="p-4 space-y-3 text-xs font-mono overflow-y-auto">
                {judgeResult?.compileError && (
                  <div>
                    <p className="font-sans text-[11px] font-black uppercase text-[#FF3B30] mb-1">
                      Compile Output
                    </p>
                    <pre className="p-3 bg-[#FFE3E1] border-2 border-[#111111] text-[#111111] overflow-x-auto whitespace-pre-wrap">
                      {judgeResult.compileError}
                    </pre>
                  </div>
                )}

                {activeCase && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="font-sans text-xs font-bold text-ink-muted">
                        {activeCase.explanation || `Sample test case ${activeCaseIdx + 1}`}
                      </span>
                      {activeCaseResult && (
                        <span
                          className={`px-2 py-0.5 text-[10px] font-black uppercase ${
                            activeCaseResult.passed ? 'comic-badge-green' : 'comic-badge-red'
                          }`}
                        >
                          {activeCaseResult.verdict} · {activeCaseResult.timeMs}ms
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <p className="font-sans text-[10px] font-black uppercase text-ink-muted mb-1">
                          Input (stdin)
                        </p>
                        <pre className="p-2.5 bg-white border-2 border-[#111111] overflow-x-auto whitespace-pre-wrap">
                          {activeCase.input.trimEnd() || '(empty)'}
                        </pre>
                      </div>
                      <div>
                        <p className="font-sans text-[10px] font-black uppercase text-ink-muted mb-1">
                          Expected Output (stdout)
                        </p>
                        <pre className="p-2.5 bg-white border-2 border-[#111111] overflow-x-auto whitespace-pre-wrap">
                          {activeCase.expectedOutput || '(empty)'}
                        </pre>
                      </div>
                    </div>

                    {activeCaseResult && (
                      <div>
                        <p className="font-sans text-[10px] font-black uppercase text-ink-muted mb-1">
                          Your Output
                        </p>
                        <pre
                          className={`p-2.5 border-2 border-[#111111] overflow-x-auto whitespace-pre-wrap ${
                            activeCaseResult.passed ? 'bg-[#D9FDE5]' : 'bg-[#FFE3E1]'
                          }`}
                        >
                          {activeCaseResult.actualOutput || '(empty)'}
                        </pre>
                        {activeCaseResult.stderr && (
                          <pre className="mt-2 p-2.5 bg-[#FFE3E1] border-2 border-[#111111] text-[#FF3B30] whitespace-pre-wrap">
                            {activeCaseResult.stderr}
                          </pre>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
