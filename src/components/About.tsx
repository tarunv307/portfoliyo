import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { ABOUT_COPY, PROFILE } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-burgundy-900/10 bg-cream-100/60 sm:scroll-mt-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[360px_1fr] lg:gap-16 lg:py-24">
        {/* Editorial Studio Portrait */}
        <div className="mx-auto w-full max-w-xs lg:mx-0">
          <div className="overflow-hidden rounded-3xl border border-burgundy-900/15 bg-white p-2 shadow-editorial">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-cream-100">
              <picture className="block h-full w-full">
                <source srcSet={PROFILE.portraitWebpSrc} type="image/webp" />
                <img
                  src={PROFILE.portraitSrc}
                  width={863}
                  height={1024}
                  alt="Tarun V — Full Stack Developer and B.Tech Artificial Intelligence and Data Science student at Rathinam Technical Campus"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </picture>
            </div>
            <div className="px-2 pb-2 pt-3">
              <p className="font-display text-base font-bold text-ink-900">{PROFILE.name}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-500 sm:text-xs">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-burgundy-700" aria-hidden="true" />
                <span className="break-words">{PROFILE.location}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bio + Education */}
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-burgundy-700">
            About Me
          </p>
          <h2
            id="about-heading"
            className="mt-2 break-words font-display text-3xl font-extrabold uppercase tracking-tight text-ink-900 sm:text-5xl lg:text-6xl"
          >
            Engineering Practical Products
          </h2>

          <div className="mt-6 space-y-4 break-words text-base leading-relaxed text-ink-700 sm:text-lg">
            {ABOUT_COPY.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-burgundy-900/15 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-start gap-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-burgundy-800 text-cream-50">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-burgundy-700">
                  Education
                </p>
                <h3 className="mt-1 break-words font-display text-lg font-bold text-ink-900">
                  {PROFILE.education.degree}
                </h3>
                <p className="mt-0.5 break-words text-base text-ink-700 sm:text-sm">
                  {PROFILE.education.institution} · {PROFILE.education.graduation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
