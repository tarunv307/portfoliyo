import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, FolderGit2, Github, Search, AlertCircle } from 'lucide-react';
import { EXCLUDED_FEATURED_REPOS, PROFILE } from '../data/portfolioData';
import type { GitHubRepo } from '../types/portfolio';

const FRAGMENT_REPO_NAMES = new Set([
  'aboutus.jsx',
  'app.css',
  'apps.css',
  'cartslice.jsx',
  'productlist.jsx',
  'readme.md',
  'jsx.app',
]);

const INITIAL_VISIBLE_COUNT = 9;

export const GitHubProjects: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepos() {
      try {
        setStatus('loading');
        const response = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?per_page=100&sort=updated`,
          {
            signal: controller.signal,
            headers: {
              Accept: 'application/vnd.github+json',
            },
          }
        );

        if (!response.ok) {
          throw new Error(`GitHub API returned ${response.status}`);
        }

        const data: unknown = await response.json();
        if (!Array.isArray(data)) {
          throw new Error('Unexpected GitHub API payload');
        }

        const filtered = (data as GitHubRepo[])
          .filter((repo) => {
            const lower = repo.name.toLowerCase();
            return (
              !repo.fork &&
              !EXCLUDED_FEATURED_REPOS.has(lower) &&
              !FRAGMENT_REPO_NAMES.has(lower)
            );
          })
          .sort((a, b) => {
            // Prioritize repositories with live homepages or recent updates
            const aHasHome = a.homepage ? 1 : 0;
            const bHasHome = b.homepage ? 1 : 0;
            if (aHasHome !== bHasHome) return bHasHome - aHasHome;
            return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
          });

        setRepos(filtered);
        setStatus('success');
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setStatus('error');
        }
      }
    }

    loadRepos();
    return () => controller.abort();
  }, []);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    return [
      'All',
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([lang]) => lang),
    ];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return repos.filter((repo) => {
      const matchesLang =
        selectedLanguage === 'All' || repo.language === selectedLanguage;
      if (!matchesLang) return false;
      if (!q) return true;
      const inName = repo.name.toLowerCase().includes(q);
      const inDesc = (repo.description ?? '').toLowerCase().includes(q);
      const inLang = (repo.language ?? '').toLowerCase().includes(q);
      const inTopics = (repo.topics ?? []).some((t) => t.toLowerCase().includes(q));
      return inName || inDesc || inLang || inTopics;
    });
  }, [repos, searchQuery, selectedLanguage]);

  const displayedRepos =
    showAll || searchQuery.trim() !== '' || selectedLanguage !== 'All'
      ? filteredRepos
      : filteredRepos.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section
      id="more-projects"
      aria-labelledby="more-projects-heading"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:scroll-mt-24 sm:px-8 sm:py-16 lg:py-24"
    >
      <div className="flex flex-col justify-between gap-6 border-b border-burgundy-900/15 pb-8 md:flex-row md:items-end">
        <div className="min-w-0">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-burgundy-700">
            Open Source &amp; Experiments
          </p>
          <h2
            id="more-projects-heading"
            className="mt-2 break-words font-display text-3xl font-extrabold uppercase tracking-tight text-ink-900 sm:text-5xl lg:text-6xl"
          >
            MORE PROJECTS
          </h2>
          <p className="mt-2 max-w-xl break-words text-base leading-relaxed text-ink-700">
            Public repositories fetched directly from GitHub, excluding the featured case studies above.
          </p>
        </div>

        <a
          href={`${PROFILE.githubUrl}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-burgundy-900/20 bg-cream-100 px-5 py-2.5 text-xs font-semibold text-ink-900 transition hover:bg-burgundy-800 hover:text-cream-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          <span>View All Repositories on GitHub</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Search and Language Filter */}
      {status === 'success' && (
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
              aria-hidden="true"
            />
            <label htmlFor="repo-search" className="sr-only">
              Search GitHub repositories
            </label>
            <input
              id="repo-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search repositories, languages, or topics..."
              className="min-h-[44px] w-full rounded-xl border border-burgundy-900/15 bg-white py-2.5 pl-10 pr-4 text-base text-ink-900 placeholder:text-ink-500/70 focus:border-burgundy-700 focus:outline-none focus:ring-2 focus:ring-burgundy-700/20 sm:text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by programming language">
            {languages.map((lang) => {
              const active = selectedLanguage === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setSelectedLanguage(lang)}
                  className={`inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 font-mono text-xs transition sm:min-h-[34px] sm:px-3 sm:py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700 ${
                    active
                      ? 'bg-burgundy-800 text-cream-50'
                      : 'border border-burgundy-900/15 bg-cream-100 text-ink-700 hover:bg-cream-200'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* States */}
      {status === 'loading' && (
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-40 animate-pulse rounded-2xl border border-burgundy-900/10 bg-cream-100/70 p-5"
            />
          ))}
        </div>
      )}

      {status === 'error' && (
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-burgundy-900/15 bg-cream-100 p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-burgundy-800" aria-hidden="true" />
            <div>
              <h3 className="text-sm font-semibold text-ink-900">
                GitHub repository feed temporarily unavailable
              </h3>
              <p className="mt-1 text-xs text-ink-700">
                Public repositories could not be retrieved right now. Browse the complete repository list directly on GitHub.
              </p>
            </div>
          </div>
          <a
            href={`${PROFILE.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-burgundy-800 px-4 py-2.5 text-xs font-semibold text-cream-50 transition hover:bg-burgundy-900"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>Open GitHub Profile</span>
          </a>
        </div>
      )}

      {status === 'success' && filteredRepos.length === 0 && (
        <div className="mt-10 rounded-2xl border border-burgundy-900/10 bg-cream-100/60 p-8 text-center">
          <p className="text-sm font-medium text-ink-900">
            No repositories matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedLanguage('All');
            }}
            className="mt-3 rounded-full bg-burgundy-800 px-4 py-1.5 text-xs font-semibold text-cream-50"
          >
            Reset Filters
          </button>
        </div>
      )}

      {status === 'success' && displayedRepos.length > 0 && (
        <>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displayedRepos.map((repo) => (
              <article
                key={repo.id}
                className="flex flex-col justify-between rounded-2xl border border-burgundy-900/12 bg-white p-5 transition hover:border-burgundy-700/40 hover:shadow-editorial"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <FolderGit2 className="h-4 w-4 shrink-0 text-burgundy-700" aria-hidden="true" />
                      <h3 className="truncate font-display text-base font-bold text-ink-900">
                        {repo.name}
                      </h3>
                    </div>
                    {repo.language && (
                      <span className="shrink-0 rounded-md bg-cream-100 px-2 py-0.5 font-mono text-[10px] font-medium text-burgundy-800">
                        {repo.language}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 break-words text-base leading-relaxed text-ink-700 sm:text-sm">
                    {repo.description ?? 'Public repository on GitHub.'}
                  </p>

                  {repo.topics && repo.topics.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {repo.topics.slice(0, 4).map((topic) => (
                        <span
                          key={topic}
                          className="rounded border border-burgundy-900/10 bg-cream-50 px-2 py-0.5 font-mono text-[10px] text-ink-700"
                        >
                          #{topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-burgundy-900/10 pt-3">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded text-xs font-semibold text-burgundy-800 hover:underline sm:min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Repository</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>

                  {repo.homepage && repo.homepage.startsWith('http') && (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 font-mono text-[11px] font-medium text-ink-700 hover:text-burgundy-800 hover:underline sm:min-h-[32px]"
                    >
                      <span>Live</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {filteredRepos.length > INITIAL_VISIBLE_COUNT &&
            searchQuery.trim() === '' &&
            selectedLanguage === 'All' && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-burgundy-900/20 bg-cream-100 px-6 py-2.5 text-xs font-semibold text-ink-900 transition hover:bg-burgundy-800 hover:text-cream-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700"
                >
                  {showAll
                    ? 'Show Fewer Repositories'
                    : `Show All ${filteredRepos.length} Repositories`}
                </button>
              </div>
            )}
        </>
      )}
    </section>
  );
};
