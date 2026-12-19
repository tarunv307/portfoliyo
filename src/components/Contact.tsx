import React from 'react';
import { ArrowUpRight, Download, ExternalLink, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 bg-burgundy-950 text-cream-50 sm:scroll-mt-24"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-10">
          <div className="min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cream-300">
              Discuss a Project
            </p>
            <h2
              id="contact-heading"
              className="mt-3 break-words font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-cream-50 sm:text-5xl lg:text-6xl"
            >
              Let&rsquo;s Build Something Real.
            </h2>
            <p className="mt-4 max-w-xl break-words text-base leading-relaxed text-cream-200">
              Open to full-stack engineering, AI &amp; data science collaborations, cloud solutions, and product builds.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* GitHub */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[68px] items-center justify-between gap-3 rounded-2xl border border-cream-200/20 bg-burgundy-900/60 p-4 transition hover:bg-cream-100 hover:text-burgundy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-200"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Github className="h-5 w-5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                    GitHub
                  </p>
                  <p className="truncate text-sm font-semibold">@tarunv307</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            {/* LinkedIn */}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[68px] items-center justify-between gap-3 rounded-2xl border border-cream-200/20 bg-burgundy-900/60 p-4 transition hover:bg-cream-100 hover:text-burgundy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-200"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Linkedin className="h-5 w-5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                    LinkedIn
                  </p>
                  <p className="truncate text-sm font-semibold">Tarun V</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            {/* Email */}
            <a
              href={`mailto:${PROFILE.email}`}
              className="group flex min-h-[68px] items-center justify-between gap-3 rounded-2xl border border-cream-200/20 bg-burgundy-900/60 p-4 transition hover:bg-cream-100 hover:text-burgundy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-200"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                    Email
                  </p>
                  <p className="break-all text-sm font-semibold sm:truncate">{PROFILE.email}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            {/* Resume */}
            <div className="flex min-h-[68px] flex-wrap items-center justify-between gap-3 rounded-2xl border border-cream-200/20 bg-burgundy-900/60 p-4">
              <div className="flex min-w-0 items-center gap-3">
                <FileText className="h-5 w-5 shrink-0 text-cream-200" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-cream-300">
                    Resume
                  </p>
                  <p className="text-sm font-semibold text-cream-50">Curriculum Vitae</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.resumeViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Resume in new tab"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl border border-cream-200/25 bg-burgundy-950/70 px-3 py-2 text-xs font-semibold text-cream-50 transition hover:bg-cream-100 hover:text-burgundy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-200"
                >
                  <span>View</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.resumeDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Download Resume PDF"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl bg-cream-100 px-3 py-2 text-xs font-semibold text-burgundy-950 transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-200"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <footer
          className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-cream-200/15 pt-6 font-mono text-xs text-cream-300/80 sm:mt-14 sm:flex-row sm:items-center"
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
          <span className="break-words">© {new Date().getFullYear()} {PROFILE.name}. {PROFILE.location}.</span>
          <span className="break-words">{PROFILE.education.degree} · {PROFILE.education.institution}</span>
        </footer>
      </div>
    </section>
  );
};
