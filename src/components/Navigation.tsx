import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavLinkItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavLinkItem[] = [
  { id: 'hero', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'more-projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const Navigation: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('hero');
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-4xl">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto flex items-center justify-between gap-3 rounded-full border px-3 py-1.5 transition-all duration-300 sm:px-5 sm:py-2 ${
            scrolled
              ? 'border-burgundy-900/15 bg-white/90 text-ink-900 shadow-[0_14px_34px_-12px_rgba(74,9,24,0.22)] backdrop-blur-md'
              : 'border-white/30 bg-white/85 text-ink-900 shadow-[0_10px_28px_-10px_rgba(39,3,11,0.25)] backdrop-blur-md'
          }`}
        >
          {/* Minimal Monogram */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('hero');
            }}
            className="inline-flex items-center gap-2 rounded-full px-2 py-1 text-xs font-bold tracking-[0.14em] text-burgundy-950 transition hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-burgundy-900 text-[10px] font-extrabold text-cream-50">
              TV
            </span>
            <span className="hidden xs:inline sm:inline">{PROFILE.wordmark}</span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.id);
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-tight transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700 ${
                      active
                        ? 'bg-burgundy-900 text-cream-50 shadow-sm'
                        : 'text-ink-700 hover:bg-burgundy-900/8 hover:text-burgundy-950'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-900 transition hover:bg-burgundy-900/10 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Mobile Dropdown Panel */}
        {mobileOpen && (
          <div className="pointer-events-auto mt-2 rounded-2xl border border-burgundy-900/15 bg-white/95 p-2 shadow-editorial backdrop-blur-md md:hidden">
            <ul className="grid grid-cols-1 gap-1">
              {NAV_ITEMS.map((item) => {
                const active = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(item.id);
                      }}
                      className={`block rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                        active
                          ? 'bg-burgundy-900 text-cream-50'
                          : 'text-ink-900 hover:bg-cream-100'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};
