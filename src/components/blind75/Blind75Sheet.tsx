import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Search } from 'lucide-react';
import {
  BLIND75_CATALOG,
  BLIND75_CATEGORIES,
  type Difficulty,
} from '../../data/blind75';

interface Blind75SheetProps {
  solvedSet: Set<string>;
  onSelectProblem: (slug: string) => void;
}

const DIFF_PILL: Record<Difficulty, string> = {
  Easy: 'bg-[#D9FDE5] text-[#111111] border-2 border-[#111111]',
  Medium: 'bg-[#FFE600] text-[#111111] border-2 border-[#111111]',
  Hard: 'bg-[#FF3B30] text-white border-2 border-[#111111]',
};

export const Blind75Sheet: React.FC<Blind75SheetProps> = ({
  solvedSet,
  onSelectProblem,
}) => {
  const [query, setQuery] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unsolved' | 'solved'>('all');
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(BLIND75_CATEGORIES.map((c, idx) => [c, idx < 3]))
  );

  const stats = useMemo(() => {
    const total = BLIND75_CATALOG.length;
    let solved = 0;
    let easyTotal = 0;
    let easySolved = 0;
    let medTotal = 0;
    let medSolved = 0;
    let hardTotal = 0;
    let hardSolved = 0;

    for (const p of BLIND75_CATALOG) {
      const done = solvedSet.has(p.slug);
      if (done) solved++;
      if (p.difficulty === 'Easy') {
        easyTotal++;
        if (done) easySolved++;
      } else if (p.difficulty === 'Medium') {
        medTotal++;
        if (done) medSolved++;
      } else {
        hardTotal++;
        if (done) hardSolved++;
      }
    }

    return { total, solved, easyTotal, easySolved, medTotal, medSolved, hardTotal, hardSolved };
  }, [solvedSet]);

  const progressPct = stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0;

  const filteredByCategory = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<string, typeof BLIND75_CATALOG>();
    for (const cat of BLIND75_CATEGORIES) {
      map.set(cat, []);
    }
    for (const p of BLIND75_CATALOG) {
      const done = solvedSet.has(p.slug);
      if (difficultyFilter !== 'All' && p.difficulty !== difficultyFilter) continue;
      if (statusFilter === 'unsolved' && done) continue;
      if (statusFilter === 'solved' && !done) continue;
      if (
        q &&
        !`${p.title} ${p.patternTag} ${p.category} ${p.lcNumber}`.toLowerCase().includes(q)
      ) {
        continue;
      }
      map.get(p.category)?.push(p);
    }
    return map;
  }, [query, difficultyFilter, statusFilter, solvedSet]);

  const toggleCategory = (cat: string) => {
    setOpenCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  const expandAll = () =>
    setOpenCategories(Object.fromEntries(BLIND75_CATEGORIES.map((c) => [c, true])));
  const collapseAll = () =>
    setOpenCategories(Object.fromEntries(BLIND75_CATEGORIES.map((c) => [c, false])));

  return (
    <div className="space-y-6">
      {/* Top Progress Hero Bar */}
      <div className="comic-halftone-bg border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block comic-badge-red px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider mb-2">
              Blind 75 · Comicsy Edition
            </span>
            <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#111111] leading-none">
              Flip Every Red Card Green
            </h1>
            <p className="text-sm text-ink-muted mt-2 font-sans">
              18 pattern categories · 75 problems · 525 stdin/stdout test cases · C++, C, Java & Python
            </p>
          </div>

          <div className="text-right bg-white border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] px-5 py-3">
            <p className="text-[11px] font-black uppercase tracking-wider text-ink-muted">
              Solved Progress
            </p>
            <p className="font-editorial text-3xl font-bold text-[#111111] tabular-nums leading-tight">
              {stats.solved}{' '}
              <span className="text-lg font-normal text-ink-muted">/ {stats.total}</span>
            </p>
          </div>
        </div>

        {/* Thick comic progress bar filling from Red to Green */}
        <div className="h-5 w-full bg-[#FFE3E1] border-[3px] border-[#111111] overflow-hidden relative">
          <div
            className="h-full transition-all duration-500 ease-out"
            style={{
              width: `${Math.max(progressPct, stats.solved > 0 ? 4 : 0)}%`,
              background:
                progressPct >= 100
                  ? '#00D26A'
                  : 'linear-gradient(90deg, #FF3B30 0%, #FFE600 50%, #00D26A 100%)',
            }}
          />
          <span className="absolute inset-0 flex items-center justify-center text-[11px] font-black uppercase tracking-widest text-[#111111]">
            {progressPct}% Complete
          </span>
        </div>

        {/* Difficulty breakdown pills */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 text-xs font-black uppercase rounded-md bg-[#D9FDE5] border-2 border-[#111111] shadow-[2px_2px_0px_#111111]">
              Easy {stats.easySolved}/{stats.easyTotal}
            </span>
            <span className="px-3 py-1 text-xs font-black uppercase rounded-md bg-[#FFE600] border-2 border-[#111111] shadow-[2px_2px_0px_#111111]">
              Medium {stats.medSolved}/{stats.medTotal}
            </span>
            <span className="px-3 py-1 text-xs font-black uppercase rounded-md bg-[#FF3B30] text-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111]">
              Hard {stats.hardSolved}/{stats.hardTotal}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            <button
              type="button"
              onClick={expandAll}
              className="px-2.5 py-1 bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] cursor-pointer hover:bg-[#FFE600]"
            >
              Expand All
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="px-2.5 py-1 bg-white border-2 border-[#111111] shadow-[2px_2px_0px_#111111] cursor-pointer hover:bg-[#FFE600]"
            >
              Collapse All
            </button>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 relative">
          <Search className="w-4 h-4 text-[#111111] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, pattern, or LC#..."
            className="w-full pl-9 pr-3 py-2.5 border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] bg-white text-sm font-sans font-medium text-[#111111]"
          />
        </div>

        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value as Difficulty | 'All')}
          className="md:col-span-3 px-3 py-2.5 border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] bg-white text-sm font-bold text-[#111111]"
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <div className="md:col-span-4 grid grid-cols-3 gap-2">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'unsolved', label: 'Unsolved' },
              { id: 'solved', label: 'Solved' },
            ] as const
          ).map((item) => {
            const active = statusFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStatusFilter(item.id)}
                className={`py-2 text-xs font-black uppercase border-[3px] border-[#111111] cursor-pointer transition-transform ${
                  active
                    ? item.id === 'unsolved'
                      ? 'bg-[#FF3B30] text-white shadow-[2px_2px_0px_#111111]'
                      : item.id === 'solved'
                      ? 'bg-[#00D26A] text-[#111111] shadow-[2px_2px_0px_#111111]'
                      : 'bg-[#111111] text-white shadow-[2px_2px_0px_#FFE600]'
                    : 'bg-white text-[#111111] shadow-[3px_3px_0px_#111111]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 18 Collapsible Pattern Category Accordions */}
      <div className="space-y-4">
        {BLIND75_CATEGORIES.map((category) => {
          const allInCat = BLIND75_CATALOG.filter((p) => p.category === category);
          const visibleProblems = filteredByCategory.get(category) ?? [];
          if ((query || difficultyFilter !== 'All' || statusFilter !== 'all') && visibleProblems.length === 0) {
            return null;
          }
          const catSolved = allInCat.filter((p) => solvedSet.has(p.slug)).length;
          const catComplete = catSolved === allInCat.length && allInCat.length > 0;
          const isOpen = openCategories[category] ?? Boolean(query);

          return (
            <div
              key={category}
              className={`border-[3px] border-[#111111] shadow-[5px_5px_0px_#111111] overflow-hidden ${
                catComplete ? 'bg-[#D9FDE5]' : 'bg-[#FFFDF7]'
              }`}
            >
              <button
                type="button"
                onClick={() => toggleCategory(category)}
                className={`w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left cursor-pointer border-b-[3px] border-[#111111] ${
                  isOpen ? '' : 'border-b-0'
                } ${catComplete ? 'bg-[#00D26A]' : 'bg-white hover:bg-[#FEF3C7]'}`}
              >
                <div className="flex items-center gap-2.5">
                  {isOpen ? (
                    <ChevronDown className="w-5 h-5 text-[#111111] shrink-0" strokeWidth={2.8} />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-[#111111] shrink-0" strokeWidth={2.8} />
                  )}
                  <span className="font-editorial text-xl font-bold text-[#111111]">
                    {category}
                  </span>
                </div>

                <span
                  className={`px-2.5 py-0.5 text-xs font-black tabular-nums rounded-md ${
                    catComplete ? 'bg-white text-[#111111] border-2 border-[#111111]' : 'comic-badge-red'
                  }`}
                >
                  {catSolved} / {allInCat.length}
                </span>
              </button>

              {isOpen && (
                <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {visibleProblems.map((problem) => {
                    const isSolved = solvedSet.has(problem.slug);
                    return (
                      <button
                        key={problem.slug}
                        type="button"
                        onClick={() => onSelectProblem(problem.slug)}
                        className={`w-full text-left p-4 flex flex-col justify-between gap-3 cursor-pointer ${
                          isSolved ? 'comic-card-solved' : 'comic-card-unsolved'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[11px] font-mono font-bold text-[#111111]/65">
                              #{problem.id} · LC {problem.lcNumber}
                            </p>
                            <h3 className="font-editorial text-lg font-bold text-[#111111] leading-snug mt-0.5">
                              {problem.title}
                            </h3>
                          </div>

                          <span
                            className={`px-2 py-0.5 text-[10px] font-black uppercase tracking-wider shrink-0 ${
                              isSolved ? 'comic-badge-green' : 'comic-badge-red'
                            }`}
                          >
                            {isSolved ? 'SOLVED ✓' : 'UNSOLVED'}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2 py-0.5 text-[11px] font-bold bg-white/90 border-2 border-[#111111] text-[#111111]">
                            {problem.patternTag}
                          </span>
                          <span className={`px-2 py-0.5 text-[11px] font-black uppercase ${DIFF_PILL[problem.difficulty]}`}>
                            {problem.difficulty}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
