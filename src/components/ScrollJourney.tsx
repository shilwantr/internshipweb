import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import {
  ProtagonistCollege,
  ProtagonistKid,
  ProtagonistPro,
  ProtagonistWithUs,
} from './characters/ProtagonistStages';
import { SpeechBubble } from './ui/SpeechBubble';
import { ComicButton } from './ui/ComicButton';
import { getScrollStage, getStageJumpFraction, type ScrollStageIndex } from '../utils/ugLogic';
import { soundEngine } from '../utils/soundEngine';

interface ScrollJourneyProps {
  onStartChapter: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

interface StageMeta {
  index: ScrollStageIndex;
  num: string;
  roman: string;
  plateNote: string;
  shortLabel: string;
  title: string;
  bubble: string;
  highlight: string;
  bubbleAccent: 'red' | 'blue';
  copy: string;
}

const STAGES: StageMeta[] = [
  {
    index: 0,
    num: '01',
    roman: 'I',
    plateNote: 'Fig. 01 — The Starting Fog',
    shortLabel: 'The Kid',
    title: 'Fresh Admit, Total Fog',
    bubble: 'So… what do I do after school?',
    highlight: 'what do I do',
    bubbleAccent: 'red',
    copy: 'Every UG student starts here—overwhelmed by contradictory advice, buried in saved playlists, unsure which skills actually matter.',
  },
  {
    index: 1,
    num: '02',
    roman: 'II',
    plateNote: 'Fig. 02 — Theory Meets Reality',
    shortLabel: 'College',
    title: 'Backpack On, Lectures Rolling',
    bubble: 'College started — where do I get real projects?',
    highlight: 'real projects?',
    bubbleAccent: 'blue',
    copy: 'Classrooms teach theory and exam syntax. We bridge the gap between lecture slides and portfolio builds recruiters actually click.',
  },
  {
    index: 2,
    num: '03',
    roman: 'III',
    plateNote: 'Fig. 03 — Inside the Studio',
    shortLabel: 'Join Us',
    title: 'Mentors, Squads & First Ship',
    bubble: 'Wait… I just shipped my first real project.',
    highlight: 'first real project.',
    bubbleAccent: 'red',
    copy: 'Walk into weekly build sprints, honest line-by-line resume teardowns, and 1:1 seniors who remember being stuck in semester two.',
  },
  {
    index: 3,
    num: '04',
    roman: 'IV',
    plateNote: 'Fig. 04 — Ready to Ship',
    shortLabel: 'Proper Pro',
    title: 'Laptop Open, Coffee Steaming',
    bubble: 'Internship secured. Coffee ready. Let’s build.',
    highlight: 'Internship secured.',
    bubbleAccent: 'blue',
    copy: 'Step out of the portal at full stride—live portfolio shipped, mock interviews cleared, and your internship offer waiting in the inbox.',
  },
];

const STAGE_3_CALLOUTS = ['1:1 Guidance', 'Live Projects', 'Resume Fix', 'Mock Interviews'];

export function ScrollJourney({
  onStartChapter,
  soundEnabled,
  onToggleSound,
}: ScrollJourneyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState<ScrollStageIndex>(0);
  const [scrollPct, setScrollPct] = useState<number>(0);
  const prevStageRef = useRef<ScrollStageIndex>(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Silky, weighted editorial spring for film-like scrub inertia
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 28,
    mass: 0.65,
    restDelta: 0.0005,
  });

  // Multi-layer parallax choreography
  const characterScale = useTransform(smoothProgress, [0, 0.34, 0.66, 1], [0.92, 0.97, 1.01, 1.06]);
  const characterFloatY = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [4, -4, 3, -4, 0]);
  const farSkylineX = useTransform(smoothProgress, [0, 1], ['2%', '-28%']);
  const midSketchX = useTransform(smoothProgress, [0, 1], ['6%', '-42%']);
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0.02, 1]);

  // Smooth overlapping cross-fade windows (editorial film dissolve, zero dead zones)
  const stage1Opacity = useTransform(smoothProgress, [0, 0.19, 0.28], [1, 1, 0]);
  const stage2Opacity = useTransform(smoothProgress, [0.19, 0.28, 0.44, 0.53], [0, 1, 1, 0]);
  const stage3Opacity = useTransform(smoothProgress, [0.44, 0.53, 0.69, 0.78], [0, 1, 1, 0]);
  const stage4Opacity = useTransform(smoothProgress, [0.69, 0.78, 1], [0, 1, 1]);

  // Graceful horizontal drift on each chapter plate
  const stage1X = useTransform(smoothProgress, [0, 0.28], [0, -24]);
  const stage2X = useTransform(smoothProgress, [0.19, 0.3, 0.53], [26, 0, -24]);
  const stage3X = useTransform(smoothProgress, [0.44, 0.55, 0.78], [26, 0, -24]);
  const stage4X = useTransform(smoothProgress, [0.69, 0.8, 1], [26, 0, 0]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const pct = Math.max(0, Math.min(100, Math.round(latest * 100)));
    setScrollPct((prev) => (prev === pct ? prev : pct));

    const nextStage = getScrollStage(latest);
    if (nextStage !== prevStageRef.current) {
      const direction = nextStage > prevStageRef.current ? 'up' : 'down';
      prevStageRef.current = nextStage;
      setActiveStage(nextStage);
      soundEngine.playStageTransition(nextStage, direction);
    }
  });

  useEffect(() => {
    const initial = scrollYProgress.get();
    setScrollPct(Math.max(0, Math.min(100, Math.round(initial * 100))));
  }, [scrollYProgress]);

  const jumpToStage = (stage: ScrollStageIndex) => {
    soundEngine.unlock();
    soundEngine.playStageTransition(stage, stage >= activeStage ? 'up' : 'down');
    setActiveStage(stage);
    prevStageRef.current = stage;

    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollableHeight = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetScrollY = containerTop + scrollableHeight * getStageJumpFraction(stage);

    window.scrollTo({
      top: targetScrollY,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const currentStage = STAGES[activeStage];

  // Reduced-motion accessibility fallback: serene 2×2 broadsheet plates
  if (prefersReducedMotion) {
    return (
      <section id="journey" aria-label="Student growth journey" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-ink pb-5">
          <div>
            <p className="font-editorial italic text-sm text-comic-red tracking-wide">
              Illustrated Feature — Four Plates
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-ink mt-1 font-semibold tracking-tight">
              From First-Year Fog to Ready to Ship
            </h2>
          </div>
          <p className="font-editorial italic text-sm text-ink-muted">
            Reduced-motion broadsheet edition
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {STAGES.map((stage) => (
            <article
              key={stage.num}
              className="bg-[#FEFCF8] border border-ink/80 p-6 sm:p-7 flex flex-col justify-between gap-5"
            >
              <div className="flex items-baseline justify-between border-b border-ink-faint pb-2.5">
                <span className="font-editorial italic text-base text-ink">
                  <span className="text-comic-red font-semibold not-italic mr-2">Plate {stage.roman}</span>
                  {stage.shortLabel}
                </span>
                <span className="font-comic text-xs tracking-wider uppercase text-ink-muted">
                  {stage.plateNote}
                </span>
              </div>

              <div className="flex flex-col items-center py-2">
                <SpeechBubble highlightWord={stage.highlight} accent={stage.bubbleAccent} tail="bottom-center" compact>
                  {stage.bubble}
                </SpeechBubble>
                <div className="mt-4">
                  {stage.index === 0 && <ProtagonistKid className="w-60 h-52" />}
                  {stage.index === 1 && <ProtagonistCollege className="w-60 h-52" />}
                  {stage.index === 2 && <ProtagonistWithUs className="w-64 h-52" />}
                  {stage.index === 3 && <ProtagonistPro className="w-60 h-52" />}
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-editorial text-xl font-semibold text-ink">{stage.title}</h3>
                <p className="font-sans text-sm text-ink-muted leading-relaxed">{stage.copy}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <ComicButton variant="primary" size="lg" onClick={onStartChapter}>
            Start Your Chapter
            <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
          </ComicButton>
        </div>
      </section>
    );
  }

  return (
    <section
      id="journey"
      ref={containerRef}
      data-testid="scroll-journey"
      data-stage={activeStage}
      aria-label="Scroll-driven student transformation journey"
      className="relative h-[420vh] w-full scroll-mt-16"
    >
      {/* Sticky Minimal Broadsheet Stage */}
      <div className="sticky top-14 sm:top-16 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] min-h-[560px] max-h-[880px] flex flex-col justify-between overflow-hidden bg-paper border-y border-ink/85">
        {/* Top Minimal Editorial Progress Track + Chapter Index */}
        <div className="w-full bg-[#FEFCF8]/95 border-b border-ink/20 z-20">
          {/* Ultra-crisp live scrub progress hairline */}
          <div className="h-[2.5px] w-full bg-paper-alt overflow-hidden">
            <motion.div
              className="h-full bg-comic-red origin-left"
              style={{ scaleX: progressBarScaleX }}
            />
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
            <div
              className="flex items-center gap-4 sm:gap-7 overflow-x-auto"
              role="tablist"
              aria-label="Journey chapters"
            >
              {STAGES.map((stage) => {
                const isActive = activeStage === stage.index;
                return (
                  <button
                    key={stage.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => jumpToStage(stage.index)}
                    className={`relative py-1 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                      isActive ? 'text-ink font-semibold' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <span className={`font-editorial italic mr-1.5 ${isActive ? 'text-comic-red' : 'text-ink-muted/70'}`}>
                      {stage.roman}.
                    </span>
                    <span className="font-sans tracking-tight">{stage.shortLabel}</span>

                    {isActive && (
                      <motion.span
                        layoutId="journey-active-underline"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute left-0 right-0 -bottom-[11px] h-[2px] bg-comic-red"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="hidden sm:inline font-editorial italic text-xs text-ink-muted tabular-nums">
                {String(scrollPct).padStart(2, '0')}% read
              </span>

              <button
                type="button"
                onClick={onToggleSound}
                aria-label={soundEnabled ? 'Mute scroll sound effects' : 'Enable scroll sound effects'}
                aria-pressed={soundEnabled}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-ink/30 bg-paper text-xs font-sans text-ink hover:border-ink hover:bg-paper-alt cursor-pointer transition-colors"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-comic-blue" strokeWidth={2} />
                    <span className="hidden sm:inline">Audio On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-ink-muted" strokeWidth={2} />
                    <span className="hidden sm:inline">Muted</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Main Broadsheet Two-Column Spread */}
        <div className="relative flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-10 items-center">
          {/* Left: Minimal Ink-Sketch Illustrated Plate (7 cols) */}
          <div className="md:col-span-7 relative h-[270px] sm:h-[360px] md:h-[445px] bg-[#FEFCF8] border border-ink/80 overflow-hidden flex flex-col items-center justify-end pb-5 sm:pb-7">
            {/* Inner broadsheet mat hairline frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 sm:inset-2.5 border border-ink-faint/80"
            />

            {/* Subtle paper stipple corner wash */}
            <div
              className="pointer-events-none absolute top-0 right-0 w-36 h-36 bg-halftone-ink opacity-[0.06]"
              aria-hidden="true"
            />

            {/* Quiet editorial plate header inside canvas */}
            <div className="absolute top-4 sm:top-5 left-5 sm:left-6 right-5 sm:right-6 z-20 flex items-center justify-between text-[11px] sm:text-xs">
              <span className="font-editorial italic text-ink-muted">
                {currentStage.plateNote}
              </span>
              <span className="font-comic tracking-widest uppercase text-ink tabular-nums">
                PLATE <span className="text-comic-red">{currentStage.roman}</span> / IV
              </span>
            </div>

            {/* Far Layer Parallax: Delicate architectural skyline linework */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 1200 220"
              fill="none"
              style={{ x: farSkylineX }}
              className="pointer-events-none absolute bottom-10 left-0 w-[145%] h-36 sm:h-48 opacity-[0.14]"
            >
              <path d="M50 180 L50 140 L120 140 L120 180" stroke="#191716" strokeWidth="1.2" />
              <path d="M260 180 L260 100 L330 74 L400 100 L400 180" stroke="#191716" strokeWidth="1.2" />
              <circle cx="330" cy="112" r="13" stroke="#2155CD" strokeWidth="1.1" />
              <path d="M330 105 L330 112 L335 115" stroke="#2155CD" strokeWidth="1.1" />
              <path d="M540 180 L540 126 L640 126 L640 180" stroke="#191716" strokeWidth="1.1" />
              <path d="M840 180 L840 82 L900 82 L900 180 M920 180 L920 50 L988 50 L988 180 M1008 180 L1008 98 L1090 98 L1090 180" stroke="#191716" strokeWidth="1.2" />
            </motion.svg>

            {/* Mid Layer Parallax: Faint editorial drafting ticks & clouds */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 1200 160"
              fill="none"
              style={{ x: midSketchX }}
              className="pointer-events-none absolute top-14 left-0 w-[155%] h-24 opacity-[0.18]"
            >
              <path d="M90 52 Q 112 38, 134 52 Q 152 46, 162 58 L84 58 Z" stroke="#191716" strokeWidth="1" />
              <path d="M460 40 L488 40 M474 26 L474 54" stroke="#B8AFA1" strokeWidth="0.9" />
              <rect x="700" y="34" width="110" height="62" stroke="#2155CD" strokeWidth="1" strokeDasharray="4 4" />
              <path d="M718 52 H792 M718 66 H770 M718 80 H784" stroke="#191716" strokeWidth="0.9" />
            </motion.svg>

            {/* Minimal inked speech callout floating gracefully above character */}
            <div className="relative z-20 mb-0.5 sm:mb-1 px-4 max-w-[90%] text-center min-h-[48px] flex items-end justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.num}
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: 'bottom center' }}
                >
                  <div className="relative inline-block bg-paper border border-ink/75 px-3.5 py-1.5 text-[13px] sm:text-[14.5px] font-bubble tracking-wide text-ink shadow-[2px_2px_0px_rgba(25,23,22,0.12)]">
                    <span className="italic font-editorial font-normal normal-case">
                      “{currentStage.bubble}”
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 14 9"
                      className="absolute -bottom-[8px] left-1/2 -translate-x-1/2 w-[14px] h-[9px]"
                      fill="none"
                    >
                      <path d="M1 0 L7 8 L13 0" fill="#FBF8F3" />
                      <path d="M1 0 L7 8 L13 0" stroke="#191716" strokeWidth="1" opacity="0.75" />
                    </svg>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Layered Protagonist Ink-Sketch Rig anchored on baseline */}
            <motion.div
              style={{ scale: characterScale, y: characterFloatY }}
              className="relative z-10 origin-bottom w-[240px] h-[185px] sm:w-[300px] sm:h-[250px] md:w-[340px] md:h-[285px] flex items-end justify-center"
            >
              <motion.div
                style={{ opacity: stage1Opacity, x: stage1X }}
                className="absolute inset-0 flex items-end justify-center pointer-events-none"
              >
                <ProtagonistKid className="w-full h-full" />
              </motion.div>

              <motion.div
                style={{ opacity: stage2Opacity, x: stage2X }}
                className="absolute inset-0 flex items-end justify-center pointer-events-none"
              >
                <ProtagonistCollege className="w-full h-full" />
              </motion.div>

              <motion.div
                style={{ opacity: stage3Opacity, x: stage3X }}
                className="absolute inset-0 flex items-end justify-center pointer-events-none"
              >
                <ProtagonistWithUs className="w-full h-full" />
              </motion.div>

              <motion.div
                style={{ opacity: stage4Opacity, x: stage4X }}
                className="absolute inset-0 flex items-end justify-center pointer-events-none"
              >
                <ProtagonistPro className="w-full h-full" />
              </motion.div>
            </motion.div>
          </div>

          {/* Right: Editorial Broadsheet Narrative Column (5 cols) */}
          <div className="md:col-span-5 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.num}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4 sm:space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span className="font-editorial italic text-base text-comic-red font-medium">
                    Chapter {currentStage.roman}
                  </span>
                  <span className="h-[1px] w-8 bg-ink/30" aria-hidden="true" />
                  <span className="font-sans text-xs uppercase tracking-[0.14em] text-ink-muted">
                    {currentStage.shortLabel}
                  </span>
                </div>

                <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[42px] text-ink font-semibold leading-[1.08] tracking-tight text-balance">
                  {currentStage.title}
                </h2>

                <div className="broadsheet-rule w-16" aria-hidden="true" />

                <p className="font-editorial text-base sm:text-[18px] text-ink-muted leading-relaxed">
                  {currentStage.copy}
                </p>

                {/* Stage 3 quiet editorial tags */}
                {activeStage === 2 && (
                  <div className="pt-1 flex flex-wrap gap-2">
                    {STAGE_3_CALLOUTS.map((label, idx) => (
                      <span
                        key={label}
                        className={`font-sans text-xs font-medium tracking-wide px-2.5 py-1 border bg-[#FEFCF8] ${
                          idx % 2 === 0
                            ? 'border-comic-red/40 text-comic-red'
                            : 'border-comic-blue/40 text-comic-blue'
                        }`}
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                )}

                {/* Navigation / Final CTA */}
                {activeStage === 3 ? (
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <ComicButton variant="primary" size="md" onClick={onStartChapter}>
                      Start Your Chapter
                      <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                    </ComicButton>
                  </div>
                ) : (
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => jumpToStage((activeStage + 1) as ScrollStageIndex)}
                      className="group inline-flex items-center gap-2 font-sans text-sm font-medium text-ink border-b border-ink/40 pb-0.5 hover:border-comic-red hover:text-comic-red cursor-pointer transition-colors"
                    >
                      <span>Continue to {STAGES[activeStage + 1].shortLabel}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={2}
                      />
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Quiet Broadsheet Footer Caption */}
        <div className="w-full border-t border-ink/15 bg-paper">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between text-xs text-ink-muted">
            <span className="font-editorial italic">
              Scroll smoothly to move through all four plates — or select a chapter above.
            </span>
            <span className="font-sans uppercase tracking-[0.16em] text-[11px] text-ink shrink-0 ml-4">
              {activeStage < 3 ? 'Scroll to continue ↓' : 'End of feature'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
