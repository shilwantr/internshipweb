import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import {
  computeStudentArchetype,
  QUIZ_QUESTIONS,
  STUDENT_ARCHETYPES,
  type ArchetypeId,
} from '../utils/broadsheetLogic';
import type { ComicStripConfig } from '../utils/comicStudioLogic';
import type { ProjectBlueprint } from '../types';
import { ComicStripCanvas } from './studio/ComicStripCanvas';
import { ComicButton } from './ui/ComicButton';
import { soundEngine } from '../utils/soundEngine';

interface ArchetypeQuizSectionProps {
  savedArchetypeId: ArchetypeId | null;
  projects: ProjectBlueprint[];
  onCompleteArchetype: (id: ArchetypeId) => void;
  onResetArchetype: () => void;
  onRemixInComicLab: (preset: ComicStripConfig) => void;
  onOpenProjectBlueprint: (project: ProjectBlueprint) => void;
  onOpenComicLabDirect: () => void;
}

export function ArchetypeQuizSection({
  savedArchetypeId,
  projects,
  onCompleteArchetype,
  onResetArchetype,
  onRemixInComicLab,
  onOpenProjectBlueprint,
  onOpenComicLabDirect,
}: ArchetypeQuizSectionProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const resolvedArchetype = savedArchetypeId
    ? STUDENT_ARCHETYPES[savedArchetypeId]
    : null;
  const currentQuestion = QUIZ_QUESTIONS[step] ?? QUIZ_QUESTIONS[0];

  const handleSelectOption = (optionId: string) => {
    soundEngine.unlock();
    const updated = { ...answers, [currentQuestion.id]: optionId };
    setAnswers(updated);

    if (step + 1 < QUIZ_QUESTIONS.length) {
      soundEngine.play('paper-tab');
      setStep((s) => s + 1);
    } else {
      soundEngine.play('tick');
      const result = computeStudentArchetype(updated);
      onCompleteArchetype(result.id);
    }
  };

  const handleRetake = () => {
    soundEngine.unlock();
    soundEngine.play('paper-tab');
    setAnswers({});
    setStep(0);
    onResetArchetype();
  };

  return (
    <section
      aria-labelledby="archetype-quiz-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-22"
    >
      <div className="bg-white border-2 border-ink shadow-[4px_4px_0px_#191716] p-6 sm:p-10">
        {!resolvedArchetype ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT EDITORIAL INTRO (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-comic-red">
                30-Second Sunday Feature · Custom Charactermoji
              </p>
              <h2
                id="archetype-quiz-heading"
                className="font-comic text-4xl sm:text-5xl text-ink leading-[1.06] text-balance"
              >
                WHICH CAMPUS BUILDER ARE YOU?
              </h2>
              <p className="font-editorial text-base sm:text-lg text-ink-muted leading-relaxed">
                Answer four brutally honest college scenarios to get your matched builder archetype, recommended project blueprint, and a hand-drawn Charactermoji ready to customize in Comic Lab.
              </p>

              {/* Progress dots / hairline bar */}
              <div className="pt-2 space-y-2">
                <div className="flex items-center justify-between text-xs font-sans font-semibold text-ink-muted tabular-nums">
                  <span>{currentQuestion.stepLabel}</span>
                  <span>{Math.round(((step + 1) / QUIZ_QUESTIONS.length) * 100)}%</span>
                </div>
                <div className="h-2 w-full bg-paper-alt border border-ink overflow-hidden">
                  <div
                    className="h-full bg-comic-red transition-all duration-200"
                    style={{ width: `${((step + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <ComicButton
                  variant="ghost"
                  ghostAccent="blue"
                  size="sm"
                  onClick={onOpenComicLabDirect}
                >
                  Skip straight to Comic Lab
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.3} />
                </ComicButton>
                <span className="text-xs font-sans text-ink-muted">
                  10 Characters · 10 Poses · 36 Prompts
                </span>
              </div>
            </div>

            {/* RIGHT INTERACTIVE SCENARIO DESK (7 cols) */}
            <div className="lg:col-span-7 bg-paper border-2 border-ink p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-comic text-sm tracking-widest uppercase text-comic-blue">
                  {currentQuestion.stepLabel}
                </span>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('paper-tab');
                      setStep((s) => Math.max(0, s - 1));
                    }}
                    className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2.3} />
                    Previous
                  </button>
                )}
              </div>

              <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-ink leading-snug">
                {currentQuestion.question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.id)}
                    className="group text-left p-4 bg-white border-2 border-ink hover:bg-comic-blue-soft hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#191716] transition-all duration-150 cursor-pointer flex flex-col justify-between gap-1.5"
                  >
                    <span className="font-sans text-sm font-semibold text-ink leading-snug">
                      {opt.label}
                    </span>
                    <span className="font-editorial italic text-xs text-ink-muted">
                      {opt.sublabel}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* PERSONALIZED ARCHETYPE RESULT & CHARACTERMOJI REVEAL */
          <div
            data-testid="archetype-result-card"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          >
            {/* LEFT: Live Personalized Charactermoji Strip (5 cols) */}
            <div className="lg:col-span-5 max-w-[330px] mx-auto w-full space-y-2">
              <ComicStripCanvas
                config={resolvedArchetype.comicConfig}
                className="w-full h-auto block"
              />
              <p className="text-center font-editorial italic text-xs text-ink-muted">
                Your matched Sunday strip — ready to tweak or export in Comic Lab.
              </p>
            </div>

            {/* RIGHT: Archetype Dossier & One-Click Handoff (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-comic-red">
                  {resolvedArchetype.issueBadge}
                </span>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-ink-muted hover:text-ink cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={2.2} />
                  Retake Quiz
                </button>
              </div>

              <h2
                id="archetype-quiz-heading"
                className="font-comic text-4xl sm:text-5xl text-ink leading-[1.06]"
              >
                {resolvedArchetype.title}
              </h2>

              <p className="font-editorial text-lg text-ink-muted leading-relaxed">
                {resolvedArchetype.tagline}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="bg-paper border border-ink-faint p-4 space-y-1">
                  <span className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-comic-blue">
                    Your Edge
                  </span>
                  <p className="font-sans text-sm text-ink leading-relaxed">
                    {resolvedArchetype.superpower}
                  </p>
                </div>
                <div className="bg-paper border border-ink-faint p-4 space-y-1">
                  <span className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-comic-red">
                    Watch Out For
                  </span>
                  <p className="font-sans text-sm text-ink leading-relaxed">
                    {resolvedArchetype.watchOut}
                  </p>
                </div>
              </div>

              <div className="bg-paper-alt/75 border-2 border-ink p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="block font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                    Matched Next Blueprint
                  </span>
                  <span className="font-comic text-xl text-ink">
                    {resolvedArchetype.recommendedProjectLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const matched = projects.find(
                      (p) => p.id === resolvedArchetype.recommendedProjectId
                    );
                    if (matched) onOpenProjectBlueprint(matched);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-comic-blue hover:text-ink cursor-pointer whitespace-nowrap shrink-0"
                >
                  Open Blueprint
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.3} />
                </button>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <ComicButton
                  variant="primary"
                  size="md"
                  onClick={() => onRemixInComicLab(resolvedArchetype.comicConfig)}
                >
                  <Sparkles className="w-4 h-4" strokeWidth={2.3} />
                  Remix in Comic Lab
                </ComicButton>
                <span className="text-xs font-sans text-ink-muted">
                  Opens Comic Lab preloaded with your character & caption
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
