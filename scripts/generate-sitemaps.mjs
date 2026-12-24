import fs from 'fs';
import path from 'path';

const SITE_URL = (process.env.VITE_SITE_URL || 'https://www.addstill.in').replace(/\/$/, '');
const DIST_DIR = path.resolve('dist');
const TODAY = new Date().toISOString().split('T')[0];

function extractSlugs(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf8');
  return [...raw.matchAll(/slug:\s*["']([a-z0-9-]+)["']/g)].map((m) => m[1]);
}

function extractArticleTags(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const raw = fs.readFileSync(filePath, 'utf8');
  const tagSet = new Set();
  for (const m of raw.matchAll(/tags:\s*\[([^\]]+)\]/g)) {
    for (const t of m[1].matchAll(/["']([a-z0-9-]+)["']/g)) {
      tagSet.add(t[1]);
    }
  }
  return Array.from(tagSet);
}

function buildUrlSet(entries) {
  const rows = entries
    .map(
      ({ loc, lastmod = TODAY, changefreq = 'weekly', priority = '0.8' }) => `  <url>
    <loc>${SITE_URL}${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows}
</urlset>
`;
}

function buildSitemapIndex(files) {
  const rows = files
    .map(
      (file) => `  <sitemap>
    <loc>${SITE_URL}/${file}</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows}
</sitemapindex>
`;
}

function run() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ does not exist. Run vite build first.');
  }

  // 1. Core, Service Landing & Policy Pages
  const corePages = [
    { loc: '/', changefreq: 'daily', priority: '1.0' },
    { loc: '/internship-certificates', changefreq: 'weekly', priority: '0.95' },
    { loc: '/internship-guidance', changefreq: 'weekly', priority: '0.95' },
    { loc: '/mock-interviews', changefreq: 'weekly', priority: '0.95' },
    { loc: '/resume-review', changefreq: 'weekly', priority: '0.95' },
    { loc: '/project-guidance', changefreq: 'weekly', priority: '0.9' },
    { loc: '/courses', changefreq: 'weekly', priority: '0.9' },
    { loc: '/articles', changefreq: 'daily', priority: '0.9' },
    { loc: '/guidance', changefreq: 'weekly', priority: '0.9' },
    { loc: '/practice', changefreq: 'weekly', priority: '0.95' },
    { loc: '/projects', changefreq: 'weekly', priority: '0.9' },
    { loc: '/internships', changefreq: 'weekly', priority: '0.95' },
    { loc: '/mentors', changefreq: 'weekly', priority: '0.95' },
    { loc: '/studio', changefreq: 'monthly', priority: '0.7' },
    { loc: '/pricing', changefreq: 'weekly', priority: '0.9' },
    { loc: '/contact', changefreq: 'monthly', priority: '0.6' },
    { loc: '/terms', changefreq: 'monthly', priority: '0.5' },
    { loc: '/refunds', changefreq: 'monthly', priority: '0.5' },
  ];

  // 2. Articles & Tag Archives (automatically picks up src/data/articles/articlesData.ts when added)
  const articlesFile = path.resolve('src/data/articles/articlesData.ts');
  const articleSlugs = extractSlugs(articlesFile);
  const articleTags = extractArticleTags(articlesFile);

  const articleEntries = [
    ...articleSlugs.map((slug) => ({
      loc: `/articles/${slug}`,
      changefreq: 'monthly',
      priority: '0.85',
    })),
    ...articleTags.map((tag) => ({
      loc: `/articles/tag/${tag}`,
      changefreq: 'weekly',
      priority: '0.65',
    })),
  ];

  // 3. All 75 Blind 75 Problem Pages
  const blind75File = path.resolve('src/data/blind75/catalog.ts');
  const blind75Slugs = extractSlugs(blind75File);
  const blind75Entries = blind75Slugs.map((slug) => ({
    loc: `/practice/blind75/${slug}`,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  const allEntries = [...corePages, ...articleEntries, ...blind75Entries];

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-pages.xml'), buildUrlSet(corePages));
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-articles.xml'), buildUrlSet(articleEntries));
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap-blind75.xml'), buildUrlSet(blind75Entries));
  // Write a single flat urlset at /sitemap.xml containing ALL URLs directly
  // so Google Search Console shows the full discovered page count immediately.
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), buildUrlSet(allEntries));

  console.log(`Sitemaps generated in dist/: ${allEntries.length} total URLs in sitemap.xml (plus 3 child sitemaps).`);
}

run();
