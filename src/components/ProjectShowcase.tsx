import React, { useEffect, useState } from 'react';
import { ExternalLink, Github, RefreshCw } from 'lucide-react';
import type { FeaturedProject } from '../types/portfolio';

interface ProjectShowcaseProps {
  project: FeaturedProject;
  onOpenLive?: () => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  project,
  onOpenLive,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setTimedOut(false);
    if (!project.demoUrl) return;

    const timer = window.setTimeout(() => {
      setTimedOut(true);
    }, 8500);

    return () => window.clearTimeout(timer);
  }, [project.id, project.demoUrl]);

  const targetUrl = project.demoUrl ?? project.githubUrl;

  const handleOpen = () => {
    if (onOpenLive) {
      onOpenLive();
      return;
    }
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  if (!project.demoUrl) {
    return (
      <div
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        }}
        className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-center bg-[#181012] p-8 text-center text-cream-50"
      >
        <span className="rounded-full border border-cream-200/25 bg-burgundy-900/60 px-5 py-1.5 font-mono text-sm uppercase tracking-[0.2em] text-cream-200">
          {project.category}
        </span>
        <h3 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          {project.title}
        </h3>
        <p className="mt-3 max-w-xl text-base text-cream-200/85 sm:text-xl">
          {project.description}
        </p>
        <span className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-cream-100 px-6 py-3 text-base font-bold text-burgundy-950 transition group-hover:scale-105">
          <Github className="h-5 w-5" aria-hidden="true" />
          <span>Open {project.githubLabel}</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    );
  }

  return (
    <div className="group relative h-full w-full overflow-hidden bg-white">
      <iframe
        key={project.id}
        src={project.demoUrl}
        title={`${project.title} live website`}
        onLoad={() => {
          setLoaded(true);
          setTimedOut(false);
        }}
        loading="eager"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
        className="pointer-events-none block h-full w-full border-0 bg-white"
      />

      {!loaded && (
        <div
          className={`absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 p-8 text-center transition-opacity duration-300 ${
            timedOut
              ? 'bg-[#181012]/95 text-cream-50'
              : 'bg-cream-50/95 text-ink-900 backdrop-blur-sm'
          }`}
        >
          {!timedOut ? (
            <>
              <RefreshCw
                className="h-8 w-8 animate-spin text-burgundy-800"
                aria-hidden="true"
              />
              <p className="text-xl font-bold sm:text-2xl">
                Loading {project.title}…
              </p>
              <p className="font-mono text-sm text-ink-500">
                {project.demoUrl}
              </p>
            </>
          ) : (
            <>
              <span className="rounded-full border border-cream-200/25 bg-burgundy-900 px-4 py-1.5 font-mono text-sm uppercase tracking-widest text-cream-100">
                Tap Screen to Launch Live App
              </span>
              <h3 className="text-3xl font-extrabold text-white sm:text-4xl">
                {project.title}
              </h3>
              <p className="max-w-lg font-mono text-sm text-cream-200/85">
                {project.demoUrl}
              </p>
            </>
          )}
        </div>
      )}

      {/* Full-Screen Click Target -> Opens Live Project Website */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label={`Open ${project.title} live website in new tab`}
        className="absolute inset-0 z-20 flex min-h-[44px] min-w-[44px] items-end justify-end p-4 text-left transition sm:p-5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-burgundy-700"
      >
        <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/30 bg-[#181012]/85 px-5 py-2.5 font-mono text-sm font-semibold text-white shadow-xl backdrop-blur-md transition duration-200 group-hover:bg-burgundy-900">
          <span>Open Live Site</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>
    </div>
  );
};
