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
];

export const ALL_ARTICLE_TAGS = Array.from(new Set(SEO_ARTICLES.flatMap((a) => a.tags)));

export function getArticleBySlug(slug: string): SeoArticle | undefined {
  return SEO_ARTICLES.find((a) => a.slug === slug);
}
