import React from 'react';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24"
    >
      <div className="border-b border-burgundy-900/15 pb-8">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-burgundy-700">
          Milestones &amp; Credentials
        </p>
        <h2
          id="achievements-heading"
          className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-ink-900 sm:text-5xl"
        >
          Achievements
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-700 sm:text-base">
          Hackathon milestones, innovation boot camp participation, and verified cloud credentials.
        </p>
      </div>

      <ol className="divide-y divide-burgundy-900/12 border-b border-burgundy-900/12">
        {ACHIEVEMENTS.map((item, idx) => (
          <li
            key={item.id}
            className="flex flex-col justify-between gap-3 py-5 sm:flex-row sm:items-center sm:gap-6"
          >
            <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
              <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-burgundy-50 font-mono text-xs font-semibold text-burgundy-800 sm:mt-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-ink-900 sm:text-lg">
                  {item.title}
                </h3>
                <p className="text-xs text-ink-500 sm:text-sm">{item.detail}</p>
              </div>
            </div>

            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 self-start rounded-full border border-burgundy-900/15 bg-cream-100 px-3 py-1 font-mono text-[11px] font-medium text-burgundy-800 sm:self-center">
              <Award className="h-3 w-3" aria-hidden="true" />
              <span>{item.tag}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
};
