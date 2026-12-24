import React, { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronRight, ShieldCheck } from 'lucide-react';
import type { AppPage } from '../types';
import { SERVICE_PAGES } from '../data/seo/servicePages';
import { SITE_CONFIG } from '../config/site';
import {
  SeoHead,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '../components/seo/SeoHead';

interface ServiceLandingPageProps {
  slug: string;
  onNavigate: (page: AppPage) => void;
}

const PATH_TO_PAGE: Record<string, { page: AppPage; label: string; desc: string }> = {
  '/internship-certificates': {
    page: 'internship-certificates',
    label: 'Internship Certificates',
    desc: 'Verifiable certificates & performance-based LORs.',
  },
  '/internship-guidance': {
    page: 'internship-guidance',
    label: 'Internship Guidance',
    desc: '1-on-1 roadmaps by Google, Visa & Jio engineers.',
  },
  '/mock-interviews': {
    page: 'mock-interviews',
    label: 'Mock Interviews',
    desc: 'Live DSA, project grill & HR calibration rounds.',
  },
  '/resume-review': {
    page: 'resume-review',
    label: 'Resume Review',
    desc: 'ATS audit and line-by-line engineer rewrites.',
  },
  '/project-guidance': {
    page: 'project-guidance',
    label: 'Project Guidance',
    desc: 'Ship production-grade projects with code reviews.',
  },
  '/courses': {
    page: 'courses',
    label: 'VOD Courses',
    desc: 'Self-paced software engineering & DSA tracks.',
  },
  '/practice': {
    page: 'practice',
    label: 'Blind 75 Practice Lab',
    desc: 'Solve 75 DSA problems in C++, C, Java & Python.',
  },
  '/practice/blind75': {
    page: 'practice',
    label: 'Blind 75 Practice Lab',
    desc: 'Solve 75 DSA problems in C++, C, Java & Python.',
  },
};

export const ServiceLandingPage: React.FC<ServiceLandingPageProps> = ({
  slug,
  onNavigate,
}) => {
  const page = SERVICE_PAGES[slug];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  if (!page) return null;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': page.slug === 'courses' ? 'Course' : 'Service',
    name: page.navLabel,
    description: page.seoDescription,
    provider: {
      '@type': 'EducationalOrganization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    areaServed: 'IN',
  };

  return (
    <article className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <SeoHead
        title={page.seoTitle}
        description={page.seoDescription}
        path={page.path}
        keywords={page.keywords}
        schemas={[
          serviceSchema,
          buildFaqSchema(page.faqs),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: page.navLabel, path: page.path },
          ]),
        ]}
      />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="text-xs font-sans text-ink-muted flex items-center gap-2">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="hover:text-ink underline underline-offset-2 cursor-pointer"
        >
          Home
        </button>
        <span>/</span>
        <span className="font-semibold text-ink">{page.navLabel}</span>
      </nav>

      {/* Trust Bar */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#00D26A] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] text-xs font-black uppercase tracking-wide text-[#111111]">
        <ShieldCheck className="w-4 h-4 shrink-0" />
        <span>Mentors from Google, Visa & Jio | Alumni of IIT Delhi, NITK & NITP</span>
      </div>

      {/* Comicsy Hero */}
      <header className="comic-halftone-bg border-[3px] border-[#111111] shadow-[6px_6px_0px_#111111] p-6 sm:p-10 space-y-5">
        <span className="inline-block comic-badge-red px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider">
          {page.badge}
        </span>
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#111111] leading-tight text-balance">
          {page.h1}
        </h1>
        <p className="font-sans text-base sm:text-lg text-ink-muted max-w-3xl leading-relaxed">
          {page.subheadline}
        </p>
        <p className="text-xs font-black uppercase tracking-wider text-[#111111]">
          {page.priceHighlight}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="https://payments.cashfree.com/forms/addstill.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-black uppercase bg-[#28aa0d] text-white border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] hover:brightness-105 transition"
          >
            Reserve Seat — {page.recommendedTier}
            <ArrowRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-black uppercase bg-white text-[#111111] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] hover:bg-[#FFE600] cursor-pointer transition"
          >
            Compare All INR Plans
          </button>
        </div>
      </header>

      {/* 2x2 Deliverables Grid */}
      <section className="space-y-4">
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111111]">
          What You Get
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {page.deliverables.map((item, idx) => (
            <div
              key={item.title}
              className="bg-white border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] p-5 space-y-2"
            >
              <span className="inline-block px-2 py-0.5 text-[11px] font-black bg-[#FFE600] border-2 border-[#111111]">
                0{idx + 1}
              </span>
              <h3 className="font-editorial text-xl font-bold text-[#111111]">
                {item.title}
              </h3>
              <p className="text-sm font-sans text-ink-muted leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="space-y-4">
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#111111]">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {page.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="bg-white border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left font-editorial text-lg font-bold text-[#111111] cursor-pointer hover:bg-[#FEF3C7]"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronDown className="w-5 h-5 shrink-0" />
                  ) : (
                    <ChevronRight className="w-5 h-5 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <p className="px-5 pb-4 text-sm font-sans text-ink-muted leading-relaxed border-t-2 border-[#111111] pt-3">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Explore Related Programs */}
      <section className="space-y-4 pt-2">
        <h2 className="font-editorial text-2xl font-bold text-[#111111]">
          Explore Related Programs
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {page.relatedPaths.map((p) => {
            const meta = PATH_TO_PAGE[p];
            if (!meta) return null;
            return (
              <button
                key={p}
                type="button"
                onClick={() => onNavigate(meta.page)}
                className="text-left p-4 bg-[#FFFDF7] border-[3px] border-[#111111] shadow-[4px_4px_0px_#111111] hover:bg-[#FFE600] cursor-pointer transition space-y-1"
              >
                <p className="font-editorial text-lg font-bold text-[#111111]">{meta.label}</p>
                <p className="text-xs font-sans text-ink-muted">{meta.desc}</p>
              </button>
            );
          })}
        </div>
      </section>
    </article>
  );
};
