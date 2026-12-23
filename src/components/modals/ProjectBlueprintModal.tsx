import React, { useEffect } from 'react';
import { Bookmark, Check, Users, X } from 'lucide-react';
import type { ProjectBlueprint } from '../../types';
import { ComicButton } from '../ui/ComicButton';
import { SpeechBubble } from '../ui/SpeechBubble';

interface ProjectBlueprintModalProps {
  project: ProjectBlueprint | null;
  isBookmarked: boolean;
  isInSquad: boolean;
  onClose: () => void;
  onToggleBookmark: (id: string) => void;
  onToggleSquad: (id: string) => void;
}

export function ProjectBlueprintModal({
  project,
  isBookmarked,
  isInSquad,
  onClose,
  onToggleBookmark,
  onToggleSquad,
}: ProjectBlueprintModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const displaySquadCount = project.squadCount + (isInSquad ? 1 : 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blueprint-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-paper border-2 border-ink shadow-[6px_6px_0px_#111111] p-6 sm:p-8 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-ink pb-4">
          <div>
            <p className="text-xs font-sans font-semibold text-ink-muted">
              {project.year} · {project.domain} · {project.difficulty} · {project.duration}
            </p>
            <h2
              id="blueprint-modal-title"
              className="font-comic text-3xl sm:text-4xl text-ink mt-1 leading-tight"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project blueprint"
            className="w-10 h-10 shrink-0 inline-flex items-center justify-center border-2 border-ink bg-white text-ink shadow-[2px_2px_0px_#111111] hover:bg-comic-red-soft cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={2.4} />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <p className="font-editorial text-base sm:text-lg text-ink leading-relaxed">
            {project.tagline}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white border-2 border-ink p-4">
            <div>
              <p className="font-comic text-sm tracking-wider text-ink-muted uppercase">TECH STACK</p>
              <p className="font-sans text-sm font-semibold text-ink mt-1">
                {project.techStack.join(' · ')}
              </p>
            </div>
            <div>
              <p className="font-comic text-sm tracking-wider text-ink-muted uppercase">EXPECTED OUTCOME</p>
              <p className="font-sans text-sm font-semibold text-comic-blue mt-1">
                {project.outcome}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-comic text-xl text-ink tracking-wide mb-2.5">
              4-STEP BUILD MILESTONES
            </h3>
            <ol className="space-y-2">
              {project.milestones.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 font-sans text-sm text-ink leading-relaxed"
                >
                  <span className="font-comic text-base text-comic-red tabular-nums shrink-0 mt-0.5">
                    0{index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="pt-1">
            <SpeechBubble highlightWord="MENTOR TIP:" accent="blue" tail="none" className="w-full normal-case font-sans text-xs sm:text-sm">
              <strong className="font-comic uppercase tracking-wider text-comic-blue mr-1.5">
                MENTOR TIP:
              </strong>
              {project.mentorTip}
            </SpeechBubble>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t-2 border-ink flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans text-ink-muted tabular-nums">
            <Users className="w-4 h-4 text-ink" strokeWidth={2.2} />
            <span>{displaySquadCount} students building this blueprint</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <ComicButton
              variant="secondary"
              size="sm"
              onClick={() => onToggleBookmark(project.id)}
            >
              <Bookmark className="w-4 h-4" strokeWidth={2.3} />
              {isBookmarked ? 'Bookmarked' : 'Bookmark'}
            </ComicButton>

            <ComicButton
              variant={isInSquad ? 'ink' : 'primary'}
              size="sm"
              onClick={() => onToggleSquad(project.id)}
            >
              {isInSquad ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={2.6} />
                  Joined Build Squad
                </>
              ) : (
                'Join Build Squad'
              )}
            </ComicButton>
          </div>
        </div>
      </div>
    </div>
  );
}
