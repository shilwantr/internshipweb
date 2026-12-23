import React, { useState } from 'react';
import { ArrowRight, Bookmark, Calendar, Check, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import type {
  AcademicYear,
  AppPage,
  InternshipListing,
  ProjectBlueprint,
  YearRoadmap,
} from '../types';
import { SEMESTER_TIMELINE_META } from '../data/broadsheetData';
import { ComicCard } from './ui/ComicCard';
import { ComicButton } from './ui/ComicButton';
import { soundEngine } from '../utils/soundEngine';

type PreviewTab = 'projects' | 'internships' | 'roadmaps';

interface OpportunityTabsProps {
  projects: ProjectBlueprint[];
  internships: InternshipListing[];
  roadmaps: YearRoadmap[];
  bookmarkedProjects: string[];
  savedInternships: string[];
  completedRoadmapTasks: string[];
  onToggleBookmarkProject: (id: string) => void;
  onToggleSaveInternship: (id: string) => void;
  onToggleRoadmapTask: (id: string) => void;
  onOpenProjectBlueprint: (project: ProjectBlueprint) => void;
  onNavigate: (page: AppPage) => void;
}

export function OpportunityTabs({
  projects,
  internships,
  roadmaps,
  bookmarkedProjects,
  savedInternships,
  completedRoadmapTasks,
  onToggleBookmarkProject,
  onToggleSaveInternship,
  onToggleRoadmapTask,
  onOpenProjectBlueprint,
  onNavigate,
}: OpportunityTabsProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('projects');
  const [expandedPrepId, setExpandedPrepId] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<AcademicYear>('1st Year');

  const switchTab = (tab: PreviewTab) => {
    soundEngine.unlock();
    soundEngine.play('paper-tab');
    setActiveTab(tab);
  };

  const activeRoadmap = roadmaps.find((r) => r.year === selectedYear) ?? roadmaps[0];

  return (
    <section
      aria-labelledby="opportunity-tabs-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="font-comic text-sm tracking-widest uppercase text-comic-blue">
            PICK YOUR NEXT MOVE
          </p>
          <h2
            id="opportunity-tabs-heading"
            className="font-comic text-3xl sm:text-4xl text-ink mt-1 leading-tight"
          >
            PROJECTS, INTERNSHIPS & ROADMAPS
          </h2>
        </div>

        {/* Crisp Black-Ink Tab Bar */}
        <div
          role="tablist"
          aria-label="Preview opportunity categories"
          className="inline-flex border-2 border-ink bg-white shadow-[3px_3px_0px_#111111] self-start"
        >
          {(
            [
              { id: 'projects', label: 'Projects' },
              { id: 'internships', label: 'Internships' },
              { id: 'roadmaps', label: 'Roadmaps' },
            ] as const
          ).map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => switchTab(tab.id)}
                className={`px-4 sm:px-5 py-2.5 text-sm font-sans font-semibold whitespace-nowrap shrink-0 cursor-pointer border-r-2 border-ink last:border-r-0 transition-colors ${
                  isActive
                    ? 'bg-ink text-white'
                    : 'bg-white text-ink hover:bg-comic-blue-soft'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: PROJECTS */}
      {activeTab === 'projects' && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project) => {
              const isBookmarked = bookmarkedProjects.includes(project.id);
              const stampColor =
                project.difficulty === 'Capstone'
                  ? 'text-comic-red border-comic-red bg-comic-red-soft'
                  : 'text-comic-blue border-comic-blue bg-comic-blue-soft';

              return (
                <ComicCard
                  key={project.id}
                  interactive
                  className="p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-sans font-semibold text-ink-muted">
                        {project.year} · {project.domain} · {project.duration}
                      </span>
                      <span
                        className={`font-comic text-xs uppercase tracking-wider px-2 py-0.5 border-[1.5px] whitespace-nowrap shrink-0 ${stampColor}`}
                      >
                        {project.difficulty}
                      </span>
                    </div>

                    <h3 className="font-comic text-2xl text-ink leading-snug mb-2">
                      {project.title}
                    </h3>
                    <p className="font-sans text-sm text-ink-muted leading-relaxed mb-3">
                      {project.tagline}
                    </p>
                    <p className="text-xs font-sans text-ink font-medium">
                      Stack: {project.techStack.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-ink-faint flex items-center justify-between gap-2">
                    <ComicButton
                      variant="secondary"
                      size="sm"
                      onClick={() => onOpenProjectBlueprint(project)}
                    >
                      View Blueprint
                    </ComicButton>
                    <button
                      type="button"
                      onClick={() => onToggleBookmarkProject(project.id)}
                      aria-label={
                        isBookmarked
                          ? `Remove bookmark for ${project.title}`
                          : `Bookmark ${project.title}`
                      }
                      aria-pressed={isBookmarked}
                      className={`inline-flex items-center gap-1 px-2.5 py-2 border-2 border-ink text-xs font-semibold cursor-pointer transition-colors ${
                        isBookmarked
                          ? 'bg-comic-blue text-white'
                          : 'bg-paper text-ink hover:bg-paper-alt'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" strokeWidth={2.3} />
                      {isBookmarked ? 'Saved' : 'Save'}
                    </button>
                  </div>
                </ComicCard>
              );
            })}
          </div>

          <div className="mt-7 flex justify-end">
            <ComicButton variant="ghost" ghostAccent="blue" onClick={() => onNavigate('projects')}>
              Explore all {projects.length} project blueprints
              <ArrowRight className="w-4 h-4" strokeWidth={2.3} />
            </ComicButton>
          </div>
        </div>
      )}

      {/* TAB 2: INTERNSHIPS */}
      {activeTab === 'internships' && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {internships.slice(0, 3).map((item) => {
              const isSaved = savedInternships.includes(item.id);
              const isExpanded = expandedPrepId === item.id;

              return (
                <ComicCard
                  key={item.id}
                  shadowAccent="ink"
                  className="p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs font-sans font-semibold text-ink-muted">
                        {item.company} · {item.location}
                      </span>
                      <span className="font-comic text-xs uppercase tracking-wider px-2 py-0.5 border-[1.5px] border-comic-red text-comic-red bg-comic-red-soft whitespace-nowrap shrink-0">
                        {item.deadline}
                      </span>
                    </div>

                    <h3 className="font-comic text-2xl text-ink leading-snug mb-1.5">
                      {item.role}
                    </h3>
                    <p className="text-xs font-sans text-ink-muted mb-3">
                      {item.companyType} · {item.yearEligibility}
                    </p>
                    <p className="font-sans text-sm font-bold text-ink tabular-nums">
                      Stipend: <span className="text-comic-blue">{item.stipend}</span>
                    </p>

                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-dashed border-ink-faint space-y-2 text-xs font-sans text-ink-muted">
                        <p className="font-semibold text-ink">Prep Guide:</p>
                        <ul className="list-disc pl-4 space-y-1">
                          {item.prepChecklist.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ul>
                        <p className="pt-1 text-ink">
                          <span className="font-bold text-comic-red">Resume Tip:</span> {item.resumeTip}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-ink-faint flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.play('paper-tab');
                        setExpandedPrepId(isExpanded ? null : item.id);
                      }}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 text-xs font-sans font-semibold text-comic-blue hover:text-ink cursor-pointer"
                    >
                      {isExpanded ? 'Hide Prep Guide' : 'Prep Guide'}
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" strokeWidth={2.4} />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" strokeWidth={2.4} />
                      )}
                    </button>

                    <ComicButton
                      variant={isSaved ? 'ink' : 'secondary'}
                      size="sm"
                      onClick={() => onToggleSaveInternship(item.id)}
                    >
                      {isSaved ? 'Saved Role' : 'Save Role'}
                    </ComicButton>
                  </div>
                </ComicCard>
              );
            })}
          </div>

          <div className="mt-7 flex justify-end">
            <ComicButton variant="ghost" ghostAccent="red" onClick={() => onNavigate('internships')}>
              See all {internships.length} open UG internships
              <ArrowRight className="w-4 h-4" strokeWidth={2.3} />
            </ComicButton>
          </div>
        </div>
      )}

      {/* TAB 3: INTERACTIVE SEMESTER PREP ROADMAPS */}
      {activeTab === 'roadmaps' && (
        <ComicCard className="p-5 sm:p-8">
          {(() => {
            const timeline = SEMESTER_TIMELINE_META[activeRoadmap.year];
            return (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b-2 border-ink">
                  <div>
                    <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-comic-red mb-1">
                      {timeline.semesterRange} · {timeline.focusLabel}
                    </p>
                    <h3 className="font-comic text-2xl sm:text-3xl text-ink">
                      {activeRoadmap.year}: {activeRoadmap.headline}
                    </h3>
                    <p className="font-editorial text-sm sm:text-base text-ink-muted mt-1">
                      {activeRoadmap.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select college year">
                    {roadmaps.map((rm) => {
                      const active = rm.year === selectedYear;
                      const sem = SEMESTER_TIMELINE_META[rm.year].semesterRange;
                      return (
                        <button
                          key={rm.year}
                          type="button"
                          onClick={() => {
                            soundEngine.play('paper-tab');
                            setSelectedYear(rm.year);
                          }}
                          className={`px-3 py-1.5 text-xs font-sans font-semibold border-2 border-ink cursor-pointer transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-comic-red text-white shadow-[2px_2px_0px_#191716]'
                              : 'bg-paper text-ink hover:bg-comic-blue-soft'
                          }`}
                        >
                          {sem} ({rm.year})
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Authentic Semester Prep Cadence & Trap Callout */}
                <div
                  data-testid="semester-timeline-banner"
                  className="mt-5 bg-paper-alt/80 border border-ink-faint p-4 grid grid-cols-1 md:grid-cols-12 gap-4 text-xs sm:text-sm font-sans"
                >
                  <div className="md:col-span-4 space-y-1">
                    <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] text-comic-blue">
                      <Calendar className="w-3.5 h-3.5" strokeWidth={2.2} />
                      Realistic Calendar Window
                    </span>
                    <p className="font-semibold text-ink">{timeline.calendarWindow}</p>
                  </div>
                  <div className="md:col-span-3 space-y-1">
                    <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-[11px] text-ink-muted">
                      <Clock className="w-3.5 h-3.5" strokeWidth={2.2} />
                      Sustainable Pace
                    </span>
                    <p className="font-semibold text-ink tabular-nums">{timeline.weeklyHours}</p>
                  </div>
                  <div className="md:col-span-5 space-y-1 md:border-l md:border-ink-faint md:pl-4">
                    <span className="block font-bold uppercase tracking-wider text-[11px] text-comic-red">
                      Common Trap to Skip
                    </span>
                    <p className="font-editorial text-ink-muted leading-snug">{timeline.trapToSkip}</p>
                  </div>
                </div>
              </>
            );
          })()}

          <ul className="divide-y divide-dashed divide-ink-faint mt-3">
            {activeRoadmap.tasks.map((task) => {
              const checked = completedRoadmapTasks.includes(task.id);
              return (
                <li key={task.id} className="py-3.5">
                  <label className="flex items-start gap-3.5 cursor-pointer group">
                    <span className="relative mt-0.5 flex items-center justify-center shrink-0">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleRoadmapTask(task.id)}
                        className="peer sr-only"
                      />
                      <span className="w-5 h-5 border-2 border-ink bg-paper peer-checked:bg-comic-red peer-checked:border-ink peer-focus-visible:ring-2 peer-focus-visible:ring-comic-blue flex items-center justify-center transition-colors shadow-[1.5px_1.5px_0px_#111111]">
                        {checked && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                      </span>
                    </span>
                    <span className="flex-1">
                      <span
                        className={`block font-sans text-sm sm:text-base font-semibold transition-colors ${
                          checked
                            ? 'line-through decoration-comic-red decoration-2 text-ink-muted'
                            : 'text-ink group-hover:text-comic-blue'
                        }`}
                      >
                        {task.title}
                      </span>
                      <span className="block text-xs sm:text-sm text-ink-muted mt-0.5">
                        {task.detail} · {task.category}
                      </span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 pt-4 border-t border-ink-faint flex items-center justify-between flex-wrap gap-3">
            <span className="text-xs font-sans text-ink-muted tabular-nums">
              {activeRoadmap.tasks.filter((t) => completedRoadmapTasks.includes(t.id)).length} of{' '}
              {activeRoadmap.tasks.length} milestones checked in {activeRoadmap.year}
            </span>
            <ComicButton variant="ghost" ghostAccent="blue" onClick={() => onNavigate('guidance')}>
              Open full 4-year tracker
              <ArrowRight className="w-4 h-4" strokeWidth={2.3} />
            </ComicButton>
          </div>
        </ComicCard>
      )}
    </section>
  );
}
