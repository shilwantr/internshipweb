import type { CampusPoll } from '../data/broadsheetData';
import type { ComicStripConfig } from './comicStudioLogic';

export type ArchetypeId =
  | 'systems-architect'
  | 'midnight-sprinter'
  | 'intern-strategist'
  | 'product-crafter'
  | 'open-source-tinkerer'
  | 'calm-roadmapper';

export interface QuizOption {
  id: string;
  label: string;
  sublabel: string;
  weights: Partial<Record<ArchetypeId, number>>;
}

export interface QuizQuestion {
  id: string;
  stepLabel: string;
  question: string;
  options: QuizOption[];
}

export interface StudentArchetype {
  id: ArchetypeId;
  title: string;
  issueBadge: string;
  tagline: string;
  superpower: string;
  watchOut: string;
  recommendedProjectId: string;
  recommendedProjectLabel: string;
  recommendedSemesterNote: string;
  comicConfig: ComicStripConfig;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-demo-night',
    stepLabel: 'SCENARIO 01 / 04',
    question: 'It is 11:40 PM before a weekend build demo. What are you actually doing?',
    options: [
      {
        id: 'bench',
        label: 'Benchmarking edge cases and writing a crash test',
        sublabel: 'If it breaks under load, it is not shipped.',
        weights: { 'systems-architect': 3, 'open-source-tinkerer': 1 },
      },
      {
        id: 'polish',
        label: 'Refining spacing, micro-copy, and empty states',
        sublabel: 'First impressions decide if people keep clicking.',
        weights: { 'product-crafter': 3, 'calm-roadmapper': 1 },
      },
      {
        id: 'ship',
        label: 'Deploying a live URL and recording a 45-second GIF',
        sublabel: 'Done and clickable beats theoretical perfection.',
        weights: { 'midnight-sprinter': 3, 'intern-strategist': 1 },
      },
      {
        id: 'docs',
        label: 'Cleaning up the README and linking the PR history',
        sublabel: 'Future interviewers will read this first.',
        weights: { 'intern-strategist': 2, 'open-source-tinkerer': 2, 'calm-roadmapper': 1 },
      },
    ],
  },
  {
    id: 'q-tutorial',
    stepLabel: 'SCENARIO 02 / 04',
    question: 'You want to learn a new stack this semester. What is your first move?',
    options: [
      {
        id: 'docs-first',
        label: 'Open official docs and inspect how it works under the hood',
        sublabel: 'Skip the fluff, read the source.',
        weights: { 'systems-architect': 2, 'open-source-tinkerer': 3 },
      },
      {
        id: 'tiny-tool',
        label: 'Build a tiny tool for my hostel friends this weekend',
        sublabel: 'Real users force fast learning.',
        weights: { 'midnight-sprinter': 3, 'product-crafter': 1 },
      },
      {
        id: 'plan-first',
        label: 'Map 4 weekly milestones so exams do not derail me',
        sublabel: 'Steady 6 hrs/week beats burnout sprints.',
        weights: { 'calm-roadmapper': 3, 'intern-strategist': 1 },
      },
      {
        id: 'study-roles',
        label: 'Check what 10 real internship job descriptions ask for',
        sublabel: 'Build what hiring teams actually test.',
        weights: { 'intern-strategist': 3, 'product-crafter': 1 },
      },
    ],
  },
  {
    id: 'q-bug',
    stepLabel: 'SCENARIO 03 / 04',
    question: 'A stubborn bug has blocked your squad for two hours. Your instinct?',
    options: [
      {
        id: 'isolate',
        label: 'Strip it down to a 15-line minimal reproduction',
        sublabel: 'Kill assumptions one variable at a time.',
        weights: { 'systems-architect': 3, 'calm-roadmapper': 1 },
      },
      {
        id: 'issue-tracker',
        label: 'Search the library’s GitHub issues and read the patch commit',
        sublabel: 'Someone upstream already hit this exact edge case.',
        weights: { 'open-source-tinkerer': 3, 'systems-architect': 1 },
      },
      {
        id: 'redesign',
        label: 'Rethink the interaction flow so the state stays simple',
        sublabel: 'Half of all bugs are UX complexity in disguise.',
        weights: { 'product-crafter': 3, 'midnight-sprinter': 1 },
      },
      {
        id: 'mentor-note',
        label: 'Write a crisp 4-line problem summary and ask a senior',
        sublabel: 'Clear questions unlock 5-minute fixes.',
        weights: { 'intern-strategist': 2, 'calm-roadmapper': 2 },
      },
    ],
  },
  {
    id: 'q-dream-compliment',
    stepLabel: 'SCENARIO 04 / 04',
    question: 'Pick the sentence you most want an interviewer to say about your portfolio:',
    options: [
      {
        id: 'comp-depth',
        label: '“Wait—you built a crash-safe storage engine from scratch?”',
        sublabel: 'Unmistakable engineering depth.',
        weights: { 'systems-architect': 3 },
      },
      {
        id: 'comp-taste',
        label: '“This feels cleaner than half the SaaS tools we pay for.”',
        sublabel: 'Rare product & visual taste.',
        weights: { 'product-crafter': 3 },
      },
      {
        id: 'comp-speed',
        label: '“You shipped this in two weeks and 100 students actually use it?”',
        sublabel: 'High agency & bias to ship.',
        weights: { 'midnight-sprinter': 3 },
      },
      {
        id: 'comp-ready',
        label: '“Your PR write-ups read like someone already on our team.”',
        sublabel: 'Zero-ramp hireability.',
        weights: { 'intern-strategist': 2, 'open-source-tinkerer': 2, 'calm-roadmapper': 2 },
      },
    ],
  },
];

export const STUDENT_ARCHETYPES: Record<ArchetypeId, StudentArchetype> = {
  'systems-architect': {
    id: 'systems-architect',
    title: 'THE QUIET SYSTEMS ARCHITECT',
    issueBadge: 'ARCHETYPE 01 · DEEP BUILDER',
    tagline: 'You care how things behave when the network drops, the disk fills up, and nobody is watching.',
    superpower: 'Turning complex fundamentals into calm, verifiable benchmarks that make senior engineers lean forward.',
    watchOut: 'Do not hide great engineering behind an empty README—add a 45-second terminal demo right at the top.',
    recommendedProjectId: 'proj-mini-kv-store',
    recommendedProjectLabel: 'Crash-Safe Log-Structured Key-Value Engine',
    recommendedSemesterNote: 'Aim for one deep benchmarked repo + OS/DBMS clarity.',
    comicConfig: {
      thought: 'MY STORAGE ENGINE SURVIVED KILL -9. MY SLEEP SCHEDULE DID NOT.',
      highlightWord: 'KILL -9.',
      signText: 'NO FLUFF',
      signature: '@systems.desk',
      character: 'headphones',
      pose: 'laptop',
      expression: 'deadpan',
      bubbleStyle: 'thought',
      paperStyle: 'grid-ledger',
      accent: 'blue',
      aspect: 'square',
    },
  },
  'midnight-sprinter': {
    id: 'midnight-sprinter',
    title: 'THE MIDNIGHT PROTOTYPE SPRINTER',
    issueBadge: 'ARCHETYPE 02 · HIGH AGENCY',
    tagline: 'While others are still debating frameworks in group chats, your live URL is already making the rounds.',
    superpower: 'Bias to action—turning real campus annoyances into working tools in a single weekend.',
    watchOut: 'Spend an extra Sunday afternoon adding tests and a crisp write-up so recruiters see craft, not just speed.',
    recommendedProjectId: 'proj-campus-mess-radar',
    recommendedProjectLabel: 'Hostel Mess & Canteen Live Queue Tracker',
    recommendedSemesterNote: 'Pair your shipping speed with real usage stats from 30+ peers.',
    comicConfig: {
      thought: 'SHIPPED AT 1:47 AM. FIXED THE EDGE CASE BEFORE BREAKFAST.',
      highlightWord: 'SHIPPED',
      signText: 'LIVE NOW',
      signature: '@midnight.ship',
      character: 'beanie',
      pose: 'tent',
      expression: 'smirk',
      bubbleStyle: 'speech',
      paperStyle: 'sunday-proof',
      accent: 'red',
      aspect: 'square',
    },
  },
  'intern-strategist': {
    id: 'intern-strategist',
    title: 'THE SHARP INTERN STRATEGIST',
    issueBadge: 'ARCHETYPE 03 · SIGNAL HUNTER',
    tagline: 'You treat career prep like a clean engineering problem: high-signal proof, zero blind mass-applying.',
    superpower: 'Reading between the lines of job posts and turning small projects into sharp interview stories.',
    watchOut: 'Keep building genuine curiosity projects too—enthusiasm shows immediately in technical deep dives.',
    recommendedProjectId: 'proj-syllabus-rag',
    recommendedProjectLabel: 'Past-Paper & Lecture Note Search Engine',
    recommendedSemesterNote: 'Send 15 tailored cold notes backed by one live clickable demo.',
    comicConfig: {
      thought: 'SKIPPED 200 BLIND PORTALS. SENT 5 SHARP NOTES. GOT 3 CALLBACKS.',
      highlightWord: '3 CALLBACKS.',
      signText: 'HIRED SOON',
      signature: '@signal.only',
      character: 'spectacles',
      pose: 'newspaper',
      expression: 'scheming',
      bubbleStyle: 'speech',
      paperStyle: 'newsprint',
      accent: 'red',
      aspect: 'square',
    },
  },
  'product-crafter': {
    id: 'product-crafter',
    title: 'THE EDITORIAL PRODUCT CRAFTER',
    issueBadge: 'ARCHETYPE 04 · TASTE & CLARITY',
    tagline: 'You notice misaligned margins from across the room and care deeply about how software feels in real hands.',
    superpower: 'Blending frontend architecture with rare design restraint so your demos look studio-built.',
    watchOut: 'Document your rejected wireframes and accessibility trade-offs—reviewers love seeing how you think.',
    recommendedProjectId: 'proj-editorial-design-kit',
    recommendedProjectLabel: 'Accessible Campus Print-to-Web Design System',
    recommendedSemesterNote: 'Lead your portfolio with 2 tactile case studies and keyboard-tested UI.',
    comicConfig: {
      thought: 'FIXED A 2PX ALIGNMENT BUG. INNER PEACE RESTORED.',
      highlightWord: '2PX',
      signText: 'CLEAN UI',
      signature: '@craft.ink',
      character: 'bun',
      pose: 'coffee',
      expression: 'zen',
      bubbleStyle: 'thought',
      paperStyle: 'sunday-proof',
      accent: 'blue',
      aspect: 'square',
    },
  },
  'open-source-tinkerer': {
    id: 'open-source-tinkerer',
    title: 'THE OPEN-SOURCE TINKERER',
    issueBadge: 'ARCHETYPE 05 · CODE EXPLORER',
    tagline: 'You are never intimidated by a 50,000-line repository—you read issues like Sunday detective stories.',
    superpower: 'Jumping into unfamiliar codebases, shipping clean pull requests, and collaborating asynchronously.',
    watchOut: 'Summarize your merged PRs on your resume with plain-English impact so non-maintainer recruiters get it fast.',
    recommendedProjectId: 'proj-collab-whiteboard',
    recommendedProjectLabel: 'Multiplayer Study Canvas with Ink Replay',
    recommendedSemesterNote: 'Target 2–3 well-scoped external PRs and one technical bug postmortem.',
    comicConfig: {
      thought: 'READ THE SOURCE CODE INSTEAD OF A 4-HOUR TUTORIAL. SAVED MY WEEK.',
      highlightWord: 'SOURCE CODE',
      signText: 'PR MERGED',
      signature: '@pr.merged',
      character: 'curly',
      pose: 'books',
      expression: 'cool',
      bubbleStyle: 'speech',
      paperStyle: 'halftone-blue',
      accent: 'blue',
      aspect: 'square',
    },
  },
  'calm-roadmapper': {
    id: 'calm-roadmapper',
    title: 'THE CALM SEMESTER ROADMAPPER',
    issueBadge: 'ARCHETYPE 06 · COMPOUNDING PRO',
    tagline: 'Zero panic, zero 3 AM doomscrolling—you compound six focused hours a week into an unbeatable final year.',
    superpower: 'Consistency and clear priorities while everyone else burns out jumping between hype cycles.',
    watchOut: 'Share your work publicly sooner than feels comfortable—steady builders often underestimate how strong they already are.',
    recommendedProjectId: 'proj-eval-harness',
    recommendedProjectLabel: 'Prompt & Rubric Grading Harness for Student Labs',
    recommendedSemesterNote: 'Protect one 2-hour Sunday build block every single week.',
    comicConfig: {
      thought: 'SIX CALM HOURS A WEEK BEAT EVERY ALL-NIGHTER THIS SEMESTER.',
      highlightWord: 'CALM HOURS',
      signText: 'NO PANIC',
      signature: '@sunday.pace',
      character: 'pro',
      pose: 'coffee',
      expression: 'starstruck',
      bubbleStyle: 'thought',
      paperStyle: 'newsprint',
      accent: 'red',
      aspect: 'square',
    },
  },
};

export function computeStudentArchetype(answers: Record<string, string>): StudentArchetype {
  const scores: Record<ArchetypeId, number> = {
    'systems-architect': 0,
    'midnight-sprinter': 0,
    'intern-strategist': 0,
    'product-crafter': 0,
    'open-source-tinkerer': 0,
    'calm-roadmapper': 0,
  };

  for (const question of QUIZ_QUESTIONS) {
    const selectedId = answers[question.id];
    if (!selectedId) continue;
    const option = question.options.find((o) => o.id === selectedId);
    if (!option) continue;
    for (const [archId, weight] of Object.entries(option.weights)) {
      scores[archId as ArchetypeId] += weight ?? 0;
    }
  }

  let bestId: ArchetypeId = 'calm-roadmapper';
  let bestScore = -1;

  for (const id of Object.keys(scores) as ArchetypeId[]) {
    if (scores[id] > bestScore) {
      bestScore = scores[id];
      bestId = id;
    }
  }

  return STUDENT_ARCHETYPES[bestId];
}

export interface PollOptionResult {
  id: string;
  label: string;
  votes: number;
  percentage: number;
  isUserChoice: boolean;
}

export interface PollResultSummary {
  totalVotes: number;
  options: PollOptionResult[];
}

export function calculatePollResults(
  poll: CampusPoll,
  userOptionId: string | null
): PollResultSummary {
  const rawOptions = poll.options.map((opt) => {
    const isUserChoice = userOptionId === opt.id;
    return {
      id: opt.id,
      label: opt.label,
      votes: opt.baseVotes + (isUserChoice ? 1 : 0),
      isUserChoice,
    };
  });

  const totalVotes = rawOptions.reduce((sum, item) => sum + item.votes, 0);

  if (totalVotes === 0) {
    return {
      totalVotes: 0,
      options: rawOptions.map((o) => ({ ...o, percentage: 0 })),
    };
  }

  const exact = rawOptions.map((o) => (o.votes / totalVotes) * 100);
  const floored = exact.map((val) => Math.floor(val));
  let remainder = 100 - floored.reduce((a, b) => a + b, 0);

  const remainders = exact
    .map((val, idx) => ({ idx, frac: val - floored[idx] }))
    .sort((a, b) => b.frac - a.frac);

  for (let i = 0; i < remainder; i++) {
    floored[remainders[i % remainders.length].idx] += 1;
  }

  return {
    totalVotes,
    options: rawOptions.map((o, idx) => ({
      ...o,
      percentage: floored[idx],
    })),
  };
}

export function recordDiscoveredSecret(current: string[], secretId: string): string[] {
  if (current.includes(secretId)) return current;
  return [...current, secretId];
}

export function getSecretsProgress(discovered: string[], totalSecrets: number): {
  found: number;
  total: number;
  allFound: boolean;
  percent: number;
} {
  const uniqueFound = new Set(discovered).size;
  const clampedFound = Math.min(uniqueFound, totalSecrets);
  return {
    found: clampedFound,
    total: totalSecrets,
    allFound: totalSecrets > 0 && clampedFound >= totalSecrets,
    percent: totalSecrets === 0 ? 0 : Math.round((clampedFound / totalSecrets) * 100),
  };
}
