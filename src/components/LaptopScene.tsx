import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Box, Monitor } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import { ProjectTicket } from './ProjectTicket';
import { ProjectNavigation } from './ProjectNavigation';
import { ProjectShowcase } from './ProjectShowcase';

const LaptopModel3D = lazy(() =>
  import('./LaptopModel3D').then((m) => ({ default: m.LaptopModel3D }))
);

export const LaptopScene: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'3d' | 'embed'>('3d');
  const [shouldLoad3D, setShouldLoad3D] = useState<boolean>(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(true);
  const prefersReducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const sync = () => setIsDesktop(window.innerWidth >= 1024);
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  useEffect(() => {
    if (shouldLoad3D) return;
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoad3D(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: '500px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoad3D]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.9', isDesktop ? 'end end' : 'center center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  const stageOpacity = useTransform(smoothProgress, [0, 0.14, 0.35], [0, 0.45, 1]);
  const dossierOpacity = useTransform(smoothProgress, [0.16, 0.44], [0, 1]);
  const dossierY = useTransform(smoothProgress, [0.16, 0.44], [24, 0]);

  const activeProject = FEATURED_PROJECTS[activeIndex];

  const handleOpenLive = () => {
    const url = activeProject.demoUrl ?? activeProject.githubUrl;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSelectProject = (idx: number) => {
    setActiveIndex(idx);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % FEATURED_PROJECTS.length);
  };

  const handlePrevious = () => {
    setActiveIndex((prev) =>
      prev === 0 ? FEATURED_PROJECTS.length - 1 : prev - 1
    );
  };

  const scrollToMoreProjects = () => {
    const el = document.getElementById('more-projects');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="work-studio-bg relative w-full scroll-mt-20 sm:scroll-mt-24 lg:min-h-[160vh]"
    >
      {/* Sticky on desktop (lg+); natural non-clipping vertical flow on mobile/tablet */}
      <div className="flex w-full flex-col justify-center px-4 py-12 sm:px-8 sm:py-16 lg:sticky lg:top-0 lg:min-h-[100svh] lg:overflow-hidden lg:pb-6 lg:pt-20">
        <div className="mx-auto w-full max-w-[1380px]">
          {/* Header + Project Selector Tabs */}
          <div className="mb-3 flex flex-col justify-between gap-3 border-b border-burgundy-900/12 pb-3 lg:mb-4 lg:flex-row lg:items-end">
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-burgundy-700 sm:text-[11px]">
                3D MacBook Pro Showcase · Live Websites
              </p>
              <h2
                id="work-heading"
                className="mt-0.5 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl"
              >
                Engineering Case Studies
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="tablist"
                aria-label="Select featured engineering project"
                className="flex flex-wrap gap-1.5"
              >
                {FEATURED_PROJECTS.map((proj, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleSelectProject(idx)}
                      className={`inline-flex min-h-[44px] items-center rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold transition sm:min-h-[34px] sm:py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700 ${
                        active
                          ? 'bg-burgundy-900 text-cream-50 shadow-sm'
                          : 'border border-burgundy-900/15 bg-white/85 text-ink-700 hover:bg-white'
                      }`}
                    >
                      <span className="mr-1 opacity-65">{proj.number}</span>
                      <span>{proj.ticketTitle}</span>
                    </button>
                  );
                })}
              </div>

              <div className="inline-flex rounded-full border border-burgundy-900/15 bg-white/90 p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition sm:min-h-[32px] sm:px-2.5 sm:text-[10px] ${
                    viewMode === '3d'
                      ? 'bg-burgundy-900 text-cream-50'
                      : 'text-ink-700 hover:text-burgundy-900'
                  }`}
                >
                  <Box className="h-3 w-3" aria-hidden="true" />
                  <span>3D</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('embed')}
                  className={`inline-flex min-h-[44px] items-center gap-1 rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition sm:min-h-[32px] sm:px-2.5 sm:text-[10px] ${
                    viewMode === 'embed'
                      ? 'bg-burgundy-900 text-cream-50'
                      : 'text-ink-700 hover:text-burgundy-900'
                  }`}
                >
                  <Monitor className="h-3 w-3" aria-hidden="true" />
                  <span>Flat</span>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile: MacBook above details | Desktop: Larger MacBook left + Balanced Card right */}
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.28fr_0.72fr] lg:gap-8">
            <motion.div
              style={prefersReducedMotion ? undefined : { opacity: stageOpacity }}
              className="mx-auto flex w-full flex-col items-center justify-center"
            >
              {viewMode === '3d' ? (
                shouldLoad3D ? (
                  <Suspense
                    fallback={
                      <div className="flex h-[260px] w-full items-center justify-center rounded-2xl border border-burgundy-900/10 bg-white/70 font-mono text-xs text-ink-500 min-[390px]:h-[300px] sm:h-[400px] lg:h-[520px] xl:h-[560px]">
                        Initializing 3D MacBook Pro…
                      </div>
                    }
                  >
                    <LaptopModel3D
                      scrollProgress={smoothProgress}
                      activeProject={activeProject}
                      reducedMotion={prefersReducedMotion}
                      onOpenLive={handleOpenLive}
                    />
                  </Suspense>
                ) : (
                  <div className="flex h-[260px] w-full items-center justify-center rounded-2xl border border-burgundy-900/10 bg-white/70 font-mono text-xs text-ink-500 min-[390px]:h-[300px] sm:h-[400px] lg:h-[520px] xl:h-[560px]">
                    3D MacBook Pro Showcase Ready
                  </div>
                )
              ) : (
                <div className="w-full max-w-[740px]">
                  <div className="overflow-hidden rounded-t-2xl border-[5px] border-[#d6d2cf] bg-[#141416] p-1 shadow-2xl sm:border-[6px]">
                    <div className="aspect-[16/10] w-full overflow-hidden rounded bg-white">
                      <ProjectShowcase
                        project={activeProject}
                        onOpenLive={handleOpenLive}
                      />
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mx-auto h-3 w-full rounded-b-xl"
                    style={{
                      background:
                        'linear-gradient(180deg, #eceae8 0%, #c9c4c0 55%, #8f8985 100%)',
                    }}
                  />
                </div>
              )}

              <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-ink-500">
                Tap or click the MacBook screen to open {activeProject.title}
              </p>
            </motion.div>

            <motion.div
              style={
                prefersReducedMotion || !isDesktop
                  ? undefined
                  : { opacity: dossierOpacity, y: dossierY }
              }
              className="mx-auto flex w-full max-w-xl flex-col gap-3"
            >
              <ProjectTicket project={activeProject} />

              <ProjectNavigation
                projects={FEATURED_PROJECTS}
                activeIndex={activeIndex}
                onPrevious={handlePrevious}
                onNext={handleNext}
                onSelectIndex={handleSelectProject}
                onExploreMore={scrollToMoreProjects}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
