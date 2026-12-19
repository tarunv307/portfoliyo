import React from 'react';
import { ArrowDown } from 'lucide-react';
import type { FeaturedProject } from '../types/portfolio';

interface ProjectNavigationProps {
  projects: FeaturedProject[];
  activeIndex: number;
  onPrevious: () => void;
  onNext: () => void;
  onSelectIndex: (index: number) => void;
  onExploreMore: () => void;
}

export const ProjectNavigation: React.FC<ProjectNavigationProps> = ({
  projects,
  activeIndex,
  onPrevious,
  onNext,
  onSelectIndex,
  onExploreMore,
}) => {
  return (
    <div
      aria-label="Featured project controls"
      className="flex flex-col gap-2 rounded-2xl border border-burgundy-900/12 bg-white/90 px-3.5 py-2.5 shadow-sm backdrop-blur"
    >
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onPrevious}
          aria-label="Previous case"
          className="group inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full px-1 text-burgundy-950 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-current transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </span>
          <span className="text-xs font-semibold">prev</span>
        </button>

        <div className="hidden items-center gap-1 min-[420px]:flex" role="tablist" aria-label="Case index">
          {projects.map((proj, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Project ${proj.number}: ${proj.title}`}
                onClick={() => onSelectIndex(idx)}
                className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold transition sm:min-h-[28px] sm:px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700 ${
                  active
                    ? 'bg-burgundy-900 text-cream-50'
                    : 'bg-cream-100 text-ink-700 hover:bg-cream-200'
                }`}
              >
                {proj.number}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs font-semibold text-burgundy-900 min-[420px]:hidden">
          {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </span>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next case"
          className="group inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full px-1 text-burgundy-950 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700"
        >
          <span className="text-xs font-semibold">next</span>
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-burgundy-950 bg-burgundy-950 text-cream-100 transition-all duration-200 group-hover:scale-105 group-hover:border-burgundy-700 group-hover:bg-burgundy-700 group-hover:text-white"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </button>
      </div>

      <div className="flex items-center justify-between border-t border-burgundy-900/10 pt-1.5 text-[10.5px] text-ink-500">
        <span className="font-mono">Scroll down for GitHub Archive</span>
        <button
          type="button"
          onClick={onExploreMore}
          className="inline-flex min-h-[44px] items-center gap-1 rounded px-1 font-semibold text-burgundy-800 hover:underline sm:min-h-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700"
        >
          <span>Repositories</span>
          <ArrowDown className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
