import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { AppPage } from '../types';
import {
  ChaosThinker,
  DefiantStudent,
  LibraryNapper,
  MascotDog,
  MentorWithPaper,
  VibeTent,
} from './characters/SupportingCast';
import { SpeechBubble } from './ui/SpeechBubble';
import { ComicButton } from './ui/ComicButton';
import { ComicPanelReveal, PopBubble } from './ui/MotionWrappers';
import { MarginSecretTrigger } from './ui/MarginSecretTrigger';

interface NewspaperFeatureGridProps {
  onNavigate: (page: AppPage) => void;
  onOpenJoinModal: () => void;
  discoveredSecrets: string[];
  onDiscoverSecret: (secretId: string) => void;
}

export function NewspaperFeatureGrid({
  onNavigate,
  onOpenJoinModal,
  discoveredSecrets,
  onDiscoverSecret,
}: NewspaperFeatureGridProps) {
  return (
    <section
      aria-labelledby="how-we-help-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 scroll-mt-16"
    >
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <p className="font-comic text-base tracking-widest uppercase text-comic-red mb-1">
          THE SUNDAY BACKPAGE GUIDE
        </p>
        <h2
          id="how-we-help-heading"
          className="font-comic text-4xl sm:text-5xl text-ink tracking-wide leading-tight text-balance scroll-mt-24"
        >
          HOW WE ACTUALLY HELP YOU SURVIVE UG
        </h2>
        <p className="font-editorial text-base sm:text-lg text-ink-muted mt-3">
          Six plain rules from seniors who escaped tutorial paralysis—no fluff, just open ink and honest work.
        </p>
      </div>

      {/* Open 3-column editorial comic strip grid (directly echoing the Gautami Reddy newspaper reference — zero boxy borders) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14 sm:gap-y-16">
        {/* 1. TALK TO MENTORS */}
        <ComicPanelReveal delay={0} className="flex flex-col items-center text-center group">
          <h3 className="font-comic text-2xl sm:text-[28px] tracking-wide text-ink leading-tight mb-3">
            TALK TO MENTORS
          </h3>
          <div className="relative flex flex-col items-center mb-3">
            <PopBubble delay={0.05} className="mb-1">
              <SpeechBubble highlightWord="FIX" accent="blue" tail="bottom-center" compact>
                LET’S FIX THAT RESUME.
              </SpeechBubble>
            </PopBubble>
            <div className="hover-ink-wiggle">
              <MentorWithPaper className="w-52 h-40" />
            </div>
          </div>
          <p className="font-sans text-sm text-ink-muted leading-relaxed max-w-[28ch] mb-4">
            Book 1:1 teardowns with engineers and designers who turn vague student resumes into sharp interview callbacks.
          </p>
          <ComicButton variant="ghost" ghostAccent="blue" onClick={() => onNavigate('mentors')}>
            Book a 1:1
            <ArrowRight className="w-4 h-4" strokeWidth={2.3} />
          </ComicButton>
        </ComicPanelReveal>

        {/* 2. BUILD REAL PROJECTS */}
        <ComicPanelReveal delay={0.07} className="flex flex-col items-center text-center group">
          <h3 className="font-comic text-2xl sm:text-[28px] tracking-wide text-ink leading-tight mb-3">
            BUILD REAL PROJECTS
          </h3>
          <div className="relative flex flex-col items-center mb-3">
            <PopBubble delay={0.1} className="mb-1">
              <SpeechBubble highlightWord="SCRIBBLE" accent="red" tail="bottom-left" compact>
                HMMM... THIS SCRIBBLE REFLECTS MY SEMESTER.
              </SpeechBubble>
            </PopBubble>
            <div className="hover-ink-wiggle">
              <ChaosThinker className="w-52 h-40" />
            </div>
          </div>
          <p className="font-sans text-sm text-ink-muted leading-relaxed max-w-[28ch] mb-4">
            Untangle spaghetti ideas into portfolio-worthy blueprints with scoped milestones, architecture tips, and real benchmarks.
          </p>
          <ComicButton variant="ghost" ghostAccent="blue" onClick={() => onNavigate('projects')}>
            Explore Projects
            <ArrowRight className="w-4 h-4" strokeWidth={2.3} />
          </ComicButton>
        </ComicPanelReveal>

        {/* 3. HUNT INTERNSHIPS */}
        <ComicPanelReveal delay={0.14} className="flex flex-col items-center text-center group">
          <h3 className="font-comic text-2xl sm:text-[28px] tracking-wide text-ink leading-tight mb-3">
            HUNT INTERNSHIPS
          </h3>
          <div className="relative flex flex-col items-center mb-3">
            <div className="flex items-end gap-2 mb-1">
              <PopBubble delay={0.14}>
                <SpeechBubble highlightWord="PAID?!" accent="red" tail="bottom-center" compact>
                  PAID?!
                </SpeechBubble>
              </PopBubble>
              <PopBubble delay={0.2}>
                <SpeechBubble tail="bottom-center" compact>
                  INTERNSHIP?
                </SpeechBubble>
              </PopBubble>
            </div>
            <div className="hover-ink-wiggle">
              <MascotDog className="w-52 h-40" />
            </div>
          </div>
          <p className="font-sans text-sm text-ink-muted leading-relaxed max-w-[28ch] mb-4">
            Curated UG-friendly roles with transparent stipends, crisp red deadline stamps, and role-specific prep checklists.
          </p>
          <div className="flex items-center gap-3">
            <ComicButton variant="ghost" ghostAccent="red" onClick={() => onNavigate('internships')}>
              See Open Roles
              <ArrowRight className="w-4 h-4" strokeWidth={2.3} />
            </ComicButton>
            <MarginSecretTrigger
              secretId="guide-dog-bowl"
              discovered={discoveredSecrets.includes('guide-dog-bowl')}
              onDiscover={onDiscoverSecret}
              ariaLabel="Inspect hidden cold-email note near Ink Dog"
            >
              <span className="font-editorial italic text-xs text-ink-muted/80 hover:text-comic-red underline decoration-dotted underline-offset-4">
                psst…
              </span>
            </MarginSecretTrigger>
          </div>
        </ComicPanelReveal>

        {/* 4. STOP GRINDING BLINDLY */}
        <ComicPanelReveal delay={0.05} className="flex flex-col items-center text-center group">
          <h3 className="font-comic text-2xl sm:text-[28px] tracking-wide text-ink leading-tight mb-3">
            STOP GRINDING BLINDLY
          </h3>
          <div className="relative flex flex-col items-center mb-3">
            <PopBubble delay={0.08} className="mb-1">
              <SpeechBubble highlightWord="BLINDLY" accent="red" tail="bottom-center" compact>
                STOP GRINDING BLINDLY.
              </SpeechBubble>
            </PopBubble>
            <div className="hover-ink-wiggle">
              <LibraryNapper className="w-52 h-40" />
            </div>
          </div>
          <p className="font-sans text-sm text-ink-muted leading-relaxed max-w-[28ch] mb-4">
            Follow calm semester-by-semester checklists tailored for 1st through 4th year so you stop burning out on random tabs.
          </p>
          <ComicButton variant="ghost" ghostAccent="blue" onClick={() => onNavigate('guidance')}>
            Open Roadmaps
            <ArrowRight className="w-4 h-4" strokeWidth={2.3} />
          </ComicButton>
        </ComicPanelReveal>

        {/* 5. DON'T QUIT EARLY */}
        <ComicPanelReveal delay={0.12} className="flex flex-col items-center text-center group">
          <h3 className="font-comic text-2xl sm:text-[28px] tracking-wide text-ink leading-tight mb-3">
            DON’T QUIT EARLY
          </h3>
          <div className="relative flex flex-col items-center mb-3">
            <PopBubble delay={0.14} className="mb-1">
              <SpeechBubble highlightWord="WON’T!" accent="red" tail="bottom-right" compact>
                NO, I WON’T!
              </SpeechBubble>
            </PopBubble>
            <div className="hover-ink-wiggle">
              <DefiantStudent className="w-52 h-40" />
            </div>
          </div>
          <p className="font-sans text-sm text-ink-muted leading-relaxed max-w-[28ch] mb-4">
            Beat impostor syndrome with weekly Sunday accountability check-ins and honest progress logs alongside fellow undergrads.
          </p>
          <ComicButton variant="ghost" ghostAccent="red" onClick={() => onNavigate('guidance')}>
            Track My Year
            <ArrowRight className="w-4 h-4" strokeWidth={2.3} />
          </ComicButton>
        </ComicPanelReveal>

        {/* 6. CREATE A STUDY VIBE */}
        <ComicPanelReveal delay={0.18} className="flex flex-col items-center text-center group">
          <h3 className="font-comic text-2xl sm:text-[28px] tracking-wide text-ink leading-tight mb-3">
            CREATE A STUDY ‘VIBE’
          </h3>
          <div className="relative flex flex-col items-center mb-3">
            <PopBubble delay={0.2} className="mb-1">
              <SpeechBubble highlightWord="BUILD SESSION" accent="blue" tail="bottom-center" compact>
                LATE NIGHT BUILD SESSION.
              </SpeechBubble>
            </PopBubble>
            <div className="hover-ink-wiggle">
              <VibeTent className="w-52 h-40" />
            </div>
          </div>
          <p className="font-sans text-sm text-ink-muted leading-relaxed max-w-[28ch] mb-4">
            Join cozy 4-person build squads that ship real prototypes on weekends instead of doomscrolling solo in the hostel.
          </p>
          <div className="flex items-center gap-3">
            <ComicButton variant="ghost" ghostAccent="blue" onClick={onOpenJoinModal}>
              Join a Build Squad
              <ArrowRight className="w-4 h-4" strokeWidth={2.3} />
            </ComicButton>
            <MarginSecretTrigger
              secretId="guide-tent-lamp"
              discovered={discoveredSecrets.includes('guide-tent-lamp')}
              onDiscover={onDiscoverSecret}
              align="right"
              ariaLabel="Inspect hidden hostel lamp margin note"
            >
              <span className="font-editorial italic text-xs text-ink-muted/80 hover:text-comic-blue underline decoration-dotted underline-offset-4">
                margin note
              </span>
            </MarginSecretTrigger>
          </div>
        </ComicPanelReveal>
      </div>
    </section>
  );
}
