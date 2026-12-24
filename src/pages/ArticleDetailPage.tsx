import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight, Clock, ShieldCheck } from 'lucide-react';
import { SEO_ARTICLES, type SeoArticle } from '../data/articles/articlesData';
import type { AppPage } from '../types';
import { SITE_CONFIG } from '../config/site';
import {
  SeoHead,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '../components/seo/SeoHead';

interface ArticleDetailPageProps {
  article: SeoArticle;
  onBack: () => void;
  onSelectTag: (tag: string) => void;
  onOpenArticle: (slug: string) => void;
  onNavigate: (page: AppPage) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  article,
  onBack,
  onSelectTag,
  onOpenArticle,
  onNavigate,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const related = SEO_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      '@type': 'Organization',
      name: article.author,
    },
    publisher: {
      '@type': 'EducationalOrganization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };

  const targetPage = article.relatedServicePath.replace(/^\//, '') as AppPage;

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      <SeoHead
        title={article.seoTitle}
        description={article.description}
        path={`/articles/${article.slug}`}
        ogType="article"
        publishedTime={article.publishedAt}
        modifiedTime={article.updatedAt}
        keywords={article.tags}
        schemas={[
          articleSchema,
          buildFaqSchema(article.faqs),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Articles', path: '/articles' },
            { name: article.title, path: `/articles/${article.slug}` },
          ]),
        ]}
      />

      {/* Breadcrumbs */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black uppercase bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#FFE600] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        All Guides
      </button>

      {/* Header */}
      <header className="space-y-4 border-b-[3px] border-[#111111] pb-6">
        <div className="flex flex-wrap items-center gap-2">
          {article.tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onSelectTag(tag)}
              className="px-2.5 py-0.5 text-xs font-bold bg-[#FFE600] border-2 border-[#111111] cursor-pointer hover:bg-[#ffd800]"
            >
              #{tag}
            </button>
          ))}
          <span className="inline-flex items-center gap-1 text-xs font-sans text-ink-muted ml-1">
            <Clock className="w-3.5 h-3.5" />
            {article.readMinutes} min read
          </span>
        </div>

        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#111111] leading-tight">
          {article.title}
        </h1>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#D9FDE5] border-2 border-[#111111] text-xs font-bold text-[#111111]">
          <ShieldCheck className="w-4 h-4 text-[#1c7a09] shrink-0" />
          <span>
            {article.author} · {article.authorCreds}
          </span>
        </div>
      </header>

      {/* Body Sections */}
      <div className="space-y-8">
        {article.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111111]">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="text-base font-sans text-ink/90 leading-relaxed">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base font-sans text-ink/90">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {section.codeBlock && (
              <div className="bg-[#16161E] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] overflow-hidden mt-4">
                <div className="px-4 py-2 bg-[#222230] border-b border-white/15 text-xs font-sans font-bold text-[#FFE600]">
                  {section.codeBlock.label}
                </div>
                <pre className="p-4 text-xs sm:text-sm font-mono text-[#F4F4F8] overflow-x-auto whitespace-pre-wrap">
                  {section.codeBlock.code}
                </pre>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Mentor / Service CTA Banner */}
      <div className="p-6 bg-[#FFE600] border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-black uppercase tracking-wider text-[#111111]">
            Ready to put this into practice?
          </p>
          <p className="font-editorial text-xl sm:text-2xl font-bold text-[#111111]">
            {article.relatedServiceCta}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate(targetPage)}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-black uppercase bg-[#111111] text-white border-2 border-[#111111] cursor-pointer hover:bg-[#FF3B30] transition"
        >
          Open Now
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* FAQs */}
      {article.faqs.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-editorial text-2xl font-bold text-[#111111]">
            Frequently Asked Questions
          </h2>
          {article.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="bg-white border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between px-5 py-3.5 text-left font-editorial text-lg font-bold cursor-pointer"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </button>
                {isOpen && (
                  <p className="px-5 pb-4 pt-2 border-t-2 border-[#111111] text-sm font-sans text-ink-muted">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* Related Articles */}
      <section className="space-y-4 pt-4 border-t-2 border-ink-faint">
        <h2 className="font-editorial text-2xl font-bold text-[#111111]">Related Guides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {related.map((r) => (
            <button
              key={r.slug}
              type="button"
              onClick={() => onOpenArticle(r.slug)}
              className="text-left p-4 bg-white border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] hover:bg-[#FFFDF7] cursor-pointer space-y-1.5"
            >
              <p className="text-[11px] font-bold text-ink-muted">{r.readMinutes} min read</p>
              <p className="font-editorial text-lg font-bold text-[#111111] leading-snug">
                {r.title}
              </p>
            </button>
          ))}
        </div>
      </section>
    </article>
  );
};
