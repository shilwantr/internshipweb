export interface ServicePageData {
  slug: string;
  path: string;
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  badge: string;
  h1: string;
  subheadline: string;
  priceHighlight: string;
  recommendedTier: 'Lite (₹499)' | 'Pro (₹999)' | 'Pro Max (₹1999)';
  cashfreeFormSlug: 'lite-499' | 'pro-999' | 'pro-max-1999';
  deliverables: { title: string; detail: string }[];
  faqs: { q: string; a: string }[];
  relatedPaths: string[];
}

export const SERVICE_PAGES: Record<string, ServicePageData> = {
  'internship-certificates': {
    slug: 'internship-certificates',
    path: '/internship-certificates',
    navLabel: 'Internship Certificates',
    seoTitle: 'Verified Tech Internship & Project Certificates for College Students',
    seoDescription:
      'Earn verifiable tech internship certificates and performance-based LORs by shipping real-world software projects reviewed by Google, Visa & Jio engineers. Plans from ₹499.',
    keywords: [
      'verified internship certificate',
      'online tech internship with certificate',
      'college internship certificate india',
      'software engineering internship certificate',
      'project based internship',
    ],
    badge: 'VERIFIED CREDENTIALS',
    h1: 'Verified Internship Certificates Backed by Real Code',
    subheadline:
      'Complete an industry-grade project designed by engineers from Google, Visa & Jio and graduate with a recruiter-verifiable internship certificate and optional Letter of Recommendation.',
    priceHighlight: 'Included in Lite (₹499), Pro (₹999) & Pro Max (₹1999)',
    recommendedTier: 'Lite (₹499)',
    cashfreeFormSlug: 'lite-499',
    deliverables: [
      { title: 'Unique Verification ID', detail: 'Every certificate carries a unique ID employers and colleges can verify online.' },
      { title: 'Real GitHub Project Proof', detail: 'Backed by an actual deployed project repository—never an empty participation PDF.' },
      { title: 'Performance-Based LOR', detail: 'Pro Max interns who deliver strong project milestones earn a mentor-signed Letter of Recommendation.' },
      { title: 'College Credit Friendly', detail: 'Structured duration and milestone summaries suitable for B.Tech / BCA / MCA academic submissions.' },
    ],
    faqs: [
      {
        q: 'Are these internship certificates valid for college credit and LinkedIn?',
        a: 'Yes. Every certificate lists your project domain, completion milestones, and a unique verification ID suitable for college submissions, resumes, and LinkedIn Licenses & Certifications.',
      },
      {
        q: 'Do I have to submit a working project to get the certificate?',
        a: 'Yes. You receive step-by-step guidance and templates, and your certificate is issued once you submit your working project so recruiters trust its credibility.',
      },
    ],
    relatedPaths: ['/project-guidance', '/internship-guidance', '/resume-review'],
  },

  'internship-guidance': {
    slug: 'internship-guidance',
    path: '/internship-guidance',
    navLabel: 'Internship Guidance',
    seoTitle: '1-on-1 Tech Internship Guidance by Google, Visa & Jio Engineers',
    seoDescription:
      'Get personal 1-on-1 internship mentorship, off-campus application strategy, and prep roadmaps from IIT Delhi, NITK & NITP alumni working at Google, Visa, and Jio.',
    keywords: [
      'internship guidance india',
      '1 on 1 tech mentorship',
      'off campus internship preparation',
      'google engineer mentorship',
      'iit nit internship guidance',
    ],
    badge: '1-ON-1 MENTORSHIP',
    h1: '1-on-1 Internship Guidance From Engineers Who Cracked It',
    subheadline:
      'Stop guessing which skills matter. Work directly with IIT Delhi, NITK & NITP alumni who have worked at Google, Visa, and Jio to build a targeted internship and placement roadmap.',
    priceHighlight: 'Group Guidance in Pro (₹999) • Direct 1-on-1 in Pro Max (₹1999)',
    recommendedTier: 'Pro Max (₹1999)',
    cashfreeFormSlug: 'pro-max-1999',
    deliverables: [
      { title: 'Personalized 8-Week Roadmap', detail: 'Custom weekly split across DSA patterns, core CS fundamentals, and portfolio projects.' },
      { title: 'Off-Campus Outreach Playbook', detail: 'How to find openings early, request referrals cleanly, and convert cold applications.' },
      { title: 'Direct Doubt Resolution', detail: 'Ask career, domain selection, and technical questions directly to working senior engineers.' },
      { title: 'Blind 75 Pattern Mastery', detail: 'Structured practice path using our built-in C++, C, Java & Python Blind 75 judge.' },
    ],
    faqs: [
      {
        q: 'Who are the mentors conducting the guidance sessions?',
        a: 'All sessions are led by industry software engineers with experience at Google, Visa, and Jio, and alumni from IIT Delhi, NITK Surathkal, and NIT Patna.',
      },
      {
        q: 'Is this useful for 2nd and 3rd year college students?',
        a: 'Yes—starting in 2nd or 3rd year gives you enough runway to complete strong projects, master Blind 75 patterns, and polish your resume before summer internship drives.',
      },
    ],
    relatedPaths: ['/mock-interviews', '/resume-review', '/practice'],
  },

  'mock-interviews': {
    slug: 'mock-interviews',
    path: '/mock-interviews',
    navLabel: 'Mock Interviews',
    seoTitle: '1-on-1 Technical & HR Mock Interview Prep by Industry Engineers',
    seoDescription:
      'Practice realistic DSA, project deep-dive, and HR mock interviews with engineers from Google, Visa & Jio. Get detailed scorecards and actionable feedback.',
    keywords: [
      'mock interview prep india',
      '1 on 1 coding mock interview',
      'dsa mock interview fresher',
      'technical mock interview google engineers',
      'placement interview practice',
    ],
    badge: 'INTERVIEW READY',
    h1: 'Realistic Technical & HR Mock Interviews Before the Real Day',
    subheadline:
      'Simulate real SDE internship and placement rounds with engineers from Google, Visa & Jio—complete with live coding drills, project cross-questioning, and a line-by-line scorecard.',
    priceHighlight: 'Included in Pro Max (₹1999)',
    recommendedTier: 'Pro Max (₹1999)',
    cashfreeFormSlug: 'pro-max-1999',
    deliverables: [
      { title: 'Live DSA Problem-Solving Round', detail: 'Practice communicating brute-force to optimal approaches under real 45-minute time pressure.' },
      { title: 'Resume & Project Grill', detail: 'Handle deep follow-ups on architecture, database choices, edge cases, and trade-offs.' },
      { title: 'HR & Behavioral Calibration', detail: 'Tighten your intro, conflict stories, and role motivation using structured STAR answers.' },
      { title: 'Written Improvement Scorecard', detail: 'Walk away with exact weak spots to fix before your next company test or interview.' },
    ],
    faqs: [
      {
        q: 'Which languages can I use during the technical mock interview?',
        a: 'You can interview in C++, Java, Python, or C—and practice all 75 core interview patterns right inside our browser IDE beforehand.',
      },
    ],
    relatedPaths: ['/practice', '/resume-review', '/internship-guidance'],
  },

  'resume-review': {
    slug: 'resume-review',
    path: '/resume-review',
    navLabel: 'Resume Review',
    seoTitle: 'ATS Resume Review & Engineer Screening for Tech Internships',
    seoDescription:
      'Get your student resume screened and rewritten with line-by-line feedback from Google, Visa & Jio engineers so you clear ATS filters and recruiter shortlists.',
    keywords: [
      'tech resume review india',
      'ats resume screening students',
      'software internship resume review',
      'fresher resume feedback engineers',
    ],
    badge: 'BEAT THE SHORTLIST',
    h1: 'ATS Resume Screening & Line-by-Line Engineer Review',
    subheadline:
      'Most student resumes get rejected in 10 seconds due to weak project bullets and poor formatting. Get yours screened by engineers who review real hiring pipelines.',
    priceHighlight: 'Included in Pro (₹999) & Pro Max (₹1999)',
    recommendedTier: 'Pro (₹999)',
    cashfreeFormSlug: 'pro-999',
    deliverables: [
      { title: 'ATS Keyword & Format Audit', detail: 'Single-column, parser-safe layout that passes automated screening without broken columns.' },
      { title: 'Impact-Driven Bullet Rewrites', detail: 'Turn vague descriptions into quantified engineering outcomes (latency, scale, architecture).' },
      { title: 'GitHub & Live Link Check', detail: 'Ensure your pinned repos, READMEs, and deployed demos hold up when an interviewer clicks them.' },
      { title: 'Role-Specific Tailoring', detail: 'Align keywords cleanly for SDE, Frontend, Backend, Full-Stack, or Data internship tracks.' },
    ],
    faqs: [
      {
        q: 'How fast do I receive my resume review?',
        a: 'You receive annotated feedback and concrete bullet rewrites within 48–72 hours of submitting your draft, plus a follow-up check after you apply edits.',
      },
    ],
    relatedPaths: ['/mock-interviews', '/project-guidance', '/internship-guidance'],
  },

  'project-guidance': {
    slug: 'project-guidance',
    path: '/project-guidance',
    navLabel: 'Project Guidance',
    seoTitle: 'Guided Real-World Software Projects & Code Reviews for Interns',
    seoDescription:
      'Build production-ready web, backend, and full-stack projects with architecture guidance, debugging help, and code reviews from IIT Delhi, NITK & NITP mentors.',
    keywords: [
      'internship project guidance',
      'guided software engineering projects',
      'resume worthy coding projects',
      'code review mentorship india',
    ],
    badge: 'SHIP REAL SOFTWARE',
    h1: 'Build Resume-Worthy Projects With Real Code Reviews',
    subheadline:
      'Skip overused clone tutorials. Design, code, and deploy a real production project with milestone check-ins, architecture teaching, and debugging support from working engineers.',
    priceHighlight: 'Included in Pro (₹999) & Dedicated 1-on-1 in Pro Max (₹1999)',
    recommendedTier: 'Pro (₹999)',
    cashfreeFormSlug: 'pro-999',
    deliverables: [
      { title: 'Industry Problem Statements', detail: 'Pick from curated full-stack, backend API, or system utility specs built like real sprint tickets.' },
      { title: 'Architecture & DB Reviews', detail: 'Learn clean schema design, API contracts, auth, and deployment on Vercel / Linux VPS.' },
      { title: 'PR-Style Code Feedback', detail: 'Get practical feedback on code cleanliness, edge-case handling, and performance.' },
      { title: 'Interview Pitch Preparation', detail: 'Document trade-offs and metrics so you can explain every line confidently in interviews.' },
    ],
    faqs: [
      {
        q: 'Can I add the guided internship project to my GitHub and resume?',
        a: 'Yes—you own your repository and live deployment, and we help you write strong README docs and resume bullet points around it.',
      },
    ],
    relatedPaths: ['/internship-certificates', '/resume-review', '/courses'],
  },

  courses: {
    slug: 'courses',
    path: '/courses',
    navLabel: 'VOD Courses',
    seoTitle: 'Video-on-Demand Tech & DSA Courses With Internship Certificates',
    seoDescription:
      'Self-paced video-on-demand software engineering, web development, and DSA courses paired with hands-on internship projects. Start from ₹499.',
    keywords: [
      'video on demand coding courses india',
      'dsa course with certificate',
      'web development internship course',
      'affordable tech courses 499',
    ],
    badge: 'SELF-PACED VOD',
    h1: 'Practical Video-on-Demand Courses Built for Internships',
    subheadline:
      'Learn on your own schedule with focused, zero-fluff engineering courses—then immediately apply what you learn to your guided internship project and Blind 75 practice.',
    priceHighlight: '1 Course in Lite (₹499) • 2 in Pro (₹999) • All-Access in Pro Max (₹1999)',
    recommendedTier: 'Pro (₹999)',
    cashfreeFormSlug: 'pro-999',
    deliverables: [
      { title: 'Choose Your Domain Track', detail: 'Pick from Full-Stack Web Dev, Backend Engineering, DSA & Problem Solving, or Core CS Interview Prep.' },
      { title: 'Watch Anytime, Anywhere', detail: 'Structured bite-sized modules designed to fit around college classes and semester exams.' },
      { title: 'Hands-On Practice Included', detail: 'Paired directly with our Blind 75 C++/C/Java/Python judge and real project milestones.' },
      { title: 'Course + Internship Certificates', detail: 'Graduate with verified credentials covering both your coursework and shipped project.' },
    ],
    faqs: [
      {
        q: 'Can I upgrade from Lite (1 course) to Pro or Pro Max later?',
        a: 'Yes, students can upgrade tiers at any point to unlock additional course tracks, resume reviews, and 1-on-1 mock interviews.',
      },
    ],
    relatedPaths: ['/internship-certificates', '/project-guidance', '/practice'],
  },
};

export const SERVICE_PAGE_SLUGS = Object.keys(SERVICE_PAGES);
