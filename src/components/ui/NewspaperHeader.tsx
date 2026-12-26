import React from 'react';
import {
  Briefcase,
  Code2,
  Compass,
  FolderGit2,
  User,
  UserCheck,
  Users,
} from 'lucide-react';

function LabBeakerIcon({
  className = 'w-[18px] h-[18px]',
  strokeWidth = 2,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Flask neck & rim */}
      <path d="M9 3h6" />
      <path d="M10 3v6.5L5.2 18.2A2 2 0 0 0 7 21h10a2 2 0 0 0 1.8-2.8L14 9.5V3" />
      {/* Liquid surface inside beaker */}
      <path d="M7.5 15.5h9" />
      {/* Rising lab bubbles */}
      <circle cx="10.5" cy="18" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="13.5" cy="17.2" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="12.2" cy="12.8" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}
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

const NAV_ITEMS: {
  id: AppPage;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  scrollToJourney?: boolean;
}[] = [
  { id: 'guidance', label: 'Guidance', mobileLabel: 'Guide', icon: Compass },
  { id: 'practice', label: 'Practice', mobileLabel: 'Practice', icon: Code2 },
  { id: 'projects', label: 'Projects', mobileLabel: 'Projects', icon: FolderGit2 },
  { id: 'internships', label: 'Internships', mobileLabel: 'Jobs', icon: Briefcase },
  { id: 'mentors', label: 'Mentors', mobileLabel: 'Mentors', icon: Users },
  { id: 'studio', label: 'Comic Lab', mobileLabel: 'Comic Lab', icon: LabBeakerIcon },
];

export function NewspaperHeader({
  activePage,
  onNavigate,
  cohortProfile,
  discoveredSecretsCount = 0,
  totalSecretsCount = 5,
  onOpenSecretsModal,
}: NewspaperHeaderProps) {
  const { profile, pendingGoogleUser, openAuthModal } = useAuth();

  const issueDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const handleLinkClick = (page: AppPage, scrollToJourney?: boolean) => {
    soundEngine.unlock();
    soundEngine.play('paper-tab');
    onNavigate(page, scrollToJourney);
  };

  return (
    <>
      {/* Newspaper backpage top micro-strip (non-sticky so mobile sticky height stays compact) */}
      <div className="w-full bg-paper border-b border-ink">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <span className="font-editorial font-bold text-base sm:text-lg text-comic-red tabular-nums leading-none">
              01
            </span>
            <span className="font-editorial font-bold tracking-tight text-ink leading-none">
              the ug backpage
            </span>
          </div>
          <div className="flex items-center gap-2 font-editorial text-ink-muted text-xs sm:text-sm">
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
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-6 overflow-hidden">
          {/* Zone 1: Single-line Brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', false);
            }}
            className="font-comic text-[21px] sm:text-[28px] tracking-wide text-ink whitespace-nowrap shrink-0 leading-none hover:text-comic-red transition-colors"
          >
            THE UG BACKPAGE
          </a>

          {/* Zone 2: Desktop single-line nav links */}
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

          {/* Zone 3: Cashfree seat button + Profile icon (mobile top-right) / full button (desktop) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <CashfreeSeatButton compact />

            {/* Desktop Profile / Sign In Button */}
            <div className="hidden md:block">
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
            </div>

            {/* Mobile Top-Right Profile Icon (replaces hamburger menu) */}
            <button
              type="button"
              onClick={() => openAuthModal()}
              aria-label={
                profile
                  ? `Open profile for ${profile.name}`
                  : pendingGoogleUser
                  ? 'Finish account setup'
                  : 'Sign in or view profile'
              }
              className={`md:hidden inline-flex items-center justify-center w-9 h-9 border-2 border-ink shadow-[2px_2px_0px_#191716] active:translate-x-[1px] active:translate-y-[1px] cursor-pointer transition-colors ${
                profile
                  ? 'bg-comic-blue-soft text-comic-blue'
                  : 'bg-comic-red text-white hover:bg-comic-red-hover'
              }`}
            >
              {profile ? (
                profile.photoURL ? (
                  <img
                    src={profile.photoURL}
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserCheck className="w-4.5 h-4.5" strokeWidth={2.4} />
                )
              ) : (
                <User className="w-4.5 h-4.5" strokeWidth={2.4} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Bottom Navigation Bar (follows Sunday broadsheet ink design) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-paper/98 backdrop-blur-xs border-t-2 border-ink shadow-[0_-3px_0px_rgba(25,23,22,0.08)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="grid grid-cols-6 h-16">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isCurrent = activePage === item.id && !item.scrollToJourney;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id, item.scrollToJourney)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-0.5 px-0.5 cursor-pointer transition-colors ${
                  isCurrent
                    ? 'text-comic-red bg-comic-red-soft/65'
                    : 'text-ink-muted hover:text-ink active:bg-paper-alt'
                }`}
              >
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-2 right-2 h-[3px] bg-comic-red"
                  />
                )}
                <Icon
                  className="w-[18px] h-[18px] shrink-0"
                  strokeWidth={isCurrent ? 2.5 : 2}
                />
                <span
                  className={`text-[10px] leading-none tracking-tight whitespace-nowrap ${
                    isCurrent ? 'font-bold text-comic-red' : 'font-semibold text-ink'
                  }`}
                >
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
