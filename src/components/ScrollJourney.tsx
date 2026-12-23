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
  shortLabel: string;
  title: string;
  bubble: string;
  highlight: string;
  bubbleAccent: 'red' | 'blue';
  copy: string;
  snapWord: string;
}

const STAGES: StageMeta[] = [
  {
    index: 0,
    num: '01',
    shortLabel: 'The Kid',
    title: 'Fresh Admit, Total Fog',
    bubble: 'SO... WHAT DO I DO AFTER SCHOOL?',
    highlight: 'WHAT DO I DO',
    bubbleAccent: 'red',
    copy: 'Every UG student starts here—overwhelmed by contradictory advice, buried in saved playlists, unsure which skills actually matter.',
    snapWord: 'HUH?!',
  },
  {
    index: 1,
    num: '02',
    shortLabel: 'College',
    title: 'Backpack On, Lectures Rolling',
    bubble: 'COLLEGE STARTED! WAIT—WHERE DO I GET REAL PROJECTS?',
    highlight: 'REAL PROJECTS?',
    bubbleAccent: 'blue',
    copy: 'Classrooms teach theory and exam syntax. We bridge the gap between lecture slides and portfolio builds recruiters actually click.',
    snapWord: 'ZIP!',
  },
  {
    index: 2,
    num: '03',
    shortLabel: 'Join Us',
    title: 'Mentors, Squads & First Ship',
    bubble: 'WAIT... I JUST SHIPPED MY FIRST REAL PROJECT!',
    highlight: 'FIRST REAL PROJECT!',
    bubbleAccent: 'red',
    copy: 'Walk into weekly build sprints, honest line-by-line resume teardowns, and 1:1 seniors who remember being stuck in semester two.',
    snapWord: 'CLICK!',
  },
  {
    index: 3,
    num: '04',
    shortLabel: 'Proper Pro',
    title: 'Laptop Open, Coffee Steaming',
    bubble: 'INTERNSHIP SECURED. COFFEE READY. LET’S BUILD.',
    highlight: 'INTERNSHIP SECURED.',
    bubbleAccent: 'blue',
    copy: 'Step out of the portal at full stride—live portfolio shipped, mock interviews cleared, and your internship offer waiting in the inbox.',
    snapWord: 'SHIPPED!',
  },
];

const STAGE_3_CALLOUTS = ['1:1 GUIDANCE', 'LIVE PROJECTS', 'RESUME FIX', 'MOCK INTERVIEWS'];

export function ScrollJourney({
  onStartChapter,
  soundEnabled,
  onToggleSound,
}: ScrollJourneyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState<ScrollStageIndex>(0);
  const [snapBanner, setSnapBanner] = useState<string | null>(null);
  const prevStageRef = useRef<ScrollStageIndex>(0);
  const snapTimerRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  // Continuous protagonist scale (Kid -> College -> Join Us -> Pro)
  const characterScale = useTransform(smoothProgress, [0, 0.34, 0.66, 1], [0.82, 0.91, 0.97, 1.05]);
  const bgParallaxX = useTransform(smoothProgress, [0, 1], ['4%', '-36%']);
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0.06, 1]);

  // Crisp overlapping cross-fade windows (zero dead zones)
  const stage1Opacity = useTransform(smoothProgress, [0, 0.21, 0.27], [1, 1, 0]);
  const stage2Opacity = useTransform(smoothProgress, [0.21, 0.27, 0.46, 0.52], [0, 1, 1, 0]);
  const stage3Opacity = useTransform(smoothProgress, [0.46, 0.52, 0.71, 0.77], [0, 1, 1, 0]);
  const stage4Opacity = useTransform(smoothProgress, [0.71, 0.77, 1], [0, 1, 1]);

  // Subtle horizontal walk slide per chapter entry
  const stage1X = useTransform(smoothProgress, [0, 0.26], [0, -18]);
  const stage2X = useTransform(smoothProgress, [0.21, 0.3, 0.51], [24, 0, -18]);
  const stage3X = useTransform(smoothProgress, [0.46, 0.55, 0.76], [24, 0, -18]);
  const stage4X = useTransform(smoothProgress, [0.71, 0.82, 1], [24, 0, 0]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextStage = getScrollStage(latest);
    if (nextStage !== prevStageRef.current) {
      const direction = nextStage > prevStageRef.current ? 'up' : 'down';
      prevStageRef.current = nextStage;
      setActiveStage(nextStage);
      soundEngine.playStageTransition(nextStage, direction);

      setSnapBanner(STAGES[nextStage].snapWord);
      if (snapTimerRef.current) {
        window.clearTimeout(snapTimerRef.current);
      }
      snapTimerRef.current = window.setTimeout(() => {
        setSnapBanner(null);
      }, 480);
    }
  });

  useEffect(() => {
    return () => {
      if (snapTimerRef.current) window.clearTimeout(snapTimerRef.current);
    };
  }, []);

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

  // Reduced-motion accessibility fallback: clean 4-panel vertical Sunday comic strip
  if (prefersReducedMotion) {
    return (
      <section id="journey" aria-label="Student growth journey" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div>
            <p className="font-comic text-sm tracking-widest uppercase text-comic-red">
              THE 4-CHAPTER GROWTH STRIP
            </p>
            <h2 className="font-comic text-3xl sm:text-4xl text-ink mt-1">
              FROM CONFUSED KID TO PROPER PRO
            </h2>
          </div>
          <p className="font-editorial text-sm text-ink-muted">
            Reduced-motion Sunday strip edition
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STAGES.map((stage) => (
            <div
              key={stage.num}
              className="bg-white border-2 border-ink shadow-[4px_4px_0px_#111111] p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between border-b border-ink-faint pb-2">
                <span className="font-comic text-xl text-comic-red">{stage.num}. {stage.shortLabel}</span>
                <span className="font-sans text-xs font-semibold text-ink-muted">{stage.title}</span>
              </div>
              <div className="flex flex-col items-center py-2">
                <SpeechBubble highlightWord={stage.highlight} accent={stage.bubbleAccent} tail="bottom-center" compact>
                  {stage.bubble}
                </SpeechBubble>
                <div className="mt-4">
                  {stage.index === 0 && <ProtagonistKid className="w-48 h-44" />}
                  {stage.index === 1 && <ProtagonistCollege className="w-48 h-44" />}
                  {stage.index === 2 && <ProtagonistWithUs className="w-52 h-44" />}
                  {stage.index === 3 && <ProtagonistPro className="w-48 h-44" />}
                </div>
              </div>
              <p className="font-sans text-sm text-ink-muted leading-relaxed">{stage.copy}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <ComicButton variant="primary" size="lg" onClick={onStartChapter}>
            Start Your Chapter
            <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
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
      className="relative h-[380vh] sm:h-[400vh] w-full scroll-mt-16"
    >
      {/* Sticky flat 2D newspaper canvas stage */}
      <div className="sticky top-14 sm:top-16 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] min-h-[540px] max-h-[880px] flex flex-col justify-between overflow-hidden bg-paper border-y-2 border-ink">
        {/* Top newspaper progress track + Chapter Jump Bar + Sound Toggle */}
        <div className="w-full bg-white border-b-2 border-ink z-20">
          <div className="h-1.5 w-full bg-paper-alt overflow-hidden">
            <motion.div
              className="h-full bg-comic-red origin-left"
              style={{ scaleX: progressBarScaleX }}
            />
          </div>

          <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto" role="tablist" aria-label="Journey chapters">
              {STAGES.map((stage) => {
                const isActive = activeStage === stage.index;
                return (
                  <button
                    key={stage.num}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => jumpToStage(stage.index)}
                    className={`px-2.5 sm:px-3 py-1 text-xs sm:text-sm font-comic tracking-wide border-2 whitespace-nowrap shrink-0 cursor-pointer transition-all duration-120 ${
                      isActive
                        ? 'bg-ink text-white border-ink shadow-[2px_2px_0px_#E63946]'
                        : 'bg-paper text-ink border-ink/40 hover:border-ink hover:bg-paper-alt'
                    }`}
                  >
                    <span className={isActive ? 'text-comic-red mr-1' : 'text-ink-muted mr-1'}>
                      {stage.num}
                    </span>
                    {stage.shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute scroll sound effects' : 'Enable scroll sound effects'}
              aria-pressed={soundEnabled}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 border-2 border-ink bg-paper text-xs font-sans font-semibold text-ink whitespace-nowrap shrink-0 shadow-[2px_2px_0px_#111111] hover:bg-comic-blue-soft cursor-pointer transition-colors"
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-comic-blue" strokeWidth={2.4} />
                  <span className="hidden sm:inline">Snap Audio On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-ink-muted" strokeWidth={2.4} />
                  <span className="hidden sm:inline">Audio Muted</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main 2D Comic Strip Stage + Side Story Copy */}
        <div className="relative flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 items-center">
          {/* Left/Center 2D Newspaper Illustrated Canvas (7 cols desktop, top half mobile) */}
          <div className="md:col-span-7 relative h-[250px] sm:h-[340px] md:h-[430px] bg-white border-2 border-ink shadow-[5px_5px_0px_#111111] overflow-hidden flex flex-col items-center justify-end pb-5 sm:pb-8">
            {/* Subtle corner halftone wash */}
            <div className="pointer-events-none absolute top-0 right-0 w-28 h-28 bg-halftone-blue opacity-20" aria-hidden="true" />
            <div className="pointer-events-none absolute bottom-0 left-0 w-24 h-20 bg-halftone-ink opacity-10" aria-hidden="true" />

            {/* Panel edition corner stamp */}
            <div className="absolute top-3 left-3 z-20 font-comic text-xs sm:text-sm tracking-wider uppercase text-ink bg-paper border-[1.5px] border-ink px-2 py-0.5 tabular-nums">
              PANEL <span className="text-comic-red font-bold">{currentStage.num}</span> / 04
            </div>

            {/* Snappy comic sound-word flash on stage transition */}
            <AnimatePresence mode="wait">
              {snapBanner && (
                <motion.div
                  key={snapBanner}
                  initial={{ scale: 0.5, rotate: -10, opacity: 0 }}
                  animate={{ scale: 1.05, rotate: -4, opacity: 1 }}
                  exit={{ scale: 0.85, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 460, damping: 18 }}
                  aria-hidden="true"
                  className="absolute top-3 right-3 z-30 bg-comic-red text-white font-comic text-base sm:text-lg tracking-wider px-2.5 py-0.5 border-2 border-ink shadow-[2px_2px_0px_#111111]"
                >
                  {snapBanner}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Continuous Parallax 2D Background Scenery Strip */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 1200 220"
              fill="none"
              style={{ x: bgParallaxX }}
              className="pointer-events-none absolute bottom-8 left-0 w-[160%] h-40 sm:h-52 opacity-22"
            >
              {/* Chapter 1 horizon clouds & little arrows */}
              <path d="M70 55 Q 92 40, 114 55 Q 130 48, 140 62 L 64 62 Z" stroke="#111111" strokeWidth="2" />
              <path d="M210 180 L210 118 L244 118 L244 180" stroke="#111111" strokeWidth="2" />
              {/* Chapter 2 Campus Library & Clocktower */}
              <path d="M360 180 L360 95 L420 70 L480 95 L480 180" stroke="#111111" strokeWidth="2" />
              <circle cx="420" cy="108" r="14" stroke="#2563EB" strokeWidth="2" />
              <path d="M420 100 L420 108 L426 112" stroke="#2563EB" strokeWidth="2" />
              <path d="M510 180 L510 124 L590 124 L590 180" stroke="#111111" strokeWidth="2" />
              {/* Chapter 3 Wireframe whiteboard & sparkles */}
              <rect x="690" y="74" width="120" height="72" stroke="#2563EB" strokeWidth="2" strokeDasharray="6 4" />
              <path d="M710 96 L790 96 M710 112 L765 112 M710 128 L780 128" stroke="#111111" strokeWidth="1.8" />
              {/* Chapter 4 City Skyline */}
              <path d="M900 180 L900 84 L954 84 L954 180 M968 180 L968 54 L1030 54 L1030 180 M1044 180 L1044 96 L1120 96 L1120 180" stroke="#111111" strokeWidth="2" />
              <rect x="984" y="72" width="10" height="12" stroke="#E63946" strokeWidth="1.8" />
              <rect x="1004" y="72" width="10" height="12" stroke="#111111" strokeWidth="1.8" />
              <rect x="984" y="96" width="10" height="12" stroke="#111111" strokeWidth="1.8" />
              <rect x="1004" y="96" width="10" height="12" stroke="#2563EB" strokeWidth="1.8" />
            </motion.svg>

            {/* Snappy Speech Bubble popping in per active stage */}
            <div className="relative z-20 mb-1 sm:mb-2 px-3 max-w-[92%] text-center min-h-[54px] flex items-end justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.num}
                  initial={{ opacity: 0, scale: 0.84, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -6 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  style={{ transformOrigin: 'bottom center' }}
                >
                  <SpeechBubble
                    highlightWord={currentStage.highlight}
                    accent={currentStage.bubbleAccent}
                    tail="bottom-center"
                    compact
                  >
                    {currentStage.bubble}
                  </SpeechBubble>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Layered Protagonist SVG Rig anchored on baseline */}
            <motion.div
              style={{ scale: characterScale }}
              className="relative z-10 origin-bottom w-[210px] h-[160px] sm:w-[260px] sm:h-[220px] md:w-[280px] md:h-[245px] flex items-end justify-center"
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

          {/* Right Story Narrative Column (5 cols desktop, bottom half mobile) */}
          <div className="md:col-span-5 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.num}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3 sm:space-y-4"
              >
                <div className="flex items-center gap-2.5 text-xs sm:text-sm font-sans font-semibold text-ink-muted">
                  <span className="font-comic text-xl sm:text-2xl text-comic-red leading-none">
                    CHAPTER {currentStage.num}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentStage.shortLabel}</span>
                </div>

                <h2 className="font-comic text-3xl sm:text-4xl lg:text-[42px] text-ink leading-[1.06] text-balance">
                  {currentStage.title}
                </h2>

                <p className="font-editorial text-base sm:text-lg text-ink-muted leading-relaxed">
                  {currentStage.copy}
                </p>

                {/* Stage 3 floating hand-drawn program callouts */}
                {activeStage === 2 && (
                  <div className="pt-1 flex flex-wrap gap-2">
                    {STAGE_3_CALLOUTS.map((label, idx) => (
                      <span
                        key={label}
                        className={`font-comic text-xs sm:text-sm tracking-wide px-2.5 py-1 border-2 border-ink bg-white shadow-[2px_2px_0px_#111111] ${
                          idx % 2 === 0 ? 'text-comic-red' : 'text-comic-blue'
                        }`}
                      >
                        [{label}]
                      </span>
                    ))}
                  </div>
                )}

                {/* Stage 4 graduation CTA */}
                {activeStage === 3 ? (
                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <ComicButton variant="primary" size="md" onClick={onStartChapter}>
                      Start Your Chapter
                      <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
                    </ComicButton>
                  </div>
                ) : (
                  <div className="pt-1 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => jumpToStage((activeStage + 1) as ScrollStageIndex)}
                      className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-comic-blue hover:text-ink cursor-pointer transition-colors"
                    >
                      <span>Next chapter: {STAGES[activeStage + 1].shortLabel}</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Quiet bottom scroll hint */}
        <div className="w-full border-t border-ink-faint bg-paper px-4 py-2 flex items-center justify-between text-xs text-ink-muted max-w-6xl mx-auto">
          <span className="font-editorial italic">
            Scroll down to scrub through all four college chapters — or click any chapter tab above.
          </span>
          <span className="font-comic text-sm text-ink tabular-nums shrink-0 ml-3">
            {activeStage < 3 ? 'SCROLL TO GROW ↓' : 'READY TO SHIP ★'}
          </span>
        </div>
      </div>
    </section>
  );
}
