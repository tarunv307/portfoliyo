import React, { useEffect, useRef } from 'react';
import { CheckCircle2, ExternalLink, Github, Layers } from 'lucide-react';
import type { FeaturedProject } from '../types/portfolio';

interface ProjectTicketProps {
  project: FeaturedProject;
}

export const ProjectTicket: React.FC<ProjectTicketProps> = ({ project }) => {
  const cardRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.animate(
      [
        { opacity: 0, transform: 'translateY(10px)' },
        { opacity: 1, transform: 'translateY(0)' },
      ],
      {
        duration: 340,
        easing: 'cubic-bezier(.2,.8,.2,1)',
        fill: 'both',
      }
    );
  }, [project.id]);

  return (
    <aside
      ref={cardRef}
      aria-label={`Engineering dossier for ${project.title}`}
      className="relative overflow-hidden rounded-2xl border border-burgundy-900/15 bg-white/95 p-4 text-ink-900 shadow-[0_22px_50px_-18px_rgba(74,9,24,0.18)] backdrop-blur sm:p-5"
    >
      {/* Compact Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-burgundy-900/10 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-5 items-center rounded bg-burgundy-900 px-2 font-mono text-[10px] font-semibold text-cream-50">
            {project.number}
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-burgundy-800">
            {project.category}
          </span>
        </div>

        <span className="font-mono text-[10px] uppercase tracking-wider text-ink-500">
          {project.ticketRows[0]}
        </span>
      </div>

      {/* Title & Tagline */}
      <div className="mt-2.5 min-w-0">
        <h3 className="break-words text-xl font-extrabold tracking-tight text-ink-900 sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-0.5 break-words font-editorial text-base italic text-burgundy-800">
          {project.tagline}
        </p>
      </div>

      {/* Problem & Approach */}
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-burgundy-900/10 bg-cream-50/90 p-2.5">
          <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-burgundy-800">
            Problem Solved
          </p>
          <p className="mt-1 break-words text-xs leading-snug text-ink-700 sm:text-[11.5px]">
            {project.problemSolved}
          </p>
        </div>

        <div className="min-w-0 rounded-xl border border-burgundy-900/10 bg-cream-50/90 p-2.5">
          <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-burgundy-800">
            Engineering Approach
          </p>
          <p className="mt-1 break-words text-xs leading-snug text-ink-700 sm:text-[11.5px]">
            {project.engineeringApproach}
          </p>
        </div>
      </div>

      {/* Compact System Architecture Rows */}
      <div className="mt-3 min-w-0">
        <p className="flex items-center gap-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-ink-500">
          <Layers className="h-3 w-3 text-burgundy-700" aria-hidden="true" />
          <span>System Architecture</span>
        </p>
        <div className="mt-1.5 divide-y divide-burgundy-900/10 rounded-xl border border-burgundy-900/10 bg-cream-100/50">
          {project.architectureNodes.map((node) => (
            <div
              key={node.layer}
              className="flex min-w-0 flex-col gap-0.5 px-3 py-1.5 sm:flex-row sm:items-baseline sm:gap-2.5"
            >
              <span className="w-24 shrink-0 font-mono text-[9.5px] font-bold uppercase text-burgundy-800">
                {node.layer}
              </span>
              <span className="min-w-0 break-words text-xs leading-snug text-ink-800 sm:text-[11px]">
                {node.detail}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Key Implemented Functionality */}
      <ul className="mt-3 space-y-1">
        {project.functionality.map((fn) => (
          <li key={fn} className="flex min-w-0 items-start gap-1.5 text-xs leading-snug text-ink-700 sm:text-[11.5px]">
            <CheckCircle2
              className="mt-0.5 h-3 w-3 shrink-0 text-burgundy-700"
              aria-hidden="true"
            />
            <span className="break-words">{fn}</span>
          </li>
        ))}
      </ul>

      {/* Stack Pills */}
      <div className="mt-3 flex flex-wrap gap-1">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded border border-burgundy-900/12 bg-cream-100 px-2 py-0.5 font-mono text-[9.5px] font-medium text-ink-900"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.statusNote && (
        <p className="mt-2.5 rounded-lg border border-dashed border-burgundy-900/20 bg-cream-50 px-2.5 py-1.5 font-mono text-[10.5px] text-ink-700">
          {project.statusNote}
        </p>
      )}

      {/* Action Buttons */}
      <div className="mt-3.5 flex flex-col gap-2 border-t border-burgundy-900/10 pt-3 sm:flex-row">
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-burgundy-900 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-burgundy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700"
          >
            <span>Live Demo</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          title={
            project.isGithubProfileFallback
              ? 'Public repository pending release — opens GitHub Profile'
              : `Open ${project.title} GitHub repository`
          }
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-burgundy-900/20 bg-cream-100 px-3.5 py-2.5 text-xs font-semibold text-ink-900 transition hover:bg-cream-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700"
        >
          <Github className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{project.githubLabel}</span>
        </a>
      </div>
    </aside>
  );
};
