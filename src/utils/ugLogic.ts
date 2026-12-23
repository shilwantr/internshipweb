import type {
  AcademicYear,
  InternshipListing,
  InternshipRole,
  MentorTopic,
  ProjectBlueprint,
  ProjectDomain,
  YearRoadmap,
} from '../types';

export type ScrollStageIndex = 0 | 1 | 2 | 3;

/**
 * Maps normalized scroll progress [0, 1] to one of the 4 protagonist stages
 * with clean contiguous thresholds and no dead zones.
 */
export function getScrollStage(progress: number): ScrollStageIndex {
  const clamped = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  if (clamped < 0.25) return 0;
  if (clamped < 0.5) return 1;
  if (clamped < 0.75) return 2;
  return 3;
}

/**
 * Computes the scroll fraction target to jump straight into the visual heart of a stage.
 */
export function getStageJumpFraction(stage: ScrollStageIndex): number {
  const targets: Record<ScrollStageIndex, number> = {
    0: 0.04,
    1: 0.34,
    2: 0.61,
    3: 0.9,
  };
  return targets[stage];
}

export interface ProjectFilterOptions {
  year: AcademicYear | 'All';
  domain: ProjectDomain | 'All';
  query: string;
  bookmarkedOnly: boolean;
  bookmarkedIds: string[];
}

export function filterProjects(
  projects: ProjectBlueprint[],
  options: ProjectFilterOptions
): ProjectBlueprint[] {
  const normalizedQuery = options.query.trim().toLowerCase();
  const bookmarkSet = new Set(options.bookmarkedIds);

  return projects.filter((project) => {
    if (options.year !== 'All' && project.year !== options.year) return false;
    if (options.domain !== 'All' && project.domain !== options.domain) return false;
    if (options.bookmarkedOnly && !bookmarkSet.has(project.id)) return false;

    if (normalizedQuery) {
      const haystack = [
        project.title,
        project.tagline,
        project.domain,
        project.difficulty,
        ...project.techStack,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }

    return true;
  });
}

export interface InternshipFilterOptions {
  category: InternshipRole | 'All';
  remoteOnly: boolean;
  savedOnly: boolean;
  query: string;
  savedIds: string[];
}

export function filterInternships(
  internships: InternshipListing[],
  options: InternshipFilterOptions
): InternshipListing[] {
  const normalizedQuery = options.query.trim().toLowerCase();
  const savedSet = new Set(options.savedIds);

  return internships.filter((item) => {
    if (options.category !== 'All' && item.category !== options.category) return false;
    if (options.remoteOnly && !item.remote) return false;
    if (options.savedOnly && !savedSet.has(item.id)) return false;

    if (normalizedQuery) {
      const haystack = [
        item.role,
        item.company,
        item.companyType,
        item.location,
        item.category,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) return false;
    }

    return true;
  });
}

export interface RoadmapProgressStats {
  total: number;
  completed: number;
  percent: number;
  byYear: Record<AcademicYear, { completed: number; total: number }>;
}

export function calculateRoadmapProgress(
  roadmaps: YearRoadmap[],
  completedTaskIds: string[]
): RoadmapProgressStats {
  const doneSet = new Set(completedTaskIds);
  let total = 0;
  let completed = 0;

  const byYear = {} as Record<AcademicYear, { completed: number; total: number }>;

  for (const yearBlock of roadmaps) {
    let yearCompleted = 0;
    for (const task of yearBlock.tasks) {
      total += 1;
      if (doneSet.has(task.id)) {
        completed += 1;
        yearCompleted += 1;
      }
    }
    byYear[yearBlock.year] = {
      completed: yearCompleted,
      total: yearBlock.tasks.length,
    };
  }

  return {
    total,
    completed,
    percent: total === 0 ? 0 : Math.round((completed / total) * 100),
    byYear,
  };
}

export interface BookingValidationInput {
  mentorId: string;
  topic: MentorTopic | '';
  slot: string;
  studentName: string;
  studentEmail: string;
  question: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return 'Please enter your college or personal email.';
  if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address (e.g., ananya@college.edu).';
  return null;
}

export function validateBookingForm(input: BookingValidationInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.mentorId.trim()) {
    errors.mentorId = 'Choose a mentor first.';
  }
  if (!input.topic) {
    errors.topic = 'Select a mentorship topic.';
  }
  if (!input.slot.trim()) {
    errors.slot = 'Pick an available time slot.';
  }
  if (input.studentName.trim().length < 2) {
    errors.studentName = 'Enter your name (at least 2 characters).';
  }
  const emailError = validateEmail(input.studentEmail);
  if (emailError) {
    errors.studentEmail = emailError;
  }
  if (input.question.trim().length < 12) {
    errors.question = 'Share a brief note about your question (at least 12 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
