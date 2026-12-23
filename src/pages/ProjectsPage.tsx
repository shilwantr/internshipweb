import React, { useMemo, useState } from 'react';
import { Bookmark, Search, Users } from 'lucide-react';
import type { AcademicYear, ProjectBlueprint, ProjectDomain } from '../types';
import { filterProjects } from '../utils/ugLogic';
import { ComicCard } from '../components/ui/ComicCard';
import { ComicButton } from '../components/ui/ComicButton';
import { ChaosThinker, LibraryNapper } from '../components/characters/SupportingCast';
import { SpeechBubble } from '../components/ui/SpeechBubble';
import { soundEngine } from '../utils/soundEngine';

interface ProjectsPageProps {
  projects: ProjectBlueprint[];
  bookmarkedIds: string[];
  squadIds: string[];
  onToggleBookmark: (id: string) => void;
  onOpenBlueprint: (project: ProjectBlueprint) => void;
}

const YEARS: (AcademicYear | 'All')[] = ['All', '1st Year', '2nd Year', '3rd Year', '4th Year'];
const DOMAINS: (ProjectDomain | 'All')[] = ['All', 'Web', 'AI', 'Core', 'Design'];

export function ProjectsPage({
  projects,
  bookmarkedIds,
  squadIds,
  onToggleBookmark,
  onOpenBlueprint,
}: ProjectsPageProps) {
  const [year, setYear] = useState<AcademicYear | 'All'>('All');
  const [domain, setDomain] = useState<ProjectDomain | 'All'>('All');
  const [query, setQuery] = useState('');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);

  const filtered = useMemo(
    () =>
      filterProjects(projects, {
        year,
        domain,
        query,
        bookmarkedOnly,
        bookmarkedIds,
      }),
    [projects, year, domain, query, bookmarkedOnly, bookmarkedIds]
  );

  const resetFilters = () => {
    setYear('All');
    setDomain('All');
    setQuery('');
    setBookmarkedOnly(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      {/* Page Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b-2 border-ink pb-8">
        <div className="lg:col-span-8 space-y-3">
          <p className="font-comic text-sm tracking-widest uppercase text-comic-blue">
            SECTION 03 · PORTFOLIO BLUEPRINTS
          </p>
          <h1 className="font-comic text-4xl sm:text-5xl text-ink leading-tight">
            REAL PROJECTS, ZERO TO-DO CLONES
          </h1>
          <p className="font-editorial text-base sm:text-lg text-ink-muted max-w-2xl leading-relaxed">
            Pick a scoped blueprint matched to your year and domain. Every project comes with 4 concrete milestones, a senior mentor tip, and a weekend build squad.
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-col items-center">
          <SpeechBubble highlightWord="UNTANGLE" accent="blue" tail="bottom-left" compact>
            LET’S UNTANGLE YOUR PORTFOLIO.
          </SpeechBubble>
          <ChaosThinker className="w-48 h-40 mt-1" />
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-white border-2 border-ink shadow-[4px_4px_0px_#111111] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="project-search" className="sr-only">
              Search project blueprints
            </label>
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={2.2} />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, React, Rust, AI..."
              className="w-full h-11 pl-10 pr-3.5 bg-paper border-2 border-ink text-sm font-sans text-ink"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.play('paper-tab');
                setBookmarkedOnly((prev) => !prev);
              }}
              aria-pressed={bookmarkedOnly}
              className={`inline-flex items-center gap-1.5 px-3.5 h-11 text-xs sm:text-sm font-sans font-semibold border-2 border-ink cursor-pointer transition-colors ${
                bookmarkedOnly
                  ? 'bg-comic-blue text-white shadow-[2px_2px_0px_#111111]'
                  : 'bg-paper text-ink hover:bg-comic-blue-soft'
              }`}
            >
              <Bookmark className="w-4 h-4" strokeWidth={2.2} />
              Bookmarked ({bookmarkedIds.length})
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-dashed border-ink-faint">
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter projects by year">
            <span className="text-xs font-sans font-bold uppercase text-ink-muted mr-1">Year:</span>
            {YEARS.map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => {
                  soundEngine.play('paper-tab');
                  setYear(y);
                }}
                className={`px-3 py-1.5 text-xs font-sans font-semibold border-2 border-ink cursor-pointer whitespace-nowrap ${
                  year === y ? 'bg-ink text-white' : 'bg-paper text-ink hover:bg-paper-alt'
                }`}
              >
                {y}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter projects by domain">
            <span className="text-xs font-sans font-bold uppercase text-ink-muted mr-1">Domain:</span>
            {DOMAINS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => {
                  soundEngine.play('paper-tab');
                  setDomain(d);
                }}
                className={`px-3 py-1.5 text-xs font-sans font-semibold border-2 border-ink cursor-pointer whitespace-nowrap ${
                  domain === d ? 'bg-comic-red text-white' : 'bg-paper text-ink hover:bg-comic-red-soft'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs sm:text-sm font-sans text-ink-muted tabular-nums">
        Showing <strong className="text-ink">{filtered.length}</strong> of {projects.length} project blueprints
      </p>

      {/* Project Grid or Empty State */}
      {filtered.length === 0 ? (
        <ComicCard className="p-8 text-center flex flex-col items-center gap-3">
          <LibraryNapper className="w-48 h-40" />
          <h2 className="font-comic text-2xl text-ink">NO BLUEPRINTS MATCH THOSE FILTERS</h2>
          <p className="font-sans text-sm text-ink-muted max-w-md">
            Try clearing your search or switching back to all years and domains.
          </p>
          <ComicButton variant="secondary" size="sm" onClick={resetFilters}>
            Reset All Filters
          </ComicButton>
        </ComicCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => {
            const isBookmarked = bookmarkedIds.includes(project.id);
            const isInSquad = squadIds.includes(project.id);
            const stampStyle =
              project.difficulty === 'Capstone'
                ? 'border-comic-red text-comic-red bg-comic-red-soft'
                : 'border-comic-blue text-comic-blue bg-comic-blue-soft';

            return (
              <ComicCard key={project.id} interactive className="p-5 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs font-sans font-semibold text-ink-muted">
                      {project.year} · {project.domain} · {project.duration}
                    </span>
                    <span className={`font-comic text-xs uppercase px-2 py-0.5 border-[1.5px] whitespace-nowrap shrink-0 ${stampStyle}`}>
                      {project.difficulty}
                    </span>
                  </div>

                  <h2 className="font-comic text-2xl text-ink leading-snug mb-2">
                    {project.title}
                  </h2>
                  <p className="font-sans text-sm text-ink-muted leading-relaxed mb-3">
                    {project.tagline}
                  </p>
                  <p className="text-xs font-sans font-medium text-ink">
                    Stack: {project.techStack.join(' · ')}
                  </p>
                </div>

                <div className="pt-3 border-t border-ink-faint space-y-3">
                  <div className="flex items-center justify-between text-xs text-ink-muted tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-ink" strokeWidth={2.2} />
                      {project.squadCount + (isInSquad ? 1 : 0)} in squad
                    </span>
                    {isInSquad && (
                      <span className="font-semibold text-comic-red">You joined</span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <ComicButton
                      variant="primary"
                      size="sm"
                      onClick={() => onOpenBlueprint(project)}
                    >
                      View Blueprint
                    </ComicButton>

                    <button
                      type="button"
                      onClick={() => onToggleBookmark(project.id)}
                      aria-label={
                        isBookmarked
                          ? `Remove bookmark for ${project.title}`
                          : `Bookmark ${project.title}`
                      }
                      aria-pressed={isBookmarked}
                      className={`inline-flex items-center gap-1 px-3 py-2 border-2 border-ink text-xs font-semibold cursor-pointer transition-colors ${
                        isBookmarked
                          ? 'bg-comic-blue text-white'
                          : 'bg-paper text-ink hover:bg-paper-alt'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" strokeWidth={2.3} />
                      {isBookmarked ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </div>
              </ComicCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
