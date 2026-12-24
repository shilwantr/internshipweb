import React, { useMemo, useState } from 'react';
import { ArrowRight, Clock, Search } from 'lucide-react';
import { ALL_ARTICLE_TAGS, SEO_ARTICLES } from '../data/articles/articlesData';
import { SeoHead } from '../components/seo/SeoHead';

interface ArticlesIndexPageProps {
  activeTag?: string | null;
  onOpenArticle: (slug: string) => void;
  onSelectTag: (tag: string | null) => void;
}

export const ArticlesIndexPage: React.FC<ArticlesIndexPageProps> = ({
  activeTag = null,
  onOpenArticle,
  onSelectTag,
}) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SEO_ARTICLES.filter((a) => {
      if (activeTag && !a.tags.includes(activeTag)) return false;
      if (
        q &&
        !`${a.title} ${a.description} ${a.tags.join(' ')}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeTag, query]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <SeoHead
        title={
          activeTag
            ? `Articles tagged #${activeTag} — Internship & DSA Guides`
            : 'Career Guides, Resume Checklists & Blind 75 Roadmaps'
        }
        description="Practical engineering guides on verified internship certificates, ATS resume reviews, Blind 75 DSA patterns, and mock interview preparation."
        path={activeTag ? `/articles/tag/${activeTag}` : '/articles'}
      />

      <header className="comic-halftone-bg border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] p-6 sm:p-8 space-y-3">
        <span className="inline-block comic-badge-red px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider">
          {activeTag ? `TAG: #${activeTag}` : 'EDITORIAL GUIDES'}
        </span>
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#111111]">
          {activeTag ? `Guides on #${activeTag}` : 'Internship, Resume & DSA Guides'}
        </h1>
        <p className="font-sans text-sm sm:text-base text-ink-muted max-w-2xl">
          Actionable playbooks written by engineers from Google, Visa & Jio (IIT Delhi, NITK & NITP alumni).
        </p>
      </header>

      {/* Search + Tag Pills */}
      <div className="space-y-4">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#111111] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides, topics, templates..."
            className="w-full pl-9 pr-3 py-2.5 border-[3px] border-[#111111] shadow-[3px_3px_0px_#111111] bg-white text-sm font-sans text-[#111111]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectTag(null)}
            className={`px-3 py-1 text-xs font-black uppercase border-2 border-[#111111] cursor-pointer ${
              !activeTag ? 'bg-[#111111] text-white' : 'bg-white text-[#111111] hover:bg-[#FFE600]'
            }`}
          >
            All ({SEO_ARTICLES.length})
          </button>
          {ALL_ARTICLE_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onSelectTag(tag)}
              className={`px-3 py-1 text-xs font-bold border-2 border-[#111111] cursor-pointer ${
                activeTag === tag
                  ? 'bg-[#FFE600] text-[#111111] shadow-[2px_2px_0px_#111111]'
                  : 'bg-white text-[#111111] hover:bg-[#FEF3C7]'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((article) => (
          <article
            key={article.slug}
            className="bg-white border-[3px] border-[#111111] shadow-[5px_5px_0px_#111111] p-6 flex flex-col justify-between gap-5 hover:bg-[#FFFDF7] transition"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[10px] font-black uppercase bg-[#FFE600] border-2 border-[#111111]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-ink-muted font-sans">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readMinutes} min read
                </span>
              </div>

              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#111111] leading-snug">
                {article.title}
              </h2>
              <p className="text-sm font-sans text-ink-muted leading-relaxed">
                {article.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenArticle(article.slug)}
              className="inline-flex items-center gap-1.5 text-sm font-black uppercase text-[#111111] hover:text-comic-red cursor-pointer self-start"
            >
              Read Guide
              <ArrowRight className="w-4 h-4" />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};
