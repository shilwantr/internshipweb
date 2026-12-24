export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  codeBlock?: { label: string; lang: string; code: string };
}

export interface SeoArticle {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  readMinutes: number;
  author: string;
  authorCreds: string;
  tags: string[];
  relatedServicePath: string;
  relatedServiceCta: string;
  sections: ArticleSection[];
  faqs: { q: string; a: string }[];
}

export const SEO_ARTICLES: SeoArticle[] = [
  {
    slug: 'how-to-get-verified-internship-certificate-2027',
    title:
      'How to Get a Verified Tech Internship Certificate That Recruiters Actually Respect (2027 Guide)',
    seoTitle: 'How to Get a Verified Tech Internship Certificate Recruiters Respect (2027)',
    description:
      'Learn what separates a recruiter-trusted internship certificate from fake pay-for-PDF traps, what to put on GitHub, and how to validate projects for 2027 placements.',
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    readMinutes: 6,
    author: 'Engineering Mentorship Team',
    authorCreds: 'Ex-Google, Visa & Jio Engineers • IIT Delhi, NITK & NITP',
    tags: ['internship-certificate', 'internships', 'projects'],
    relatedServicePath: '/internship-certificates',
    relatedServiceCta: 'Explore Verified Internship Plans (From ₹499)',
    sections: [
      {
        heading: 'Why Most Online Internship Certificates Get Ignored',
        paragraphs: [
          'Recruiters and engineering managers see hundreds of generic completion PDFs every placement season. A certificate carries real weight only when it is paired with verifiable engineering output: a live URL, clean GitHub commits, and the ability to explain your design decisions in an interview.',
        ],
        bullets: [
          'Red flag: Certificates issued instantly with zero project submission or code review.',
          'Green flag: A verifiable certificate ID tied to a specific shipped project and mentor evaluation.',
          'Green flag: Commit history showing iterative engineering work rather than a single copy-pasted upload.',
        ],
      },
      {
        heading: 'The 3-Part Proof Stack to Attach to Your Certificate',
        paragraphs: [
          'Whenever you add an internship certificate to your resume or LinkedIn profile, link all three artifacts together so shortlisting engineers can verify your skill in under 30 seconds.',
        ],
        codeBlock: {
          label: 'High-Converting Resume Internship Entry Template',
          lang: 'text',
          code: `Software Engineering Intern — [Program / Project Track]        [Month Year – Month Year]
• Built and deployed [Project Name] using React, Node.js, and PostgreSQL, serving [X] API endpoints with <120ms p95 response time.
• Implemented JWT auth, input validation, and automated test cases; improved error handling across [N] edge cases during mentor code reviews.
• Links: Live Demo | GitHub Repository | Verified Certificate ID: #AD-2027-XXXX`,
        },
      },
    ],
    faqs: [
      {
        q: 'Should I upload my internship certificate directly on LinkedIn?',
        a: 'Yes—add it under Licenses & Certifications with the Credential ID and link the deployed project in your Featured section.',
      },
    ],
  },

  {
    slug: 'ats-resume-checklist-google-visa-jio-engineers',
    title: 'ATS Resume Checklist From Google, Visa & Jio Engineers: 12 Fixes for Tech Interns',
    seoTitle: 'ATS Resume Checklist for Tech Internships (Google, Visa & Jio Engineer Tips)',
    description:
      'Stop getting auto-rejected before the coding round. Apply this 12-point ATS resume checklist used by IIT Delhi, NITK & NITP mentors to shortlist student resumes.',
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    readMinutes: 7,
    author: 'Resume Screening Panel',
    authorCreds: 'Engineers from Google, Visa & Jio',
    tags: ['resume-review', 'ats', 'placements'],
    relatedServicePath: '/resume-review',
    relatedServiceCta: 'Get Your Resume Screened by Industry Engineers',
    sections: [
      {
        heading: 'Why Good Coders Fail Resume Screening',
        paragraphs: [
          "Two-column Canva templates, skill rating bars (e.g. 'Java 4/5 stars'), and vague project descriptions break automated ATS parsers and waste reviewer attention. A clean single-column 1-page engineering resume consistently outperforms decorative layouts.",
        ],
        bullets: [
          'Stick strictly to 1 page, single column, 10–11pt standard font, and exported text-selectable PDF.',
          'Lead every project bullet with Action Verb + Technical Implementation + Measurable Impact.',
          'Order sections for students: Education → Experience/Internships → Projects → Technical Skills → Achievements.',
        ],
      },
      {
        heading: 'Before vs. After Project Bullet Transformation',
        paragraphs: [
          'Notice how replacing generic tool lists with concrete engineering decisions immediately signals interview readiness.',
        ],
        codeBlock: {
          label: 'Weak vs. Shortlist-Ready Bullet',
          lang: 'text',
          code: `BEFORE:
- Made a food ordering website using React and Node.js with login and payment.

AFTER:
- Engineered a full-stack ordering web app (React, Express, PostgreSQL) with webhook-verified Cashfree payments and idempotent order upserts, eliminating duplicate charges during retries.`,
        },
      },
    ],
    faqs: [
      {
        q: 'Should college students include a photo or objective paragraph on a tech resume?',
        a: 'No. Skip photos, full home addresses, and generic Career Objective paragraphs—use that space for stronger project metrics and DSA/hackathon achievements.',
      },
    ],
  },

  {
    slug: 'blind-75-dsa-patterns-complete-roadmap',
    title: 'Blind 75 DSA Patterns Roadmap: How to Master Sliding Window, Graphs & DP in 6 Weeks',
    seoTitle: 'Blind 75 DSA Patterns 6-Week Roadmap (Sliding Window, Graphs, DP & Trees)',
    description:
      'A pattern-first 6-week study plan covering all 75 Blind 75 problems across 18 DSA categories—practice and judge your C++, C, Java & Python solutions in-browser.',
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    readMinutes: 8,
    author: 'DSA Curriculum Team',
    authorCreds: 'IIT Delhi, NITK & NITP Alumni',
    tags: ['dsa', 'blind-75', 'coding-interview'],
    relatedServicePath: '/practice',
    relatedServiceCta: 'Open Interactive Blind 75 IDE (C++, C, Java, Python)',
    sections: [
      {
        heading: 'Why 75 Pattern-Grouped Problems Beat 500 Random Questions',
        paragraphs: [
          'Interviewers rarely expect you to have memorized an obscure trick; they test whether you recognize core structural patterns like Sliding Window, Two Pointers, Monotonic Stack, Tree DFS, Topological Sort, and 1D/2D Dynamic Programming.',
        ],
        bullets: [
          'Weeks 1–2: Arrays & Hashing (8), Two Pointers (3), Sliding Window (4), Stack (1), Binary Search (2).',
          'Weeks 3–4: Linked List (6), Trees (11), Tries (3), Heap (1), Backtracking (2).',
          'Weeks 5–6: Graphs & Advanced Graphs (7), 1D/2D DP (12), Greedy (2), Intervals (5), Math & Bits (8).',
        ],
      },
      {
        heading: 'Reusable Variable Sliding Window Template (C++17)',
        paragraphs: [
          'This single template solves Longest Substring Without Repeating Characters, Character Replacement, and Minimum Window Substring with minor state tweaks.',
        ],
        codeBlock: {
          label: 'Sliding Window Pattern (C++17)',
          lang: 'cpp',
          code: `int longestUniqueWindow(const string &s) {
    vector<int> lastPos(256, -1);
    int left = 0, best = 0;
    for (int right = 0; right < (int)s.size(); right++) {
        if (lastPos[(unsigned char)s[right]] >= left) {
            left = lastPos[(unsigned char)s[right]] + 1;
        }
        lastPos[(unsigned char)s[right]] = right;
        best = max(best, right - left + 1);
    }
    return best;
}`,
        },
      },
    ],
    faqs: [
      {
        q: 'Is Blind 75 enough for tech internship coding interviews?',
        a: 'Yes—when you truly understand the 18 underlying patterns and can code each solution cleanly without hints in 20–30 minutes, Blind 75 covers the vast majority of internship and SDE-1 interviews.',
      },
    ],
  },

  {
    slug: 'how-to-crack-tech-mock-interviews-freshers',
    title: 'How to Crack Your First Technical & HR Mock Interview: Step-by-Step Framework',
    seoTitle: 'How to Crack Tech & HR Mock Interviews for Internships & Freshers',
    description:
      'Learn the exact 4-step coding communication protocol, project deep-dive prep, and STAR behavioral structure interviewers at top tech companies score you on.',
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    readMinutes: 6,
    author: 'Interview Prep Mentors',
    authorCreds: 'Ex-Google, Visa & Jio Interviewers',
    tags: ['mock-interviews', 'interview-prep', 'mentorship'],
    relatedServicePath: '/mock-interviews',
    relatedServiceCta: 'Book 1-on-1 Mock Interviews With Industry Mentors',
    sections: [
      {
        heading: 'The 4-Step Live Coding Communication Protocol',
        paragraphs: [
          'Going silent for 10 minutes while typing is the #1 mistake strong problem-solvers make in live interviews. Interviewers evaluate your thought process as heavily as the final passing code.',
        ],
        bullets: [
          '1. Clarify constraints & edge cases first (empty input, negatives, duplicates, integer overflow).',
          '2. State a working brute-force complexity before optimizing with a hash map, heap, or DP.',
          '3. Dry-run your algorithm on a small non-trivial trace before touching the keyboard.',
          '4. After coding, manually trace a boundary test case and state final Time & Space complexity.',
        ],
      },
      {
        heading: 'Preparing for the 15-Minute Project Deep Dive',
        paragraphs: [
          'Expect follow-ups on why you chose your database, how authentication works, what breaks at 10x traffic, and the hardest bug you fixed. Rehearsing this once in a live mock interview eliminates hesitation on interview day.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many mock interviews should I take before campus placements?',
        a: 'Taking 2–3 structured mocks with senior engineers—spaced a week apart so you can fix feedback between rounds—produces the sharpest jump in confidence and clarity.',
      },
    ],
  },

  {
    slug: 'final-year-internship-project-ideas-that-get-shortlisted',
    title: '7 Resume-Worthy Software Engineering Project Ideas That Actually Get Shortlisted',
    seoTitle: '7 Resume-Worthy Software Project Ideas for Internships & Placements',
    description:
      'Ditch overdone To-Do apps and Netflix clones. Build high-signal backend, full-stack, and developer-tool projects with architecture trade-offs interviewers love.',
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    readMinutes: 6,
    author: 'Project Guidance Mentors',
    authorCreds: 'IIT Delhi, NITK & NITP Engineers',
    tags: ['project-guidance', 'projects', 'resume-review'],
    relatedServicePath: '/project-guidance',
    relatedServiceCta: 'Build a Guided Project With Engineer Code Reviews',
    sections: [
      {
        heading: 'What Makes a Project Stand Out to Engineers',
        paragraphs: [
          'Great student projects demonstrate at least two real engineering concerns: concurrency/queues, webhook idempotency, caching, search indexing, security sandboxing, or performance profiling.',
        ],
        bullets: [
          '1. Docker-Sandboxed Online Code Judge (C++/Java/Python queue + resource limits).',
          '2. Webhook-Driven SaaS Billing & Subscription Engine with Idempotent Ledger.',
          '3. Real-Time Collaborative Markdown / Kanban Workspace with WebSockets.',
          '4. Distributed URL Shortener + Rate Limiter with Redis Token Bucket.',
          '5. Full-Text Search & Document Analyzer with Custom Indexing.',
          '6. Log & Uptime Monitor with Alert Rules and Latency Percentiles.',
          '7. Role-Based Campus Placement & Resume Screening Portal.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many projects should I list on my internship resume?',
        a: 'List 2 to 3 strong, deployed projects with clean GitHub READMEs rather than 6 unfinished mini-projects.',
      },
    ],
  },

  {
    slug: 'how-to-choose-right-tech-internship-mentorship-program',
    title: 'Self-Paced Courses vs. 1-on-1 Mentorship: How to Pick the Right Internship Prep Track',
    seoTitle: 'Courses vs. 1-on-1 Mentorship: Picking the Right Tech Internship Track',
    description:
      'Compare self-paced VOD courses, guided projects, and 1-on-1 engineer mentorship so you invest only in what moves the needle for your current college year.',
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    readMinutes: 5,
    author: 'Career Guidance Team',
    authorCreds: 'Google, Visa & Jio Mentors',
    tags: ['internship-guidance', 'courses', 'mentorship'],
    relatedServicePath: '/internship-guidance',
    relatedServiceCta: 'Compare Lite (₹499), Pro (₹999) & Pro Max (₹1999)',
    sections: [
      {
        heading: 'Match Your Track to Your Current Stage',
        paragraphs: [
          'Buying expensive bootcamps before knowing your weak link wastes both time and money. Match your preparation to your exact milestone:',
        ],
        bullets: [
          'Starting out (1st/2nd year): Pick a self-paced VOD course + 1 hands-on project with a verified certificate (Lite — ₹499).',
          'Building your portfolio (2nd/3rd year): Add structured project guidance, live doubt sessions, and ATS resume screening (Pro — ₹999).',
          'Targeting upcoming internship/placement drives (3rd/4th year): Unlock 1-on-1 engineer mentorship, live mock interviews, and dedicated code reviews (Pro Max — ₹1999).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need prior internship experience before joining?',
        a: 'No. Every tier is designed to take students from classroom fundamentals to shipped projects and confident technical interviews.',
      },
    ],
  },

  {
    slug: 'how-mentorship-and-guidance-help-students-land-internships',
    title: 'How 1-on-1 Mentorship & Guidance Actually Help College Students Land Internships Faster',
    seoTitle: 'How 1-on-1 Mentorship Helps College Students Land Tech Internships',
    description:
      'Discover how structured guidance from working engineers cuts months of wasted tutorial loops, sharpens project quality, and prepares students for real tech interviews.',
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    readMinutes: 6,
    author: 'Engineering Mentorship Team',
    authorCreds: 'Engineers from Google, Visa & Jio • IIT Delhi, NITK & NITP',
    tags: ['mentorship', 'internship-guidance', 'placements'],
    relatedServicePath: '/internship-guidance',
    relatedServiceCta: 'Start 1-on-1 Mentorship With Industry Engineers',
    sections: [
      {
        heading: 'The Hidden Cost of Figuring Everything Out Alone',
        paragraphs: [
          'Most undergraduate students do not fail placements because of a lack of effort—they stall because of conflicting advice, tutorial paralysis, and months spent building low-signal clone projects that never pass resume screening.',
          'Working directly with a mentor who has cleared Google, Visa, or Jio hiring pipelines compresses a year of trial-and-error into a focused 8-week execution plan.',
        ],
        bullets: [
          'Clarity on what to skip: stop juggling 10 playlists and focus strictly on high-yield interview patterns.',
          'Early feedback loops: catch resume formatting flaws, weak GitHub READMEs, and architecture gaps weeks before deadlines.',
          'Accountability: weekly milestones turn vague intentions into shipped projects and solved Blind 75 categories.',
          'Real hiring context: learn how interviewers actually score problem-solving, trade-offs, and communication.',
        ],
      },
      {
        heading: '5 Concrete Ways Guidance Changes Student Outcomes',
        paragraphs: [
          'Whether you are a 1st-year student picking your first stack or a 3rd-year student preparing for summer internship drives, targeted mentorship removes the guesswork at every step.',
        ],
        bullets: [
          '1. Personalized semester roadmap matched to your current coding level.',
          '2. PR-style code reviews that teach production habits colleges rarely cover.',
          '3. ATS-safe resume rewrites backed by measurable engineering outcomes.',
          '4. Off-campus referral and cold-outreach playbooks that actually get replies.',
          '5. Realistic mock interviews so the real round feels familiar, not stressful.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does mentorship help even if I am from a non-IIT/NIT college?',
        a: 'Yes—in fact, students from Tier-2 and Tier-3 colleges benefit the most because clear guidance replaces the missing campus peer network and alumni referral pipeline.',
      },
    ],
  },

  {
    slug: 'off-campus-internship-guide-tier-2-tier-3-students',
    title: 'Off-Campus Internship Playbook for Tier-2 & Tier-3 College Students (2027)',
    seoTitle: 'Off-Campus Internship Guide for Tier-2 & Tier-3 Students (2027)',
    description:
      'Step-by-step off-campus strategy covering proof-of-work portfolios, timing, cold outreach templates, and referral tips for students without strong on-campus drives.',
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    readMinutes: 7,
    author: 'Career Guidance Team',
    authorCreds: 'Ex-Google, Visa & Jio Mentors',
    tags: ['internships', 'off-campus', 'internship-guidance'],
    relatedServicePath: '/internship-guidance',
    relatedServiceCta: 'Get Off-Campus Strategy & Referral Guidance',
    sections: [
      {
        heading: 'How to Compete Off-Campus Without a Big College Tag',
        paragraphs: [
          'Off-campus hiring cares far more about proof of work than college brand. A live deployed product with clean architecture, strong Blind 75 fluency, and concise outreach consistently opens doors at startups and product companies.',
        ],
        bullets: [
          'Ship 2–3 deployed projects solving real problems (avoid bare To-Do or calculator clones).',
          'Keep a crisp 1-page single-column PDF resume with clickable GitHub and live demo links.',
          'Apply within the first 24–48 hours of an opening going live on company career pages.',
          'Always attach a short, specific referral note showing why your skills fit the exact role.',
        ],
      },
      {
        heading: 'Short Cold Referral Message Template',
        paragraphs: [
          'Engineers receive dozens of vague "Please refer me" messages every week. Keep yours under 4 sentences and link your strongest proof immediately.',
        ],
        codeBlock: {
          label: 'High-Reply Referral Message',
          lang: 'text',
          code: `Hi [Name], I noticed the [Role Name] intern opening (Job ID: [ID]) at [Company].
I recently built [Project Name] using [Stack] — live demo: [URL] — and have solved 75+ core DSA patterns in [Language].
Here is my 1-page resume: [Link]. Would really appreciate a referral if you think my profile fits!`,
        },
      },
    ],
    faqs: [
      {
        q: 'When should I start applying for summer internships?',
        a: 'Start applying 4–6 months before your target internship start date, as major product companies and fast-growing startups open roles early.',
      },
    ],
  },

  {
    slug: 'campus-to-corporate-roadmap-first-year-to-offer',
    title: 'Campus to Corporate: The Complete Year-by-Year Engineering Roadmap (1st to 4th Year)',
    seoTitle: 'Campus to Corporate Roadmap for Engineering Students (1st–4th Year)',
    description:
      'A clear year-by-year guide mapping exactly what skills, DSA patterns, projects, and internships to prioritize from your first semester to your full-time offer.',
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    readMinutes: 6,
    author: 'Curriculum & Mentorship Team',
    authorCreds: 'IIT Delhi, NITK & NITP Alumni',
    tags: ['roadmap', 'placements', 'mentorship'],
    relatedServicePath: '/project-guidance',
    relatedServiceCta: 'Follow Guided Projects & Semester Roadmaps',
    sections: [
      {
        heading: 'Stop Cramming Everything Into Final Year',
        paragraphs: [
          'Spreading your preparation calmly across college semesters beats panicking two months before placements. Here is the exact milestone breakdown our mentors recommend:',
        ],
        bullets: [
          '1st Year: Master one core language (C++, Java, or Python), Git/GitHub basics, and build 1 tiny deployed web app.',
          '2nd Year: Start Blind 75 pattern practice (Arrays, Two Pointers, Sliding Window, Linked Lists, Trees) and ship 1 full-stack project.',
          '3rd Year: Complete Graphs & DP, earn a verified internship certificate backed by a real project, pass an ATS resume review, and apply aggressively for summer internships.',
          '4th Year: Polish system basics (OS, DBMS, CN), run 2–3 mock interviews, and convert internship offers or off-campus interviews into full-time SDE roles.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is it too late if I am already in 3rd or 4th year?',
        a: 'Not at all. With a disciplined 8–12 week focus on Blind 75 patterns, 2 strong deployed projects, and mock interviews, you can still land quality internships and entry-level roles.',
      },
    ],
  },

  {
    slug: 'why-pattern-based-dsa-beats-random-grinding',
    title: 'Why Pattern-Based DSA Beats Random 500-Question Grinding for Tech Placements',
    seoTitle: 'Pattern-Based DSA vs Random Grinding for Coding Interviews',
    description:
      'Learn why mastering 18 repeatable DSA patterns across Blind 75 helps you solve unseen interview questions faster than memorizing hundreds of random solutions.',
    publishedAt: '2026-12-25',
    updatedAt: '2026-12-25',
    readMinutes: 5,
    author: 'DSA Curriculum Team',
    authorCreds: 'Ex-Google, Visa & Jio Engineers',
    tags: ['dsa', 'blind-75', 'coding-interview'],
    relatedServicePath: '/practice',
    relatedServiceCta: 'Practice All 18 Patterns in the Blind 75 IDE',
    sections: [
      {
        heading: 'The Trap of High Question Counts',
        paragraphs: [
          'Solving 500 scattered easy/medium questions without tracking the underlying pattern creates a false sense of progress. Under interview pressure, students recognize the problem looks familiar—yet still blank on the transition.',
        ],
        bullets: [
          'Group problems by technique (Sliding Window, Two Heaps, Kahn Topological Sort, Unbounded Knapsack).',
          'For every solved question, write down the 1-line trigger that tells you when to use that pattern.',
          'Re-solve tricky patterns from a blank editor 7 days later without peeking at hints.',
          'Track Red → Green mastery across the Blind 75 sheet so weak categories stand out instantly.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which language is best for DSA interviews?',
        a: 'C++, Java, and Python are all widely accepted. Pick the one you can write cleanly without syntax friction—our Practice Lab supports C++, C, Java, and Python with instant judging.',
      },
    ],
  },
];

export const ALL_ARTICLE_TAGS = Array.from(new Set(SEO_ARTICLES.flatMap((a) => a.tags)));

export function getArticleBySlug(slug: string): SeoArticle | undefined {
  return SEO_ARTICLES.find((a) => a.slug === slug);
}
