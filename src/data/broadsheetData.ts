import type { AcademicYear } from '../types';
import type { ComicStripConfig } from '../utils/comicStudioLogic';

export interface RedPenAnnotation {
  id: string;
  pin: string;
  targetLine: string;
  verdict: 'Fix This' | 'Strong Signal' | 'Skip Fluff';
  critiqueTitle: string;
  mentorNote: string;
  rewrittenExample: string;
  reviewer: string;
}

export interface RedPenDocument {
  id: 'resume' | 'readme';
  label: string;
  artifactTitle: string;
  studentMeta: string;
  summary: string;
  headerTitle: string;
  headerSub: string;
  lines: {
    id: string;
    section: string;
    text: string;
    annotationId?: string;
    pin?: string;
    highlightTone?: 'red' | 'blue';
  }[];
  annotations: RedPenAnnotation[];
}

export interface MakeoverCase {
  id: string;
  title: string;
  category: string;
  student: string;
  callbackDelta: string;
  beforeLabel: string;
  beforeHeadline: string;
  beforeBullets: string[];
  beforeRedFlag: string;
  afterLabel: string;
  afterHeadline: string;
  afterBullets: string[];
  afterWin: string;
}

export interface SemesterTimelineMeta {
  year: AcademicYear;
  semesterRange: string;
  calendarWindow: string;
  weeklyHours: string;
  focusLabel: string;
  trapToSkip: string;
}

export interface CampusPollOption {
  id: string;
  label: string;
  baseVotes: number;
}

export interface CampusPoll {
  id: string;
  kicker: string;
  question: string;
  options: CampusPollOption[];
}

export interface CampusRiddle {
  id: string;
  tag: string;
  prompt: string;
  hint: string;
  answer: string;
  takeaway: string;
}

export interface MarginSecret {
  id: string;
  number: string;
  locationLabel: string;
  headline: string;
  note: string;
  signedBy: string;
}

export const RED_PEN_DOCUMENTS: RedPenDocument[] = [
  {
    id: 'resume',
    label: '1-Page UG Resume',
    artifactTitle: 'Real 3rd-Year Internship Resume Teardown',
    studentMeta: 'Reviewed in 11 minutes · 3 callbacks the following week',
    summary:
      'Click any crimson pen mark on the sheet to see what hiring engineers circle in 6 seconds—and what makes them move on.',
    headerTitle: 'R. VERMA — B.TECH CSE (3RD YEAR)',
    headerSub: 'github.com/rverma-dev · live portfolio · Bengaluru / Remote',
    lines: [
      {
        id: 'res-1',
        section: 'SUMMARY',
        text: 'Passionate, hardworking student eager to leverage synergistic full-stack skills in a dynamic environment.',
        annotationId: 'ann-res-1',
        pin: '01',
        highlightTone: 'red',
      },
      {
        id: 'res-2',
        section: 'PROJECT · MESS QUEUE RADAR',
        text: 'Built a real-time dining queue tracker used by 180+ hostel students; cut peak wait guesses by 42% using weighted 15-min check-ins.',
        annotationId: 'ann-res-2',
        pin: '02',
        highlightTone: 'blue',
      },
      {
        id: 'res-3',
        section: 'PROJECT · E-COMMERCE CLONE',
        text: 'Created a shopping website using React, Redux, Tailwind, Node, MongoDB, Firebase, Docker, and Stripe.',
        annotationId: 'ann-res-3',
        pin: '03',
        highlightTone: 'red',
      },
      {
        id: 'res-4',
        section: 'OPEN SOURCE & WRITING',
        text: 'Merged 2 accessibility PRs into an open-source docs CLI and published a postmortem on fixing race conditions in WebSocket reconnects.',
        annotationId: 'ann-res-4',
        pin: '04',
        highlightTone: 'blue',
      },
    ],
    annotations: [
      {
        id: 'ann-res-1',
        pin: '01',
        targetLine: 'Generic objective summary paragraph',
        verdict: 'Skip Fluff',
        critiqueTitle: 'Cut the buzzword intro—reclaim 3 lines for proof',
        mentorNote:
          'Every third resume opens with "passionate, hardworking student." Recruiters skip it completely. Delete the summary block and jump straight into Education + Flagship Projects.',
        rewrittenExample:
          'Remove the summary entirely, or use 1 crisp line: "3rd-year CSE builder focused on fast React UIs & reliable Node APIs."',
        reviewer: 'Ananya D. · Senior Frontend Eng',
      },
      {
        id: 'ann-res-2',
        pin: '02',
        targetLine: 'Real campus users + measurable mechanism',
        verdict: 'Strong Signal',
        critiqueTitle: 'Real users beat flashy tech buzzwords every time',
        mentorNote:
          'Mentioning 180+ actual hostel peers and how you smoothed noisy check-ins immediately makes an interviewer ask, "How did you handle stale reports?" That is a golden interview hook.',
        rewrittenExample:
          'Keep this exact line at the very top of Projects—and hyperlink the live demo URL right on the project title.',
        reviewer: 'Ananya D. · Senior Frontend Eng',
      },
      {
        id: 'ann-res-3',
        pin: '03',
        targetLine: 'Tutorial clone + 8-tool keyword soup',
        verdict: 'Fix This',
        critiqueTitle: 'Replace tutorial clones with one engineering decision',
        mentorNote:
          'Listing 8 tools on a tutorial clone signals copy-paste coding. If you keep the project, cut half the stack list and explain one hard constraint you solved (caching, cart concurrency, or search latency).',
        rewrittenExample:
          'Added optimistic cart updates and PostgreSQL composite indexing, reducing catalog filter latency from 410ms to 38ms.',
        reviewer: 'Rohan K. · Systems Software Eng',
      },
      {
        id: 'ann-res-4',
        pin: '04',
        targetLine: 'External PRs + debugging postmortem',
        verdict: 'Strong Signal',
        critiqueTitle: 'Proof you can read unfamiliar codebases',
        mentorNote:
          'Most college projects are solo greenfield repos. Showing 2 merged PRs in someone else’s repo plus a calm bug write-up tells hiring managers you can ship on week one.',
        rewrittenExample:
          'Link the exact merged PR URL and keep the postmortem under a 4-minute read with a diagram.',
        reviewer: 'Rohan K. · Systems Software Eng',
      },
    ],
  },
  {
    id: 'readme',
    label: 'Project README',
    artifactTitle: 'GitHub README First-Fold Teardown',
    studentMeta: 'What engineers actually check in the first 20 seconds',
    summary:
      'A sharp README turns a quiet GitHub repository into a 20-minute interview conversation. Inspect the four red-pen notes below.',
    headerTitle: 'MINI-LSM / CRASH-SAFE KEY-VALUE ENGINE',
    headerSub: 'Rust · POSIX I/O · 1,140 LOC · Reproducible Benchmarks',
    lines: [
      {
        id: 'rd-1',
        section: 'FIRST FOLD',
        text: '45-second terminal GIF showing a `kill -9` mid-write followed by clean WAL recovery on restart.',
        annotationId: 'ann-rd-1',
        pin: '01',
        highlightTone: 'blue',
      },
      {
        id: 'rd-2',
        section: 'INSTALLATION',
        text: 'Run `npm install` then set 14 undocumented .env keys and pray the local database starts.',
        annotationId: 'ann-rd-2',
        pin: '02',
        highlightTone: 'red',
      },
      {
        id: 'rd-3',
        section: 'ARCHITECTURE & TRADE-OFFS',
        text: 'ASCII diagram of MemTable → Write-Ahead Log → SSTable compaction, plus why I skipped B-Trees for write-heavy telemetry.',
        annotationId: 'ann-rd-3',
        pin: '03',
        highlightTone: 'blue',
      },
      {
        id: 'rd-4',
        section: 'BENCHMARKS & KNOWN LIMITS',
        text: 'Sequential writes: 94k ops/sec · Random reads: 31k ops/sec · Known limit: single-writer lock bottlenecks above 4 threads.',
        annotationId: 'ann-rd-4',
        pin: '04',
        highlightTone: 'blue',
      },
    ],
    annotations: [
      {
        id: 'ann-rd-1',
        pin: '01',
        targetLine: '45-second visual demo in the first fold',
        verdict: 'Strong Signal',
        critiqueTitle: 'Show it working before explaining how it installs',
        mentorNote:
          'Hiring managers review repos between meetings. A crisp 45-second demo GIF or hosted link right under the title proves the project actually runs.',
        rewrittenExample:
          'Put a live link + 1 clean screenshot or GIF above the table of contents.',
        reviewer: 'Rohan K. · Systems Software Eng',
      },
      {
        id: 'ann-rd-2',
        pin: '02',
        targetLine: 'Fragile local setup instructions',
        verdict: 'Fix This',
        critiqueTitle: 'Give visitors a 1-command demo or seed mode',
        mentorNote:
          'Nobody is configuring 14 environment variables just to inspect a student repo. Provide a mock seed script or a single runnable command (`cargo test` / `npm run demo`).',
        rewrittenExample:
          'Run `cargo run --example crash_demo` — seeds 10,000 keys locally with zero external dependencies.',
        reviewer: 'Meera N. · Applied ML Eng',
      },
      {
        id: 'ann-rd-3',
        pin: '03',
        targetLine: 'Explicit design trade-off note',
        verdict: 'Strong Signal',
        critiqueTitle: 'Explaining "why not X" screams senior maturity',
        mentorNote:
          'Anyone can follow a build guide. Articulating why you chose an LSM-tree over a B-tree—and what you gave up—immediately separates you from 95% of undergrad applicants.',
        rewrittenExample:
          'Include a short 3-bullet "Design Trade-Offs" section in every flagship README.',
        reviewer: 'Rohan K. · Systems Software Eng',
      },
      {
        id: 'ann-rd-4',
        pin: '04',
        targetLine: 'Honest limitations alongside benchmarks',
        verdict: 'Strong Signal',
        critiqueTitle: 'Naming your own bottleneck builds instant trust',
        mentorNote:
          'Admitting where your system breaks—and how you would fix it next—shows genuine engineering judgment and gives interviewers a fun follow-up problem to discuss with you.',
        rewrittenExample:
          'Always close with "What Breaks Next & v2 Plan" (3 honest bullets).',
        reviewer: 'Meera N. · Applied ML Eng',
      },
    ],
  },
];

export const MAKEOVER_CASES: MakeoverCase[] = [
  {
    id: 'makeover-project',
    title: 'From Tutorial Clone to Campus Utility',
    category: 'Flagship Project',
    student: 'Arjun M. · 2nd Year ECE',
    callbackDelta: '0 replies -> 25-min deep dive in interview',
    beforeLabel: 'BEFORE · GENERIC CLONE',
    beforeHeadline: 'Full-Stack To-Do List App (MERN)',
    beforeBullets: [
      'Same CRUD layout followed line-for-line from a 6-hour video',
      'No live demo URL — only two local screenshots in README',
      'Zero real users, zero edge-case handling, zero tests',
    ],
    beforeRedFlag: 'Recruiter impression: "Could have been copied in one afternoon."',
    afterLabel: 'AFTER · SCOPED CAMPUS TOOL',
    afterHeadline: 'Hostel Mess Live Queue & Menu Tracker',
    afterBullets: [
      'Used daily by 140+ peers with 15-min weighted wait estimates',
      'Public mobile-first URL + 12 automated unit tests for queue math',
      'README explains stale-report decay and offline localStorage fallback',
    ],
    afterWin: 'Outcome: Interviewer opened the live link on their phone and spent 25 minutes discussing edge cases.',
  },
  {
    id: 'makeover-resume',
    title: 'From 2-Page Wall of Text to Sharp 1-Pager',
    category: 'Resume Craft',
    student: 'Devika S. · 3rd Year CSE',
    callbackDelta: '1 callback in 40 apps -> 3 callbacks in 1 week',
    beforeLabel: 'BEFORE · CLUTTERED 2-PAGER',
    beforeHeadline: 'Skill Progress Bars & 18 Unrelated Certificates',
    beforeBullets: [
      'Self-rated "Python: 85% / React: 90%" progress bars in a colored sidebar',
      'Listed 12 weekend hackathon participations without linking any code',
      'Vague bullets: "Worked on frontend and improved user experience"',
    ],
    beforeRedFlag: 'Recruiter impression: "Hard to scan; no verifiable technical signal."',
    afterLabel: 'AFTER · IMPACT-FIRST 1-PAGER',
    afterHeadline: 'Clean Single-Column Proof Sheet',
    afterBullets: [
      '2 deep projects + 2 merged open-source PRs with direct live & PR links',
      'Quantified craft: "Cut initial bundle by 34% and added full keyboard nav"',
      'Every bullet follows Action + Technical Mechanism + Measurable Outcome',
    ],
    afterWin: 'Outcome: Cleared initial screen at 3 developer-tool startups and landed a Frontend Internship.',
  },
  {
    id: 'makeover-github',
    title: 'From Silent Repo Dump to Engineering Case Study',
    category: 'GitHub Story',
    student: 'Tanvi J. · 3rd Year IT',
    callbackDelta: 'Ignored profile -> Direct founder outreach',
    beforeLabel: 'BEFORE · CODE DUMP',
    beforeHeadline: '42 Commits Named "update" & Empty README',
    beforeBullets: [
      'Default boilerplate README with zero explanation of what the repo solves',
      'Broken build instructions and hardcoded local file paths',
      'No architecture sketch, benchmarks, or test suite',
    ],
    beforeRedFlag: 'Recruiter impression: "Abandoned assignment repository."',
    afterLabel: 'AFTER · DOCUMENTED BENCHMARK',
    afterHeadline: 'Crash-Safe KV Engine with Reproducible Tests',
    afterBullets: [
      '45-second crash-recovery GIF right in the first fold of the README',
      'Clear ASCII storage diagram + honest "Known Bottlenecks" section',
      'One-command reproducible throughput benchmark & clean commit log',
    ],
    afterWin: 'Outcome: Startup infra engineer shared the repo internally and invited Tanvi straight to a technical screen.',
  },
];

export const SEMESTER_TIMELINE_META: Record<AcademicYear, SemesterTimelineMeta> = {
  '1st Year': {
    year: '1st Year',
    semesterRange: 'Sem 1 – Sem 2',
    calendarWindow: 'Aug – Apr · Foundation & First Public Ship',
    weeklyHours: '5 – 6 hrs / week outside classes',
    focusLabel: 'Curiosity over credentials',
    trapToSkip: 'Hoarding 12 paid courses and chasing resume buzzwords before shipping a single working page.',
  },
  '2nd Year': {
    year: '2nd Year',
    semesterRange: 'Sem 3 – Sem 4',
    calendarWindow: 'Sep – Feb · Core Craft & Early Startup Roles',
    weeklyHours: '7 – 8 hrs / week steady rhythm',
    focusLabel: 'One real flagship + clean PRs',
    trapToSkip: 'Grinding 500 memorized DSA tricks while leaving your GitHub completely empty of real software.',
  },
  '3rd Year': {
    year: '3rd Year',
    semesterRange: 'Sem 5 – Sem 6',
    calendarWindow: 'Jul – Nov (Peak) & Jan – Mar (Off-Campus)',
    weeklyHours: '8 – 10 hrs / week sprint cadence',
    focusLabel: 'Summer internship conversion',
    trapToSkip: 'Mass-applying with the same generic PDF to 300 portals instead of sending 20 sharp, tailored notes.',
  },
  '4th Year': {
    year: '4th Year',
    semesterRange: 'Sem 7 – Sem 8',
    calendarWindow: 'Aug – Dec (New-Grad) & Feb – May (Craft)',
    weeklyHours: '6 – 8 hrs / week focused polish',
    focusLabel: 'Narrative, systems clarity & mentorship',
    trapToSkip: 'Panicking at peer comparisons instead of turning your existing projects into crisp engineering stories.',
  },
};

export const CAMPUS_POLLS: CampusPoll[] = [
  {
    id: 'poll-bookmarks',
    kicker: 'SUNDAY CAMPUS PULSE · ISSUE 01',
    question: 'Be honest: how many unread coding tutorials are sitting in your bookmarks right now?',
    options: [
      { id: '0-5', label: '0–5 (Suspiciously disciplined)', baseVotes: 38 },
      { id: '6-25', label: '6–25 ("Saving for the weekend")', baseVotes: 142 },
      { id: '26-100', label: '26–100 (Digital museum curator)', baseVotes: 196 },
      { id: '100-plus', label: '100+ (I have stopped counting)', baseVotes: 124 },
    ],
  },
  {
    id: 'poll-resume-myth',
    kicker: 'SUNDAY CAMPUS PULSE · ISSUE 02',
    question: 'What is the biggest time-sink you wish a senior had warned you about in 1st year?',
    options: [
      { id: 'tutorial-loop', label: 'Watching 9-hour playlists without building', baseVotes: 218 },
      { id: 'cert-chasing', label: 'Collecting generic participation certificates', baseVotes: 134 },
      { id: 'late-apply', label: 'Waiting until 3rd year to apply for anything', baseVotes: 162 },
      { id: 'solo-grind', label: 'Building completely alone without code reviews', baseVotes: 91 },
    ],
  },
  {
    id: 'poll-build-hour',
    kicker: 'SUNDAY CAMPUS PULSE · ISSUE 03',
    question: 'When does your sharpest project code actually get written?',
    options: [
      { id: 'morning', label: '6 AM quiet library coffee window', baseVotes: 64 },
      { id: 'lecture', label: 'Back bench during an unrelated lecture', baseVotes: 175 },
      { id: 'midnight', label: '11 PM – 2 AM hostel build flow', baseVotes: 243 },
      { id: 'deadline', label: '90 minutes before the demo deadline', baseVotes: 149 },
    ],
  },
];

export const CAMPUS_RIDDLES: CampusRiddle[] = [
  {
    id: 'riddle-cache',
    tag: 'SYSTEMS BRAIN-TEASER',
    prompt:
      'Your campus mess tracker works smoothly for 10 students, then slows to a crawl at 1:00 PM when 400 students refresh at once—even though the menu only changes once a day. What single 15-minute fix drops database load by 99%?',
    hint: 'Ask yourself: why are 400 identical GET requests hitting the database for the exact same menu?',
    answer: 'Cache the daily menu response in memory (or CDN with a short TTL / ETag) and only hit the database on writes.',
    takeaway: 'Interviewers love practical caching intuition far more than memorized textbook definitions.',
  },
  {
    id: 'riddle-resume',
    tag: 'RECRUITER OPTICS',
    prompt:
      'Two 2nd-year students built the exact same timetable app. Student A lists 11 frameworks; Student B lists 3 frameworks and one number. Why does Student B get the callback?',
    hint: 'Think about what a busy engineer can verify in 8 seconds of skimming.',
    answer: 'Student B paired a tight stack with verifiable usage ("Used by 220 batchmates during course registration") and a clickable link.',
    takeaway: 'Credibility comes from specific proof, never from the length of your Skills line.',
  },
  {
    id: 'riddle-git',
    tag: 'DAY-ONE INTERN TRAP',
    prompt:
      'You accidentally committed an `.env` file with a test API key, then deleted the file in the next commit and pushed. Is the secret safe?',
    hint: 'Remember how Git stores snapshots across history.',
    answer: 'No! The key still lives permanently in the previous commit’s Git history. Rotate the key immediately and scrub history before sharing.',
    takeaway: 'Knowing to rotate leaked keys first (before panicking about git rebase) is a real senior instinct.',
  },
  {
    id: 'riddle-bug',
    tag: 'DEBUGGING CRAFT',
    prompt:
      'A bug disappears the moment you add a `console.log` inside your async handler, and comes back as soon as you remove it. What classic family of bug are you staring at?',
    hint: 'Adding logging slightly changes execution timing.',
    answer: 'A timing / race-condition bug (often called a Heisenbug) where two async updates resolve out of order.',
    takeaway: 'When logging changes behavior, inspect shared state order and cancellation—not syntax.',
  },
];

export const MARGIN_SECRETS: MarginSecret[] = [
  {
    id: 'hero-coffee',
    number: '01',
    locationLabel: 'Hero Masthead Margin',
    headline: 'Editor’s Rule #0',
    note: 'Nobody actually feels "ready" before sending their first internship application. The seniors who landed early roles just hit send while still slightly nervous.',
    signedBy: '— Sunday Desk Margin Note',
  },
  {
    id: 'guide-dog-bowl',
    number: '02',
    locationLabel: 'Hunt Internships Panel',
    headline: 'The Cold-Email Secret',
    note: 'A 4-line email to a startup engineer referencing a tiny bug or feature idea in their actual product outperforms 50 blind portal clicks.',
    signedBy: '— Ink Dog’s Stash',
  },
  {
    id: 'guide-tent-lamp',
    number: '03',
    locationLabel: 'Study Vibe Panel',
    headline: 'The 2-Hour Sunday Rule',
    note: 'Two focused hours shipping one tiny feature with a friend every Sunday compounds into 100+ hours of real portfolio proof in a single year.',
    signedBy: '— Hostel Lamp Scribble',
  },
  {
    id: 'redpen-paperclip',
    number: '04',
    locationLabel: 'Red-Pen Editorial Desk',
    headline: 'Recruiter 6-Second Scan',
    note: 'Hiring managers read in an F-pattern: Name -> Bold Project Titles -> Bold Numbers -> Live Link. Put your sharpest proof in the top third of page one.',
    signedBy: '— Clipped Red-Pen Slip',
  },
  {
    id: 'footer-colophon',
    number: '05',
    locationLabel: 'Colophon Ink Registration',
    headline: 'Printer’s Press Secret',
    note: 'You read all the way to the registration marks! That exact attention to small details is what makes an engineer’s portfolio stand out immediately.',
    signedBy: '— Chief Typesetter',
  },
];

export const INSIDER_SECRET_STRIP_PRESET: ComicStripConfig = {
  thought: 'FOUND ALL FIVE MARGIN SECRETS. CLEARLY READY FOR SENIOR DEBUGGING.',
  highlightWord: 'SENIOR',
  signText: 'INSIDER 5/5',
  signature: '@backpage.insider',
  character: 'cat',
  pose: 'newspaper',
  expression: 'cool',
  bubbleStyle: 'speech',
  paperStyle: 'sunday-proof',
  accent: 'red',
  aspect: 'square',
};
