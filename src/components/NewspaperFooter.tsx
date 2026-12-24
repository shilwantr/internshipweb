import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import type { AppPage } from '../types';
import { ProtagonistPro } from './characters/ProtagonistStages';
import { SpeechBubble } from './ui/SpeechBubble';
import { ComicButton } from './ui/ComicButton';
import { validateEmail } from '../utils/ugLogic';
import { soundEngine } from '../utils/soundEngine';
import { MarginSecretTrigger } from './ui/MarginSecretTrigger';

interface NewspaperFooterProps {
  onNavigate: (page: AppPage, scrollToJourney?: boolean) => void;
  onQuickCohortJoin: (email: string) => void;
  joinedEmail: string | null;
  discoveredSecrets: string[];
  onDiscoverSecret: (secretId: string) => void;
}

export function NewspaperFooter({
  onNavigate,
  onQuickCohortJoin,
  joinedEmail,
  discoveredSecrets,
  onDiscoverSecret,
}: NewspaperFooterProps) {
  const [email, setEmail] = useState(joinedEmail ?? '');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(Boolean(joinedEmail));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateEmail(email);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    soundEngine.unlock();
    soundEngine.play('tick');
    onQuickCohortJoin(email.trim());
    setSubmitted(true);
  };

  return (
    <footer className="mt-16 border-t-2 border-ink bg-paper">
      {/* Final Full-Width Comic CTA Panel with Halftone Blue Corners */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-12">
        <div className="relative bg-white border-2 border-ink shadow-[6px_6px_0px_#111111] p-6 sm:p-10 overflow-hidden">
          <div className="pointer-events-none absolute top-0 left-0 w-24 h-24 bg-halftone-blue opacity-25" aria-hidden="true" />
          <div className="pointer-events-none absolute bottom-0 right-0 w-28 h-28 bg-halftone-blue opacity-25" aria-hidden="true" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 flex flex-col items-center">
              <SpeechBubble highlightWord="OFFER LETTER?" accent="red" tail="bottom-center" compact>
                READY FOR YOUR OFFER LETTER?
              </SpeechBubble>
              <ProtagonistPro className="w-44 h-44 mt-2" />
            </div>

            <div className="md:col-span-8 space-y-4">
              <p className="font-comic text-sm tracking-widest uppercase text-comic-blue">
                SUNDAY EDITION COHORT · FREE FOR UNDERGRADS
              </p>
              <h2 className="font-comic text-3xl sm:text-5xl text-ink leading-tight text-balance">
                STOP WAITING FOR FINAL YEAR TO START BUILDING
              </h2>
              <p className="font-editorial text-base sm:text-lg text-ink-muted max-w-xl">
                Get one crisp Sunday digest with curated UG internships, fresh build-squad blueprints, and open mentor slots—zero spam.
              </p>

              {submitted ? (
                <div
                  role="status"
                  className="inline-flex items-center gap-2.5 bg-comic-blue-soft border-2 border-ink px-4 py-3 text-sm font-sans font-semibold text-ink shadow-[3px_3px_0px_#111111]"
                >
                  <Check className="w-4 h-4 text-comic-blue shrink-0" strokeWidth={2.8} />
                  <span>You’re on the cohort print list ({joinedEmail || email}). Check your next Sunday issue!</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row gap-3 max-w-xl pt-1">
                  <div className="flex-1">
                    <label htmlFor="cohort-footer-email" className="sr-only">
                      College or personal email
                    </label>
                    <input
                      id="cohort-footer-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="you@college.edu"
                      className="w-full h-12 px-4 bg-paper border-2 border-ink font-sans text-sm text-ink placeholder:text-ink-muted/70 focus:bg-white"
                    />
                    {error && (
                      <p role="alert" className="mt-1.5 text-xs font-sans font-semibold text-comic-red">
                        {error}
                      </p>
                    )}
                  </div>
                  <ComicButton type="submit" variant="primary" size="md" className="h-12">
                    Join the Cohort
                    <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
                  </ComicButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Newspaper Colophon Footer */}
      <div className="border-t-2 border-ink bg-paper-alt/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-2.5">
            <span className="font-comic text-2xl tracking-wide text-ink block">
              THE UG BACKPAGE
            </span>
            <p className="font-editorial text-sm text-ink-muted leading-relaxed">
              An editorial career guide printed in crisp ink for undergraduate builders, tinkerers, and first-time interns.
            </p>
          </div>

          <div>
            <h3 className="font-comic text-lg tracking-wider text-ink mb-3">GUIDANCE</h3>
            <ul className="space-y-2 text-sm font-sans text-ink-muted">
              <li>
                <button type="button" onClick={() => onNavigate('home', true)} className="hover:text-ink cursor-pointer">
                  4-Stage Scroll Journey
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('guidance')} className="hover:text-ink cursor-pointer">
                  1st–4th Year Roadmaps
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('mentors')} className="hover:text-ink cursor-pointer">
                  1:1 Resume Reviews
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('articles')} className="hover:text-ink cursor-pointer">
                  Guides & Articles
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-comic text-lg tracking-wider text-ink mb-3">PROGRAMS</h3>
            <ul className="space-y-2 text-sm font-sans text-ink-muted">
              <li>
                <button type="button" onClick={() => onNavigate('internship-certificates')} className="hover:text-ink cursor-pointer">
                  Internship Certificates
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('internship-guidance')} className="hover:text-ink cursor-pointer">
                  1-on-1 Guidance
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('mock-interviews')} className="hover:text-ink cursor-pointer">
                  Mock Interviews
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('resume-review')} className="hover:text-ink cursor-pointer">
                  Resume Review
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('project-guidance')} className="hover:text-ink cursor-pointer">
                  Project Guidance
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('courses')} className="hover:text-ink cursor-pointer">
                  VOD Courses
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-comic text-lg tracking-wider text-ink mb-3">POLICIES & PRICING</h3>
            <ul className="space-y-2 text-sm font-sans text-ink-muted">
              <li>
                <button type="button" onClick={() => onNavigate('pricing')} className="hover:text-ink cursor-pointer">
                  Programs & Pricing (INR)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-ink cursor-pointer">
                  Contact Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('terms')} className="hover:text-ink cursor-pointer">
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('refunds')} className="hover:text-ink cursor-pointer">
                  Refunds & Cancellations
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Authentic Printed Newspaper Registration Strip (Black, Red, Blue, Paper) + Secret #5 */}
        <div className="border-t border-ink-faint">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs font-sans text-ink-muted">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <p>© 2026 The UG Backpage · addstill.in</p>
              <span className="hidden sm:inline text-ink-muted/60">·</span>
              <span className="font-medium text-ink">
                Mentors from Google, Visa & Jio · IIT Delhi, NITK & NITP
              </span>
              <button type="button" onClick={() => onNavigate('pricing')} className="hover:text-ink underline underline-offset-2 cursor-pointer">
                Pricing (INR)
              </button>
              <button type="button" onClick={() => onNavigate('contact')} className="hover:text-ink underline underline-offset-2 cursor-pointer">
                Contact Us
              </button>
              <button type="button" onClick={() => onNavigate('terms')} className="hover:text-ink underline underline-offset-2 cursor-pointer">
                Terms & Conditions
              </button>
              <button type="button" onClick={() => onNavigate('refunds')} className="hover:text-ink underline underline-offset-2 cursor-pointer">
                Refunds & Cancellations
              </button>
              <a href="/sitemap.xml" className="hover:text-ink underline underline-offset-2">
                Sitemap
              </a>
            </div>
            <MarginSecretTrigger
              secretId="footer-colophon"
              discovered={discoveredSecrets.includes('footer-colophon')}
              onDiscover={onDiscoverSecret}
              align="right"
              ariaLabel="Inspect newspaper ink registration marks for a hidden printer secret"
            >
              <span className="inline-flex items-center gap-3 hover:text-ink transition-colors">
                <span className="font-comic text-xs tracking-wider text-ink">INK REG:</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3.5 h-2.5 bg-ink border border-ink inline-block" />
                  <span className="w-3.5 h-2.5 bg-comic-red border border-ink inline-block" />
                  <span className="w-3.5 h-2.5 bg-comic-blue border border-ink inline-block" />
                  <span className="w-3.5 h-2.5 bg-paper border border-ink inline-block" />
                </span>
              </span>
            </MarginSecretTrigger>
          </div>
        </div>
      </div>
    </footer>
  );
}
