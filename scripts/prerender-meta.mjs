import fs from 'fs';
import path from 'path';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://www.addstill.in').replace(/\/$/, '');
const BRAND = 'addstill.in';
const DIST_DIR = path.resolve('dist');
const BASE_HTML = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectMeta(html, { title, description, routePath, ogType = 'website' }) {
  const fullTitle = title.includes(BRAND) ? title : `${title} | ${BRAND}`;
  const canonical = `${SITE_URL}${routePath}`;
  const safeTitle = escapeHtml(fullTitle);
  const safeDesc = escapeHtml(description);

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[^>]*>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(/<link\s+rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`)
    .replace(
      /<meta\s+property="og:type"[^>]*>/i,
      `<meta property="og:type" content="${ogType}" />`
    )
    .replace(
      /<meta\s+property="og:title"[^>]*>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"[^>]*>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(/<meta\s+property="og:url"[^>]*>/i, `<meta property="og:url" content="${canonical}" />`)
    .replace(
      /<meta\s+name="twitter:title"[^>]*>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[^>]*>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );
}

function writeRouteHtml(routePath, meta) {
  const cleanRel = routePath.replace(/^\/+/, '');
  const outDir = cleanRel ? path.join(DIST_DIR, cleanRel) : DIST_DIR;
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), injectMeta(BASE_HTML, { ...meta, routePath }));
}

function extractEntries(filePath, pattern) {
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf8');
  return [...raw.matchAll(pattern)];
}

function run() {
  const staticRoutes = [
    {
      path: '/guidance',
      title: '1st–4th Year UG Career Roadmaps',
      description: 'Structured semester-by-semester guidance roadmaps for undergraduate engineering students.',
    },
    {
      path: '/practice',
      title: 'Blind 75 DSA Practice Lab (C++, C, Java, Python)',
      description: 'Solve all 75 Blind 75 problems across 18 patterns with Darkula & Whitecula Comicsy Monaco Editor and live test-case judging.',
    },
    {
      path: '/projects',
      title: 'Real-World Project Blueprints',
      description: 'Recruiter-ready project blueprints and weekend build squads for UG students.',
    },
    {
      path: '/internships',
      title: 'Curated UG Internships',
      description: 'Curated software, AI/ML, design, and systems internships with prep checklists.',
    },
    {
      path: '/mentors',
      title: '1-on-1 Mentors & Resume Reviews',
      description: 'Book resume reviews, roadmap sessions, and mock interviews with senior engineers.',
    },
    {
      path: '/studio',
      title: 'Comic Thought Lab',
      description: 'Create and export Sunday broadsheet comic strips about campus life.',
    },
    {
      path: '/internship-certificates',
      title: 'Verified Tech Internship & Project Certificates',
      description:
        'Earn verifiable tech internship certificates and LORs by shipping real projects reviewed by Google, Visa & Jio engineers.',
    },
    {
      path: '/internship-guidance',
      title: '1-on-1 Tech Internship Guidance by Google, Visa & Jio Engineers',
      description:
        'Personal internship mentorship and prep roadmaps from IIT Delhi, NITK & NITP alumni working at top tech companies.',
    },
    {
      path: '/mock-interviews',
      title: '1-on-1 Technical & HR Mock Interview Prep',
      description:
        'Practice realistic DSA, project deep-dive, and HR mock interviews with engineers from Google, Visa & Jio.',
    },
    {
      path: '/resume-review',
      title: 'ATS Resume Review & Engineer Screening for Tech Internships',
      description:
        'Get line-by-line ATS resume reviews and bullet rewrites from engineers who screen real hiring pipelines.',
    },
    {
      path: '/project-guidance',
      title: 'Guided Real-World Software Projects & Code Reviews',
      description:
        'Build and deploy resume-worthy full-stack and backend projects with milestone teaching and PR-style code reviews.',
    },
    {
      path: '/courses',
      title: 'Video-on-Demand Tech & DSA Courses With Certificates',
      description:
        'Self-paced video-on-demand software engineering and DSA courses paired with internship projects starting at ₹499.',
    },
    {
      path: '/practice/blind75',
      title: 'Blind 75 DSA Practice Sheet & Interactive C++/C/Java/Python IDE',
      description:
        'Master all 75 Blind 75 DSA patterns—Sliding Window, DP, Graphs, Trees & more—with automated test cases and progress tracking.',
    },
    {
      path: '/articles',
      title: 'Internship, Resume, Mock Interview & DSA Guides',
      description:
        'Actionable engineering career articles written by IIT Delhi, NITK & NITP alumni from Google, Visa, and Jio.',
    },
    {
      path: '/pricing',
      title: 'Programs & Pricing (INR)',
      description: 'Transparent INR pricing for Cohort Seat Reservations, 1:1 Resume Reviews, and Placement Readiness Passes.',
    },
    {
      path: '/contact',
      title: 'Contact Us',
      description: 'Contact The UG Backpage (addstill.in) support team at royshilwant@gmail.com or +91 9680338852.',
    },
    {
      path: '/terms',
      title: 'Terms & Conditions',
      description: 'Terms and conditions for using The UG Backpage (addstill.in).',
    },
    {
      path: '/refunds',
      title: 'Refunds & Cancellations',
      description: 'Cancellation windows and refund timelines for INR payments made via Cashfree.',
    },
  ];

  for (const r of staticRoutes) {
    writeRouteHtml(r.path, r);
  }

  // Prerender meta HTML for every article (supports single or double quotes)
  const articleFile = path.resolve('src/data/articles/articlesData.ts');
  const articleMatches = extractEntries(
    articleFile,
    /slug:\s*["']([a-z0-9-]+)["'][\s\S]*?seoTitle:\s*["']([^"']+)["'][\s\S]*?description:\s*\n?\s*["']([^"']+)["']/g
  );
  for (const [, slug, seoTitle, description] of articleMatches) {
    writeRouteHtml(`/articles/${slug}`, {
      title: seoTitle,
      description,
      ogType: 'article',
    });
  }

  // Prerender meta HTML for all 75 Blind 75 problems (supports single or double quotes)
  const catalogFile = path.resolve('src/data/blind75/catalog.ts');
  const problemMatches = extractEntries(
    catalogFile,
    /slug:\s*['"]([a-z0-9-]+)['"],\s*title:\s*['"]([^'"]+)['"],\s*category:\s*['"]([^'"]+)['"],\s*patternTag:\s*(?:'([^']+)'|"([^"]+)"),\s*difficulty:\s*['"]([^'"]+)['"]/g
  );
  for (const [, slug, title, category, patSingle, patDouble, difficulty] of problemMatches) {
    const patternTag = patSingle || patDouble || '';
    writeRouteHtml(`/practice/blind75/${slug}`, {
      title: `${title} (${category}) — Blind 75 Practice IDE`,
      description: `Solve ${title} (${difficulty}, ${patternTag}) in C++, C, Java, or Python with automated test cases and instant Red-to-Green progress tracking.`,
    });
  }

  console.log(
    `Prerendered static SEO HTML shells: ${staticRoutes.length} core + ${articleMatches.length} articles + ${problemMatches.length} Blind 75 pages.`
  );
}

run();
