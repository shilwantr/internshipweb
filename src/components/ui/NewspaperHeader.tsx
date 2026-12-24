import React, { useState } from 'react';
import { Menu, UserCheck, X } from 'lucide-react';
import type { AppPage, CohortProfile } from '../../types';
import { ComicButton } from './ComicButton';
import { CashfreeSeatButton } from './CashfreeSeatButton';
import { soundEngine } from '../../utils/soundEngine';
import { useAuth } from '../../context/AuthContext';

interface NewspaperHeaderProps {
  activePage: AppPage;
  onNavigate: (page: AppPage, scrollToJourney?: boolean) => void;
  onOpenJoinModal: () => void;
  cohortProfile: CohortProfile | null;
  discoveredSecretsCount?: number;
  totalSecretsCount?: number;
  onOpenSecretsModal?: () => void;
}

const NAV_ITEMS: { id: AppPage; label: string; scrollToJourney?: boolean }[] = [
  { id: 'guidance', label: 'Guidance' },
  { id: 'practice', label: 'Practice' },
  { id: 'projects', label: 'Projects' },
  { id: 'internships', label: 'Internships' },
  { id: 'mentors', label: 'Mentors' },
  { id: 'studio', label: 'Comic Lab' },
];

export function NewspaperHeader({
  activePage,
  onNavigate,
  onOpenJoinModal,
  cohortProfile,
  discoveredSecretsCount = 0,
  totalSecretsCount = 5,
  onOpenSecretsModal,
}: NewspaperHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { profile, pendingGoogleUser, openAuthModal } = useAuth();

  const issueDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const handleLinkClick = (page: AppPage, scrollToJourney?: boolean) => {
    soundEngine.unlock();
    soundEngine.play('paper-tab');
    setMobileMenuOpen(false);
    onNavigate(page, scrollToJourney);
  };

  return (
    <>
      {/* Newspaper backpage top micro-strip (non-sticky so mobile sticky height stays compact) */}
      <div className="w-full bg-paper border-b border-ink">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5">
            <span className="font-editorial font-bold text-base sm:text-lg text-comic-red tabular-nums leading-none">
              01
            </span>
            <span className="font-editorial font-bold tracking-tight text-ink leading-none">
              the ug backpage
            </span>
          </div>
          <div className="flex items-center gap-2.5 font-editorial text-ink-muted text-xs sm:text-sm">
            <span className="hidden md:inline">Sunday Student Supplement</span>
            <span className="hidden md:inline" aria-hidden="true">·</span>
            <span className="tabular-nums font-medium text-ink">{issueDate}</span>
            {discoveredSecretsCount > 0 && onOpenSecretsModal && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.play('paper-tab');
                    onOpenSecretsModal();
                  }}
                  className="font-sans text-xs font-semibold text-comic-red hover:text-ink underline underline-offset-4 cursor-pointer tabular-nums whitespace-nowrap"
                >
                  Notes {discoveredSecretsCount}/{totalSecretsCount}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Sticky 3-zone navigation masthead */}
      <header className="sticky top-0 z-40 w-full bg-paper/95 backdrop-blur-xs border-b-2 border-ink">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', false);
            }}
            className="font-comic text-2xl sm:text-[28px] tracking-wide text-ink whitespace-nowrap shrink-0 leading-none hover:text-comic-red transition-colors"
          >
            THE UG BACKPAGE
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isCurrent = activePage === item.id && !item.scrollToJourney;
              return (
                <a
                  key={item.label}
                  href={`#${item.scrollToJourney ? 'journey' : item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id, item.scrollToJourney);
                  }}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`relative font-sans text-sm font-semibold whitespace-nowrap shrink-0 py-1 transition-colors ${
                    isCurrent ? 'text-comic-red' : 'text-ink hover:text-comic-blue'
                  }`}
                >
                  {item.label}
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] bg-comic-red"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Cashfree seat button + Profile/Auth CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <CashfreeSeatButton compact />

            <ComicButton
              variant={profile ? 'secondary' : 'primary'}
              size="sm"
              onClick={() => openAuthModal()}
              aria-label={
                profile
                  ? `Open profile and referral code for ${profile.name}`
                  : pendingGoogleUser
                  ? 'Finish account setup'
                  : 'Sign in or join free'
              }
            >
              {profile ? (
                <>
                  <UserCheck className="w-3.5 h-3.5" strokeWidth={2.2} />
                  <span>{profile.name.split(' ')[0]}</span>
                </>
              ) : pendingGoogleUser ? (
                'Finish Setup'
              ) : cohortProfile ? (
                `${cohortProfile.year} Member`
              ) : (
                'Sign In / Join'
              )}
            </ComicButton>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 border-2 border-ink bg-white text-ink shadow-[2px_2px_0px_#111111] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={2.2} /> : <Menu className="w-5 h-5" strokeWidth={2.2} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t-2 border-ink bg-paper px-4 py-3 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activePage === item.id && !item.scrollToJourney;
              return (
                <a
                  key={item.label}
                  href={`#${item.scrollToJourney ? 'journey' : item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id, item.scrollToJourney);
                  }}
                  className={`px-3 py-2.5 font-sans text-base font-semibold border-b border-ink-faint last:border-b-0 ${
                    isCurrent ? 'text-comic-red' : 'text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </header>
    </>
  );
}
