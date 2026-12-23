import React, { useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import type { AcademicYear, AppPage, YearRoadmap } from '../types';
import { calculateRoadmapProgress } from '../utils/ugLogic';
import { ComicCard } from '../components/ui/ComicCard';
import { ComicButton } from '../components/ui/ComicButton';
import { DefiantStudent } from '../components/characters/SupportingCast';
import { SpeechBubble } from '../components/ui/SpeechBubble';
import { soundEngine } from '../utils/soundEngine';

interface GuidancePageProps {
  roadmaps: YearRoadmap[];
  completedTaskIds: string[];
  onToggleTask: (id: string) => void;
  onResetTasks: () => void;
  onNavigate: (page: AppPage) => void;
}

export function GuidancePage({
  roadmaps,
  completedTaskIds,
  onToggleTask,
  onResetTasks,
  onNavigate,
}: GuidancePageProps) {
  const [selectedYear, setSelectedYear] = useState<AcademicYear | 'All'>('All');
  const stats = calculateRoadmapProgress(roadmaps, completedTaskIds);

  const visibleRoadmaps =
    selectedYear === 'All' ? roadmaps : roadmaps.filter((rm) => rm.year === selectedYear);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      {/* Header Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b-2 border-ink pb-8">
        <div className="lg:col-span-8 space-y-3">
          <p className="font-comic text-sm tracking-widest uppercase text-comic-red">
            SECTION 02 · SEMESTER GUIDANCE
          </p>
          <h1 className="font-comic text-4xl sm:text-5xl text-ink leading-tight">
            THE NO-PANIC 4-YEAR UG ROADMAP
          </h1>
          <p className="font-editorial text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
            Check off milestones as you complete them—every box stays saved on your device so you can see real progress each semester instead of guessing what to learn next.
          </p>

          {/* Progress summary bar */}
          <div className="pt-3 max-w-xl">
            <div className="flex items-center justify-between text-xs sm:text-sm font-sans font-semibold text-ink mb-1.5 tabular-nums">
              <span>Overall UG Progress</span>
              <span>
                {stats.completed} / {stats.total} milestones ({stats.percent}%)
              </span>
            </div>
            <div className="w-full h-4 bg-white border-2 border-ink overflow-hidden">
              <div
                className="h-full bg-comic-red transition-all duration-300"
                style={{ width: `${stats.percent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col items-center">
          <SpeechBubble highlightWord="WON’T!" accent="red" tail="bottom-right" compact>
            NO, I WON’T QUIT EARLY!
          </SpeechBubble>
          <DefiantStudent className="w-48 h-40 mt-1" />
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter roadmap by college year">
          {(['All', '1st Year', '2nd Year', '3rd Year', '4th Year'] as const).map((year) => {
            const active = selectedYear === year;
            return (
              <button
                key={year}
                type="button"
                onClick={() => {
                  soundEngine.play('paper-tab');
                  setSelectedYear(year);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-sans font-semibold border-2 border-ink cursor-pointer transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-ink text-white shadow-[2px_2px_0px_#E63946]'
                    : 'bg-white text-ink hover:bg-comic-blue-soft'
                }`}
              >
                {year === 'All' ? 'All 4 Years' : year}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {completedTaskIds.length > 0 && (
            <button
              type="button"
              onClick={onResetTasks}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-sans font-semibold text-ink-muted hover:text-comic-red border border-ink-faint bg-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={2.2} />
              Reset Checks
            </button>
          )}
          <ComicButton variant="secondary" size="sm" onClick={() => onNavigate('mentors')}>
            Get 1:1 Guidance
            <ArrowRight className="w-4 h-4" strokeWidth={2.3} />
          </ComicButton>
        </div>
      </div>

      {/* Year Checklist Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visibleRoadmaps.map((rm) => {
          const yearStat = stats.byYear[rm.year];
          return (
            <ComicCard key={rm.year} className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b-2 border-ink">
                  <span className="font-comic text-2xl text-comic-red">{rm.year}</span>
                  <span className="font-sans text-xs font-semibold text-ink-muted tabular-nums">
                    {yearStat.completed} / {yearStat.total} done
                  </span>
                </div>
                <h2 className="font-comic text-2xl text-ink mt-3 leading-snug">{rm.headline}</h2>
                <p className="font-editorial text-sm text-ink-muted mt-1 mb-4">{rm.subtitle}</p>

                <ul className="space-y-3">
                  {rm.tasks.map((task) => {
                    const checked = completedTaskIds.includes(task.id);
                    return (
                      <li key={task.id}>
                        <label className="flex items-start gap-3 cursor-pointer group">
                          <span className="relative mt-0.5 flex items-center justify-center shrink-0">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => onToggleTask(task.id)}
                              className="peer sr-only"
                            />
                            <span className="w-5 h-5 border-2 border-ink bg-paper peer-checked:bg-comic-red peer-focus-visible:ring-2 peer-focus-visible:ring-comic-blue flex items-center justify-center shadow-[1.5px_1.5px_0px_#111111]">
                              {checked && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                            </span>
                          </span>
                          <span className="flex-1">
                            <span
                              className={`block font-sans text-sm font-semibold ${
                                checked
                                  ? 'line-through decoration-comic-red decoration-2 text-ink-muted'
                                  : 'text-ink group-hover:text-comic-blue'
                              }`}
                            >
                              {task.title}
                            </span>
                            <span className="block text-xs text-ink-muted mt-0.5">
                              {task.detail} · {task.category}
                            </span>
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </ComicCard>
          );
        })}
      </div>
    </div>
  );
}
