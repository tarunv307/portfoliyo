import React, { useState } from 'react';
import { Cpu, Terminal } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(SKILL_GROUPS[0].id);
  const activeGroup =
    SKILL_GROUPS.find((g) => g.id === activeId) ?? SKILL_GROUPS[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-20 border-t border-burgundy-900/12 bg-cream-100/65 sm:scroll-mt-24"
    >
      <div className="architectural-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-16 lg:py-24">
        <div className="flex flex-col justify-between gap-6 border-b border-burgundy-900/15 pb-8 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-burgundy-700">
              Engineering Workspace · System Capabilities
            </p>
            <h2
              id="skills-heading"
              className="mt-2 break-words font-display text-3xl font-extrabold uppercase tracking-tight text-ink-900 sm:text-5xl lg:text-6xl"
            >
              Technical Architecture
            </h2>
            <p className="mt-2 break-words text-base leading-relaxed text-ink-700">
              Select a domain module to inspect the tools, protocols, and verified builds supporting each layer of the stack.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-burgundy-900/15 bg-white px-4 py-2 font-mono text-xs text-burgundy-900 shadow-sm">
            <Terminal className="h-3.5 w-3.5 text-burgundy-700" aria-hidden="true" />
            <span>6 Active Engineering Domains</span>
          </div>
        </div>

        {/* Engineer's Split System Architecture Workspace */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          {/* Left: Domain Architecture Modules */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
            {SKILL_GROUPS.map((group, idx) => {
              const selected = group.id === activeGroup.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveId(group.id)}
                  aria-pressed={selected}
                  className={`flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700 ${
                    selected
                      ? 'border-burgundy-900 bg-burgundy-950 text-cream-50 shadow-editorial'
                      : 'border-burgundy-900/12 bg-white/90 text-ink-900 hover:border-burgundy-700/40 hover:bg-white'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          selected ? 'text-cream-300' : 'text-burgundy-700'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <h3 className="truncate font-display text-base font-bold sm:text-lg">
                        {group.category}
                      </h3>
                    </div>
                    <p
                      className={`mt-1 truncate text-xs ${
                        selected ? 'text-cream-200/85' : 'text-ink-500'
                      }`}
                    >
                      {group.items.slice(0, 4).join(' · ')}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold ${
                      selected
                        ? 'bg-cream-100 text-burgundy-950'
                        : 'bg-cream-100 text-burgundy-800'
                    }`}
                  >
                    {group.items.length} tools
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Domain Inspection Console */}
          <div className="flex min-w-0 flex-col justify-between rounded-3xl border border-burgundy-900/15 bg-white p-5 shadow-editorial sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-burgundy-900/10 pb-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-burgundy-900 text-cream-50">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-burgundy-700">
                      Domain Specification
                    </p>
                    <h3 className="break-words font-display text-xl font-extrabold text-ink-900 sm:text-2xl">
                      {activeGroup.category}
                    </h3>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-700/20 bg-emerald-50 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-800">
                  VERIFIED STACK
                </span>
              </div>

              <p className="mt-4 break-words text-base leading-relaxed text-ink-700">
                {activeGroup.roleSummary}
              </p>

              {/* Technologies Grid */}
              <div className="mt-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-500">
                  Core Technologies &amp; Protocols
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeGroup.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-xl border border-burgundy-900/15 bg-cream-50 px-3.5 py-2 font-mono text-xs font-semibold text-ink-900 shadow-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified Project Applications */}
            <div className="mt-8 rounded-2xl border border-burgundy-900/10 bg-cream-100/75 p-4 sm:p-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-burgundy-800">
                Applied In Real Engineering Builds
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeGroup.verifiedProjects.map((proj) => (
                  <span
                    key={proj}
                    className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-ink-900 shadow-sm ring-1 ring-burgundy-900/10"
                  >
                    {proj}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
