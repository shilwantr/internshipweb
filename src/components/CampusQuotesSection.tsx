import React from 'react';
import { CAMPUS_QUOTES } from '../data/seedData';
import { SpeechBubble } from './ui/SpeechBubble';
import { InkHeadAvatar } from './characters/SupportingCast';
import { ComicPanelReveal } from './ui/MotionWrappers';

export function CampusQuotesSection() {
  return (
    <section
      aria-labelledby="overheard-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-ink pb-4 mb-10">
        <div>
          <p className="font-comic text-sm tracking-widest uppercase text-comic-red">
            STUDENT PROOF · VERIFIED BATCH NOTES
          </p>
          <h2
            id="overheard-heading"
            className="font-comic text-3xl sm:text-4xl text-ink mt-1"
          >
            OVERHEARD ON CAMPUS
          </h2>
        </div>
        <p className="font-editorial text-sm sm:text-base text-ink-muted max-w-sm">
          Real quotes from 2nd–4th year students who traded passive playlists for shipped projects.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
        {CAMPUS_QUOTES.map((item, idx) => (
          <ComicPanelReveal
            key={item.id}
            delay={idx * 0.06}
            className="flex flex-col justify-between gap-4"
          >
            <SpeechBubble
              highlightWord={item.highlight}
              accent={item.accent}
              tail="bottom-left"
              className="w-full py-3.5 px-4 text-sm sm:text-[15px]"
            >
              {item.quote}
            </SpeechBubble>

            <div className="flex items-center gap-3.5 pl-2">
              <InkHeadAvatar variant={item.avatarVariant} className="w-13 h-13 shrink-0" />
              <div className="min-w-0">
                <p className="font-sans text-sm font-bold text-ink">{item.author}</p>
                <p className="font-sans text-xs text-ink-muted">{item.detail}</p>
                <p className="font-editorial text-xs font-semibold text-comic-blue mt-0.5">
                  Outcome: {item.outcome}
                </p>
              </div>
            </div>
          </ComicPanelReveal>
        ))}
      </div>
    </section>
  );
}
