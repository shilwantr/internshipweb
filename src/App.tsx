import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import type { AppPage, CohortProfile, MentorBooking, ProjectBlueprint } from './types';
import {
  SEED_INTERNSHIPS,
  SEED_MENTORS,
  SEED_PROJECTS,
  SEED_ROADMAPS,
} from './data/seedData';
import { MARGIN_SECRETS } from './data/broadsheetData';
import { NewspaperHeader } from './components/ui/NewspaperHeader';
import { ComicButton } from './components/ui/ComicButton';
import { SpeechBubble } from './components/ui/SpeechBubble';
import { EditorialDivider } from './components/ui/EditorialDivider';
import { InkDrawLine } from './components/ui/MotionWrappers';
import { MarginSecretsModal, MarginSecretTrigger } from './components/ui/MarginSecretTrigger';
import { ComicDoodle } from './components/characters/ComicDoodles';
import { ProtagonistKid } from './components/characters/ProtagonistStages';
import { ScrollJourney } from './components/ScrollJourney';
import { NewspaperFeatureGrid } from './components/NewspaperFeatureGrid';
import { RedPenMakeoverDesk } from './components/RedPenMakeoverDesk';
import { OpportunityTabs } from './components/OpportunityTabs';
import { ArchetypeQuizSection } from './components/ArchetypeQuizSection';
import { BackpageCuriosityCorner } from './components/BackpageCuriosityCorner';
import { CampusQuotesSection } from './components/CampusQuotesSection';
import { NewspaperFooter } from './components/NewspaperFooter';
import { ProjectBlueprintModal } from './components/modals/ProjectBlueprintModal';
import { JoinCohortModal } from './components/modals/JoinCohortModal';
import { AuthModal } from './components/modals/AuthModal';
import { GuidancePage } from './pages/GuidancePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { InternshipsPage } from './pages/InternshipsPage';
import { MentorsPage } from './pages/MentorsPage';
import { ComicStudioPage } from './pages/ComicStudioPage';
import { ContactPage, PricingPage, RefundsPage, TermsPage } from './pages/PolicyPages';
import { PracticePage } from './pages/PracticePage';
import { ServiceLandingPage } from './pages/ServiceLandingPage';
import { ArticlesIndexPage } from './pages/ArticlesIndexPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { getArticleBySlug } from './data/articles/articlesData';
import { SERVICE_PAGE_SLUGS } from './data/seo/servicePages';
import { SeoHead, buildOrganizationSchema } from './components/seo/SeoHead';
import { SITE_CONFIG } from './config/site';

const PATH_TO_APP_PAGE: Record<string, AppPage> = {
  '/': 'home',
  '/guidance': 'guidance',
  '/practice': 'practice',
  '/practice/blind75': 'practice',
  '/projects': 'projects',
  '/internships': 'internships',
  '/mentors': 'mentors',
  '/studio': 'studio',
  '/pricing': 'pricing',
  '/contact': 'contact',
  '/terms': 'terms',
  '/refunds': 'refunds',
  '/internship-certificates': 'internship-certificates',
  '/internship-guidance': 'internship-guidance',
  '/mock-interviews': 'mock-interviews',
  '/resume-review': 'resume-review',
  '/project-guidance': 'project-guidance',
  '/courses': 'courses',
  '/articles': 'articles',
};

function getInitialPageFromUrl(): AppPage {
  if (typeof window === 'undefined') return 'home';
  const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (cleanPath.startsWith('/articles/')) return 'articles';
  if (cleanPath.startsWith('/practice/blind75')) return 'practice';
  return PATH_TO_APP_PAGE[cleanPath] || 'home';
}

function getInitialArticleRoute(): { slug: string | null; tag: string | null } {
  if (typeof window === 'undefined') return { slug: null, tag: null };
  const cleanPath = window.location.pathname.replace(/\/+$/, '');
  if (cleanPath.startsWith('/articles/tag/')) {
    return { slug: null, tag: cleanPath.slice('/articles/tag/'.length) };
  }
  if (cleanPath.startsWith('/articles/')) {
    return { slug: cleanPath.slice('/articles/'.length), tag: null };
  }
  return { slug: null, tag: null };
}
import type { ComicStripConfig, SavedComicStrip } from './utils/comicStudioLogic';
import { recordDiscoveredSecret, type ArchetypeId } from './utils/broadsheetLogic';
import { soundEngine } from './utils/soundEngine';

const STORAGE_KEY = 'ug_backpage_state_v1';

interface PersistedState {
  bookmarkedProjects: string[];
  joinedSquads: string[];
  savedInternships: string[];
  appliedInternships: string[];
  completedRoadmapTasks: string[];
  mentorBookings: MentorBooking[];
  savedStrips: SavedComicStrip[];
  cohortProfile: CohortProfile | null;
  footerEmail: string | null;
  archetypeResultId: ArchetypeId | null;
  pollVotes: Record<string, string>;
  discoveredSecrets: string[];
}

const DEFAULT_STATE: PersistedState = {
  bookmarkedProjects: [],
  joinedSquads: [],
  savedInternships: [],
  appliedInternships: [],
  completedRoadmapTasks: ['y1-git'],
  mentorBookings: [],
  savedStrips: [],
  cohortProfile: null,
  footerEmail: null,
  archetypeResultId: null,
  pollVotes: {},
  discoveredSecrets: [],
};

function loadPersistedState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      pollVotes: parsed.pollVotes ?? {},
      discoveredSecrets: parsed.discoveredSecrets ?? [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>(() => getInitialPageFromUrl());
  const [articleSlug, setArticleSlug] = useState<string | null>(() => getInitialArticleRoute().slug);
  const [articleTag, setArticleTag] = useState<string | null>(() => getInitialArticleRoute().tag);
  const [state, setState] = useState<PersistedState>(() => loadPersistedState());
  const [selectedBlueprint, setSelectedBlueprint] = useState<ProjectBlueprint | null>(null);
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [secretsModalOpen, setSecretsModalOpen] = useState(false);
  const [incomingStudioPreset, setIncomingStudioPreset] = useState<ComicStripConfig | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted preview frames.
    }
  }, [state]);

  // Unlock Web Audio context smoothly on first user gesture so scroll transitions sound snappy immediately
  useEffect(() => {
    const unlockOnce = () => {
      soundEngine.unlock();
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
      window.removeEventListener('touchstart', unlockOnce);
    };
    window.addEventListener('pointerdown', unlockOnce, { passive: true });
    window.addEventListener('keydown', unlockOnce, { passive: true });
    window.addEventListener('touchstart', unlockOnce, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
      window.removeEventListener('touchstart', unlockOnce);
    };
  }, []);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
  };

  const scrollToJourney = () => {
    const el = document.getElementById('journey');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (page: AppPage, shouldScrollToJourney?: boolean) => {
    if (page === 'home' && shouldScrollToJourney) {
      if (activePage !== 'home') {
        setActivePage('home');
        window.setTimeout(scrollToJourney, 120);
      } else {
        scrollToJourney();
      }
      return;
    }

    setActivePage(page);
    if (page !== 'articles') {
      setArticleSlug(null);
      setArticleTag(null);
    }
    if (typeof window !== 'undefined') {
      const nextPath = page === 'home' ? '/' : `/${page}`;
      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openArticle = (slug: string) => {
    setActivePage('articles');
    setArticleSlug(slug);
    setArticleTag(null);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', `/articles/${slug}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectArticleTag = (tag: string | null) => {
    setActivePage('articles');
    setArticleSlug(null);
    setArticleTag(tag);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', tag ? `/articles/tag/${tag}` : '/articles');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => {
      setActivePage(getInitialPageFromUrl());
      const r = getInitialArticleRoute();
      setArticleSlug(r.slug);
      setArticleTag(r.tag);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const toggleIdInList = (
    key: 'bookmarkedProjects' | 'joinedSquads' | 'savedInternships' | 'appliedInternships' | 'completedRoadmapTasks',
    id: string
  ) => {
    soundEngine.unlock();
    soundEngine.play(key === 'completedRoadmapTasks' ? 'tick' : 'stamp');
    setState((prev) => {
      const exists = prev[key].includes(id);
      return {
        ...prev,
        [key]: exists ? prev[key].filter((item) => item !== id) : [...prev[key], id],
      };
    });
  };

  const handleCreateBooking = (booking: MentorBooking) => {
    setState((prev) => ({
      ...prev,
      mentorBookings: [booking, ...prev.mentorBookings],
    }));
  };

  const handleCancelBooking = (id: string) => {
    soundEngine.play('paper-tab');
    setState((prev) => ({
      ...prev,
      mentorBookings: prev.mentorBookings.filter((b) => b.id !== id),
    }));
  };

  const handleSaveStrip = (strip: SavedComicStrip) => {
    setState((prev) => ({
      ...prev,
      savedStrips: [strip, ...prev.savedStrips],
    }));
  };

  const handleDeleteStrip = (id: string) => {
    soundEngine.play('paper-tab');
    setState((prev) => ({
      ...prev,
      savedStrips: prev.savedStrips.filter((s) => s.id !== id),
    }));
  };

  const handleDiscoverSecret = useCallback((secretId: string) => {
    setState((prev) => ({
      ...prev,
      discoveredSecrets: recordDiscoveredSecret(prev.discoveredSecrets, secretId),
    }));
  }, []);

  const handleVotePoll = useCallback((pollId: string, optionId: string) => {
    setState((prev) => ({
      ...prev,
      pollVotes: {
        ...prev.pollVotes,
        [pollId]: optionId,
      },
    }));
  }, []);

  const handleOpenStudioWithPreset = useCallback((preset: ComicStripConfig) => {
    soundEngine.unlock();
    soundEngine.play('stamp');
    setIncomingStudioPreset(preset);
    setActivePage('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConsumePreset = useCallback(() => {
    setIncomingStudioPreset(null);
  }, []);

  const seoByPage: Record<AppPage, { title: string; description: string; path: string }> = {
    home: {
      title: `Tech Internships, Certificates & 1-on-1 Mentorship | ${SITE_CONFIG.shortName}`,
      description: SITE_CONFIG.defaultDescription,
      path: '/',
    },
    guidance: {
      title: '1st–4th Year UG Career Roadmaps',
      description: 'Structured semester-by-semester guidance roadmaps for undergraduate engineering students.',
      path: '/guidance',
    },
    practice: {
      title: 'Blind 75 DSA Practice Lab (C++, C, Java, Python)',
      description: 'Solve all 75 Blind 75 problems across 18 patterns with Darkula & Whitecula Comicsy Monaco Editor and live test-case judging.',
      path: '/practice',
    },
    projects: {
      title: 'Real-World Project Blueprints',
      description: 'Recruiter-ready project blueprints and weekend build squads for UG students.',
      path: '/projects',
    },
    internships: {
      title: 'Curated UG Internships',
      description: 'Curated software, AI/ML, design, and systems internships with prep checklists.',
      path: '/internships',
    },
    mentors: {
      title: '1-on-1 Mentors & Resume Reviews',
      description: 'Book resume reviews, roadmap sessions, and mock interviews with senior engineers.',
      path: '/mentors',
    },
    studio: {
      title: 'Comic Thought Lab',
      description: 'Create and export Sunday broadsheet comic strips about campus life.',
      path: '/studio',
    },
    pricing: {
      title: 'Programs & Pricing (INR)',
      description: 'Transparent INR pricing for Cohort Seat Reservations, 1:1 Resume Reviews, and Placement Readiness Passes.',
      path: '/pricing',
    },
    contact: {
      title: 'Contact Us',
      description: 'Reach The UG Backpage (addstill.in) support team for billing, refunds, and program inquiries.',
      path: '/contact',
    },
    terms: {
      title: 'Terms & Conditions',
      description: 'Terms and conditions for using The UG Backpage (addstill.in).',
      path: '/terms',
    },
    refunds: {
      title: 'Refunds & Cancellations',
      description: 'Transparent cancellation windows and refund timelines for INR payments made via Cashfree.',
      path: '/refunds',
    },
    'internship-certificates': {
      title: 'Verified Tech Internship & Project Certificates',
      description: 'Earn verifiable tech internship certificates and performance-based LORs.',
      path: '/internship-certificates',
    },
    'internship-guidance': {
      title: '1-on-1 Tech Internship Guidance',
      description: 'Personal 1-on-1 internship mentorship by Google, Visa & Jio engineers.',
      path: '/internship-guidance',
    },
    'mock-interviews': {
      title: '1-on-1 Technical & HR Mock Interviews',
      description: 'Practice realistic DSA, project deep-dive, and HR mock interviews.',
      path: '/mock-interviews',
    },
    'resume-review': {
      title: 'ATS Resume Review & Screening',
      description: 'Get line-by-line resume feedback from Google, Visa & Jio engineers.',
      path: '/resume-review',
    },
    'project-guidance': {
      title: 'Guided Real-World Software Projects',
      description: 'Build production-ready projects with architecture reviews.',
      path: '/project-guidance',
    },
    courses: {
      title: 'Video-on-Demand Tech & DSA Courses',
      description: 'Self-paced software engineering & DSA courses paired with internship projects.',
      path: '/courses',
    },
    articles: {
      title: 'Career Guides, Resume Checklists & Blind 75 Roadmaps',
      description: 'Practical guides on verified internship certificates, ATS resumes, Blind 75 DSA patterns, and mock interviews.',
      path: '/articles',
    },
  };
  const currentSeo = seoByPage[activePage];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-paper text-ink pb-16 md:pb-0">
      <SeoHead
        title={currentSeo.title}
        description={currentSeo.description}
        path={currentSeo.path}
        schemas={activePage === 'home' ? [buildOrganizationSchema()] : []}
      />
      <NewspaperHeader
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenJoinModal={() => setJoinModalOpen(true)}
        cohortProfile={state.cohortProfile}
        discoveredSecretsCount={state.discoveredSecrets.length}
        totalSecretsCount={MARGIN_SECRETS.length}
        onOpenSecretsModal={() => setSecretsModalOpen(true)}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <>
                {/* SECTION 1: REFINED SUNDAY BROADSHEET HERO */}
                <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-18 pb-14 sm:pb-20">
                  <div className="max-w-4xl mx-auto text-center">
                    <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-ink-muted mb-4">
                      Vol. IV · Sunday Student Edition · Guidance, Blueprints & Craft
                    </p>

                    <h1 className="font-comic text-4xl sm:text-6xl lg:text-[68px] text-ink leading-[1.06] tracking-wide text-balance">
                      HOW TO SURVIVE{' '}
                      <span className="inline-flex items-baseline whitespace-nowrap">
                        C
                        <span className="sr-only">O</span>
                        <span className="inline-block self-center -mx-0.5 -mt-0.5" aria-hidden="true">
                          <ComicDoodle
                            name="heart"
                            color="red"
                            className="w-7 h-7 sm:w-10 sm:h-10 lg:w-11 lg:h-11 inline-block"
                          />
                        </span>
                        LLEGE
                      </span>{' '}
                      &{' '}
                      <span className="relative inline-block whitespace-nowrap">
                        ACTUALLY
                        <InkDrawLine color="red" className="absolute -bottom-1.5 left-0" />
                      </span>{' '}
                      LAND THE JOB
                    </h1>

                    <p className="font-editorial text-lg sm:text-xl text-ink-muted max-w-2xl mx-auto mt-6 leading-relaxed">
                      Skip the doomscrolling and random tutorials—get honest mentor teardowns, real-world blueprints, and calm semester roadmaps printed for UG students.
                    </p>

                    {/* Action Row */}
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                      <ComicButton
                        variant="primary"
                        size="lg"
                        onClick={() => {
                          soundEngine.unlock();
                          scrollToJourney();
                        }}
                      >
                        Start Your Journey
                        <ArrowDown className="w-4 h-4" strokeWidth={2.5} />
                      </ComicButton>

                      <ComicButton
                        variant="secondary"
                        size="lg"
                        onClick={() => handleNavigate('internships')}
                      >
                        Browse Internships
                        <ArrowRight className="w-4 h-4" strokeWidth={2.4} />
                      </ComicButton>
                    </div>

                    {/* Hero Protagonist Kid Vignette pointing down into the Scroll Journey */}
                    <div className="mt-12 sm:mt-14 flex flex-col items-center">
                      <div className="relative flex flex-col items-center">
                        <SpeechBubble highlightWord="GROW UP ↓" accent="red" tail="bottom-center">
                          SCROLL TO WATCH ME GROW UP ↓
                        </SpeechBubble>
                        <div className="mt-2 relative flex items-center justify-center">
                          <ProtagonistKid className="w-44 h-40 sm:w-52 sm:h-46" />
                          <ComicDoodle
                            name="ink-arrow"
                            color="blue"
                            className="hidden sm:block w-14 h-10 absolute -right-14 bottom-4 rotate-12"
                          />
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
                        <button
                          type="button"
                          onClick={handleToggleSound}
                          className="inline-flex items-center gap-1.5 text-xs font-sans font-semibold text-ink-muted hover:text-ink cursor-pointer"
                        >
                          {soundEnabled ? (
                            <>
                              <Volume2 className="w-3.5 h-3.5 text-comic-blue" strokeWidth={2.3} />
                              <span>Paper-scroll audio active</span>
                            </>
                          ) : (
                            <>
                              <VolumeX className="w-3.5 h-3.5 text-ink-muted" strokeWidth={2.3} />
                              <span>Scroll audio muted</span>
                            </>
                          )}
                        </button>

                        <span className="text-ink-faint" aria-hidden="true">·</span>

                        {/* Hidden Margin Secret #1 */}
                        <MarginSecretTrigger
                          secretId="hero-coffee"
                          discovered={state.discoveredSecrets.includes('hero-coffee')}
                          onDiscover={handleDiscoverSecret}
                          ariaLabel="Inspect editor's Sunday margin note"
                        >
                          <span className="font-editorial italic text-xs text-ink-muted hover:text-comic-red underline decoration-dotted underline-offset-4">
                            Editor’s margin note #01
                          </span>
                        </MarginSecretTrigger>
                      </div>
                    </div>

                    {/* Sunday Broadsheet Opening Editor's Note with Classic Drop Cap */}
                    <div className="mt-12 sm:mt-14 max-w-2xl mx-auto text-left pt-7 border-t border-ink-faint">
                      <p className="editorial-dropcap font-editorial text-base sm:text-[17px] text-ink-muted leading-[1.78]">
                        Every semester starts with fifty bookmarked playlists and ends with a panicked PDF sent at midnight. This Sunday edition slows the noise down: inspect real mentor red-pen critiques, compare actual student makeovers, test your builder archetype, and map six calm hours a week that compound into offers.
                      </p>
                    </div>
                  </div>
                </section>

                {/* SECTION 2: 400VH STICKY SCROLL JOURNEY (Kid -> Backpack -> Join Us -> Pro) */}
                <ScrollJourney
                  onStartChapter={() => setJoinModalOpen(true)}
                  soundEnabled={soundEnabled}
                  onToggleSound={handleToggleSound}
                />

                {/* SECTION 3: OPEN 3-COLUMN NEWSPAPER COMIC GRID */}
                <NewspaperFeatureGrid
                  onNavigate={(page) => handleNavigate(page)}
                  onOpenJoinModal={() => setJoinModalOpen(true)}
                  discoveredSecrets={state.discoveredSecrets}
                  onDiscoverSecret={handleDiscoverSecret}
                />

                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                  <div className="broadsheet-rule" aria-hidden="true" />
                </div>

                {/* SECTION 4: FROM THE RED-PEN DESK (Annotated Teardowns + Before/After Makeovers) */}
                <RedPenMakeoverDesk
                  discoveredSecrets={state.discoveredSecrets}
                  onDiscoverSecret={handleDiscoverSecret}
                  onNavigate={(page) => handleNavigate(page)}
                />

                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                  <EditorialDivider variant="squiggle" accent="ink" />
                </div>

                {/* SECTION 5: INTERACTIVE PREVIEW & SEMESTER TIMELINE STRIP (Projects | Internships | Roadmaps) */}
                <OpportunityTabs
                  projects={SEED_PROJECTS}
                  internships={SEED_INTERNSHIPS}
                  roadmaps={SEED_ROADMAPS}
                  bookmarkedProjects={state.bookmarkedProjects}
                  savedInternships={state.savedInternships}
                  completedRoadmapTasks={state.completedRoadmapTasks}
                  onToggleBookmarkProject={(id) => toggleIdInList('bookmarkedProjects', id)}
                  onToggleSaveInternship={(id) => toggleIdInList('savedInternships', id)}
                  onToggleRoadmapTask={(id) => toggleIdInList('completedRoadmapTasks', id)}
                  onOpenProjectBlueprint={(proj) => setSelectedBlueprint(proj)}
                  onNavigate={(page) => handleNavigate(page)}
                />

                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                  <div className="broadsheet-rule" aria-hidden="true" />
                </div>

                {/* SECTION 6: 30-SECOND STUDENT ARCHETYPE QUIZ & CHARACTERMOJI COMIC LAB HANDOFF */}
                <ArchetypeQuizSection
                  savedArchetypeId={state.archetypeResultId}
                  projects={SEED_PROJECTS}
                  onCompleteArchetype={(id) =>
                    setState((prev) => ({ ...prev, archetypeResultId: id }))
                  }
                  onResetArchetype={() =>
                    setState((prev) => ({ ...prev, archetypeResultId: null }))
                  }
                  onRemixInComicLab={handleOpenStudioWithPreset}
                  onOpenProjectBlueprint={(proj) => setSelectedBlueprint(proj)}
                  onOpenComicLabDirect={() => handleNavigate('studio')}
                />

                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                  <EditorialDivider variant="dashed" />
                </div>

                {/* SECTION 7: SUNDAY BACKPAGE CORNER (Campus Pulse Poll & Mini Riddle) */}
                <BackpageCuriosityCorner
                  pollVotes={state.pollVotes}
                  onVotePoll={handleVotePoll}
                />

                {/* SECTION 8: OVERHEARD ON CAMPUS (Student Proof) */}
                <CampusQuotesSection />
              </>
            )}

            {activePage === 'guidance' && (
              <GuidancePage
                roadmaps={SEED_ROADMAPS}
                completedTaskIds={state.completedRoadmapTasks}
                onToggleTask={(id) => toggleIdInList('completedRoadmapTasks', id)}
                onResetTasks={() => {
                  soundEngine.play('paper-tab');
                  setState((prev) => ({ ...prev, completedRoadmapTasks: [] }));
                }}
                onNavigate={(page) => handleNavigate(page)}
              />
            )}

            {activePage === 'projects' && (
              <ProjectsPage
                projects={SEED_PROJECTS}
                bookmarkedIds={state.bookmarkedProjects}
                squadIds={state.joinedSquads}
                onToggleBookmark={(id) => toggleIdInList('bookmarkedProjects', id)}
                onOpenBlueprint={(proj) => setSelectedBlueprint(proj)}
              />
            )}

            {activePage === 'internships' && (
              <InternshipsPage
                internships={SEED_INTERNSHIPS}
                savedIds={state.savedInternships}
                appliedIds={state.appliedInternships}
                onToggleSave={(id) => toggleIdInList('savedInternships', id)}
                onToggleApplied={(id) => toggleIdInList('appliedInternships', id)}
              />
            )}

            {activePage === 'mentors' && (
              <MentorsPage
                mentors={SEED_MENTORS}
                bookings={state.mentorBookings}
                onCreateBooking={handleCreateBooking}
                onCancelBooking={handleCancelBooking}
              />
            )}

            {activePage === 'studio' && (
              <ComicStudioPage
                savedStrips={state.savedStrips}
                onSaveStrip={handleSaveStrip}
                onDeleteStrip={handleDeleteStrip}
                incomingPreset={incomingStudioPreset}
                onConsumeIncomingPreset={handleConsumePreset}
              />
            )}

            {activePage === 'practice' && <PracticePage />}
            {activePage === 'pricing' && <PricingPage onNavigate={handleNavigate} />}
            {activePage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
            {activePage === 'terms' && <TermsPage onNavigate={handleNavigate} />}
            {activePage === 'refunds' && <RefundsPage onNavigate={handleNavigate} />}

            {SERVICE_PAGE_SLUGS.includes(activePage) && (
              <ServiceLandingPage slug={activePage} onNavigate={handleNavigate} />
            )}

            {activePage === 'articles' && (() => {
              const found = articleSlug ? getArticleBySlug(articleSlug) : undefined;
              if (found) {
                return (
                  <ArticleDetailPage
                    article={found}
                    onBack={() => selectArticleTag(null)}
                    onSelectTag={(t) => selectArticleTag(t)}
                    onOpenArticle={openArticle}
                    onNavigate={handleNavigate}
                  />
                );
              }
              return (
                <ArticlesIndexPage
                  activeTag={articleTag}
                  onOpenArticle={openArticle}
                  onSelectTag={selectArticleTag}
                />
              );
            })()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FINAL CTA & NEWSPAPER COLOPHON FOOTER */}
      <NewspaperFooter
        onNavigate={handleNavigate}
        joinedEmail={state.footerEmail || state.cohortProfile?.email || null}
        onQuickCohortJoin={(email) =>
          setState((prev) => ({
            ...prev,
            footerEmail: email,
          }))
        }
        discoveredSecrets={state.discoveredSecrets}
        onDiscoverSecret={handleDiscoverSecret}
      />

      {/* Interactive Modals */}
      <ProjectBlueprintModal
        project={selectedBlueprint}
        isBookmarked={selectedBlueprint ? state.bookmarkedProjects.includes(selectedBlueprint.id) : false}
        isInSquad={selectedBlueprint ? state.joinedSquads.includes(selectedBlueprint.id) : false}
        onClose={() => setSelectedBlueprint(null)}
        onToggleBookmark={(id) => toggleIdInList('bookmarkedProjects', id)}
        onToggleSquad={(id) => toggleIdInList('joinedSquads', id)}
      />

      <JoinCohortModal
        open={joinModalOpen}
        existingProfile={state.cohortProfile}
        onClose={() => setJoinModalOpen(false)}
        onSaveProfile={(profile) =>
          setState((prev) => ({
            ...prev,
            cohortProfile: profile,
            footerEmail: profile.email,
          }))
        }
      />

      <MarginSecretsModal
        open={secretsModalOpen}
        discoveredSecrets={state.discoveredSecrets}
        onClose={() => setSecretsModalOpen(false)}
        onClaimInsiderStrip={handleOpenStudioWithPreset}
      />

      <AuthModal />
    </div>
  );
}
