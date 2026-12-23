import React, { useMemo, useState } from 'react';
import { Bookmark, Check, ChevronDown, ChevronUp, Search } from 'lucide-react';
import type { InternshipListing, InternshipRole } from '../types';
import { filterInternships } from '../utils/ugLogic';
import { ComicCard } from '../components/ui/ComicCard';
import { ComicButton } from '../components/ui/ComicButton';
import { LibraryNapper, MascotDog } from '../components/characters/SupportingCast';
import { SpeechBubble } from '../components/ui/SpeechBubble';
import { soundEngine } from '../utils/soundEngine';

interface InternshipsPageProps {
  internships: InternshipListing[];
  savedIds: string[];
  appliedIds: string[];
  onToggleSave: (id: string) => void;
  onToggleApplied: (id: string) => void;
}

const ROLES: (InternshipRole | 'All')[] = ['All', 'Frontend', 'Full-Stack', 'AI / ML', 'Design', 'Systems'];

export function InternshipsPage({
  internships,
  savedIds,
  appliedIds,
  onToggleSave,
  onToggleApplied,
}: InternshipsPageProps) {
  const [category, setCategory] = useState<InternshipRole | 'All'>('All');
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(internships[0]?.id ?? null);

  const filtered = useMemo(
    () =>
      filterInternships(internships, {
        category,
        remoteOnly,
        savedOnly,
        query,
        savedIds,
      }),
    [internships, category, remoteOnly, savedOnly, query, savedIds]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      {/* Header with Excited Mascot Dog */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b-2 border-ink pb-8">
        <div className="lg:col-span-8 space-y-3">
          <p className="font-comic text-sm tracking-widest uppercase text-comic-red">
            SECTION 04 · CURATED UG BOARD
          </p>
          <h1 className="font-comic text-4xl sm:text-5xl text-ink leading-tight">
            PAID INTERNSHIPS WORTH APPLYING TO
          </h1>
          <p className="font-editorial text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
            Every listing lists real stipends, honest year eligibility, and a crisp prep guide so you know exactly what to brush up before clicking submit.
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col items-center">
          <div className="flex items-end gap-2 mb-1">
            <SpeechBubble highlightWord="PAID?!" accent="red" tail="bottom-center" compact>
              PAID?!
            </SpeechBubble>
            <SpeechBubble tail="bottom-center" compact>
              INTERNSHIP?
            </SpeechBubble>
          </div>
          <MascotDog className="w-52 h-40" />
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-2 border-ink shadow-[4px_4px_0px_#111111] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="internship-search" className="sr-only">
              Search internships
            </label>
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={2.2} />
            <input
              id="internship-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search company, role, Bengaluru, Remote..."
              className="w-full h-11 pl-10 pr-3.5 bg-paper border-2 border-ink text-sm font-sans text-ink"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.play('paper-tab');
                setRemoteOnly((prev) => !prev);
              }}
              aria-pressed={remoteOnly}
              className={`px-3.5 h-11 text-xs sm:text-sm font-sans font-semibold border-2 border-ink cursor-pointer transition-colors whitespace-nowrap ${
                remoteOnly
                  ? 'bg-comic-blue text-white shadow-[2px_2px_0px_#111111]'
                  : 'bg-paper text-ink hover:bg-comic-blue-soft'
              }`}
            >
              Remote Only
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.play('paper-tab');
                setSavedOnly((prev) => !prev);
              }}
              aria-pressed={savedOnly}
              className={`inline-flex items-center gap-1.5 px-3.5 h-11 text-xs sm:text-sm font-sans font-semibold border-2 border-ink cursor-pointer transition-colors whitespace-nowrap ${
                savedOnly
                  ? 'bg-ink text-white shadow-[2px_2px_0px_#E63946]'
                  : 'bg-paper text-ink hover:bg-paper-alt'
              }`}
            >
              <Bookmark className="w-4 h-4" strokeWidth={2.2} />
              Saved ({savedIds.length})
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-dashed border-ink-faint" role="group" aria-label="Filter internships by role">
          <span className="text-xs font-sans font-bold uppercase text-ink-muted mr-1">Role:</span>
          {ROLES.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => {
                soundEngine.play('paper-tab');
                setCategory(role);
              }}
              className={`px-3 py-1.5 text-xs font-sans font-semibold border-2 border-ink cursor-pointer whitespace-nowrap ${
                category === role ? 'bg-comic-red text-white' : 'bg-paper text-ink hover:bg-comic-red-soft'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs sm:text-sm font-sans text-ink-muted tabular-nums">
        Showing <strong className="text-ink">{filtered.length}</strong> open roles ·{' '}
        <strong className="text-comic-blue">{appliedIds.length}</strong> tracked as applied
      </p>

      {/* Listings */}
      {filtered.length === 0 ? (
        <ComicCard className="p-8 text-center flex flex-col items-center gap-3">
          <LibraryNapper className="w-48 h-40" />
          <h2 className="font-comic text-2xl text-ink">NO INTERNSHIPS MATCH THOSE FILTERS</h2>
          <ComicButton
            variant="secondary"
            size="sm"
            onClick={() => {
              setCategory('All');
              setRemoteOnly(false);
              setSavedOnly(false);
              setQuery('');
            }}
          >
            Show All Roles
          </ComicButton>
        </ComicCard>
      ) : (
        <div className="space-y-5">
          {filtered.map((item) => {
            const isSaved = savedIds.includes(item.id);
            const isApplied = appliedIds.includes(item.id);
            const isExpanded = expandedId === item.id;

            return (
              <ComicCard key={item.id} className="p-5 sm:p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-sans font-semibold text-ink-muted">
                      <span className="text-ink font-bold">{item.company}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.companyType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>

                    <h2 className="font-comic text-2xl sm:text-3xl text-ink leading-tight">
                      {item.role}
                    </h2>

                    <p className="text-sm font-sans text-ink-muted">
                      Eligibility: <strong className="text-ink">{item.yearEligibility}</strong> · Stipend:{' '}
                      <strong className="text-comic-blue tabular-nums">{item.stipend}</strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <span className="font-comic text-xs sm:text-sm uppercase tracking-wider px-2.5 py-1 border-2 border-comic-red text-comic-red bg-comic-red-soft whitespace-nowrap">
                      {item.deadline}
                    </span>

                    <ComicButton
                      variant={isApplied ? 'ink' : 'primary'}
                      size="sm"
                      onClick={() => onToggleApplied(item.id)}
                    >
                      {isApplied ? (
                        <>
                          <Check className="w-4 h-4" strokeWidth={2.6} />
                          Applied
                        </>
                      ) : (
                        'Mark Applied'
                      )}
                    </ComicButton>

                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      aria-label={isSaved ? `Remove ${item.role} from saved` : `Save ${item.role}`}
                      aria-pressed={isSaved}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 border-2 border-ink text-xs font-sans font-semibold cursor-pointer ${
                        isSaved ? 'bg-comic-blue text-white' : 'bg-paper text-ink hover:bg-paper-alt'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" strokeWidth={2.3} />
                      {isSaved ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </div>

                {/* Expandable Prep Guide & Resume Tip */}
                <div className="mt-4 pt-3 border-t border-dashed border-ink-faint">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('paper-tab');
                      setExpandedId(isExpanded ? null : item.id);
                    }}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-sans font-semibold text-comic-blue hover:text-ink cursor-pointer"
                  >
                    {isExpanded ? 'Hide Prep Checklist & Resume Tip' : 'Open Prep Checklist & Resume Tip'}
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" strokeWidth={2.3} />
                    ) : (
                      <ChevronDown className="w-4 h-4" strokeWidth={2.3} />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-5 bg-paper border-2 border-ink p-4">
                      <div className="md:col-span-7">
                        <h3 className="font-comic text-lg text-ink tracking-wide mb-2">
                          3-POINT INTERVIEW PREP CHECKLIST
                        </h3>
                        <ul className="space-y-1.5 text-sm font-sans text-ink-muted list-disc pl-5">
                          {item.prepChecklist.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="md:col-span-5 bg-white border-2 border-ink p-3.5">
                        <p className="font-comic text-base text-comic-red tracking-wide mb-1">
                          RESUME TIP FOR {item.company.toUpperCase()}
                        </p>
                        <p className="font-editorial text-sm text-ink leading-relaxed">
                          {item.resumeTip}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </ComicCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
