import React, { useState } from 'react';
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [resumeNotice, setResumeNotice] = useState(false);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-burgundy-950 text-cream-50"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cream-300">
              Discuss a Project
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-cream-50 sm:text-6xl"
            >
              Let&rsquo;s Build Something Real.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-cream-200 sm:text-base">
              Open to full-stack engineering, AI &amp; data science collaborations, cloud solutions, and product builds.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* GitHub */}
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-cream-200/20 bg-burgundy-900/60 p-4 transition hover:bg-cream-100 hover:text-burgundy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-200"
            >
              <div className="flex items-center gap-3">
                <Github className="h-5 w-5" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                    GitHub
                  </p>
                  <p className="text-sm font-semibold">@tarunv307</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            {/* LinkedIn */}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-cream-200/20 bg-burgundy-900/60 p-4 transition hover:bg-cream-100 hover:text-burgundy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-200"
            >
              <div className="flex items-center gap-3">
                <Linkedin className="h-5 w-5" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                    LinkedIn
                  </p>
                  <p className="text-sm font-semibold">Tarun V</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            {/* Email (verified from existing Resume repo) */}
            <a
              href={`mailto:${PROFILE.email}`}
              className="group flex items-center justify-between rounded-2xl border border-cream-200/20 bg-burgundy-900/60 p-4 transition hover:bg-cream-100 hover:text-burgundy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-200"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="h-5 w-5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                    Email
                  </p>
                  <p className="truncate text-sm font-semibold">{PROFILE.email}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>

            {/* Resume Download Placeholder */}
            <button
              type="button"
              onClick={() => setResumeNotice((prev) => !prev)}
              className="group flex items-center justify-between rounded-2xl border border-dashed border-cream-200/35 bg-burgundy-900/35 p-4 text-left transition hover:bg-cream-100/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream-200"
            >
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-cream-200" aria-hidden="true" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-cream-300">
                    Resume (Placeholder)
                  </p>
                  <p className="text-sm font-semibold text-cream-50">Resume PDF Pending</p>
                </div>
              </div>
              <span className="rounded-full border border-cream-200/30 px-2 py-0.5 font-mono text-[10px] text-cream-200">
                Soon
              </span>
            </button>
          </div>
        </div>

        {resumeNotice && (
          <div
            role="status"
            className="mt-4 rounded-xl border border-cream-200/25 bg-burgundy-900/80 px-4 py-3 text-xs text-cream-100"
          >
            Resume download placeholder: add your final PDF at <code className="font-mono text-cream-50">public/resume.pdf</code> to enable one-click download.
          </div>
        )}

        <footer className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-cream-200/15 pt-6 font-mono text-xs text-cream-300/80 sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} {PROFILE.name}. {PROFILE.location}.</span>
          <span>{PROFILE.education.degree} · {PROFILE.education.institution}</span>
        </footer>
      </div>
    </section>
  );
};
