import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  BADGE_CARD,
  LANYARD_BADGE_URL,
  PROFILE,
} from '../data/portfolioData';

export const Hero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(false);
  const disableHeavyMotion = prefersReducedMotion || isMobileViewport;
  const wmRef = useRef<SVGSVGElement | null>(null);
  const scriptRef = useRef<HTMLDivElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const swayAnimRef = useRef<Animation | null>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px), (pointer: coarse)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Subtle interactive 3D pointer parallax across hero depth planes (desktop pointer only)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24 });

  const wmParallaxX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const wmParallaxY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const portraitParallaxX = useTransform(smoothX, [-1, 1], [10, -10]);
  const portraitParallaxY = useTransform(smoothY, [-1, 1], [6, -6]);
  const fgParallaxX = useTransform(smoothX, [-1, 1], [16, -16]);

  useEffect(() => {
    if (disableHeavyMotion || animatedRef.current) return;
    animatedRef.current = true;

    if (wmRef.current) {
      wmRef.current.animate(
        [
          { opacity: 0, transform: 'translateY(40px)', clipPath: 'inset(100% 0 0 0)' },
          { opacity: 1, transform: 'translateY(0)', clipPath: 'inset(0 0 0 0)' },
        ],
        {
          duration: 950,
          delay: 120,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'both',
        }
      );
    }

    if (scriptRef.current) {
      scriptRef.current.animate(
        [
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0 0 0 0)' },
        ],
        {
          duration: 800,
          delay: 720,
          easing: 'cubic-bezier(.5,0,.3,1)',
          fill: 'both',
        }
      );
    }

    if (badgeRef.current) {
      const drop = badgeRef.current.animate(
        [
          { opacity: 0, transform: 'translateY(-110%) rotate(7deg)' },
          { opacity: 1, transform: 'translateY(0) rotate(-2.5deg)', offset: 0.6 },
          { opacity: 1, transform: 'translateY(0) rotate(1.4deg)', offset: 0.8 },
          { opacity: 1, transform: 'translateY(0) rotate(0deg)' },
        ],
        {
          duration: 1300,
          delay: 420,
          easing: 'cubic-bezier(.2,.8,.2,1)',
          fill: 'both',
        }
      );
      drop.onfinish = () => {
        if (!badgeRef.current) return;
        swayAnimRef.current = badgeRef.current.animate(
          [{ transform: 'rotate(-1.1deg)' }, { transform: 'rotate(1.1deg)' }],
          {
            duration: 3200,
            iterations: Infinity,
            direction: 'alternate',
            easing: 'ease-in-out',
          }
        );
      };
    }

    return () => {
      swayAnimRef.current?.cancel();
    };
  }, [disableHeavyMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (disableHeavyMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleBadgeHover = () => {
    if (disableHeavyMotion || !badgeRef.current) return;
    badgeRef.current.animate(
      [
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(-6deg)', offset: 0.25 },
        { transform: 'rotate(4deg)', offset: 0.55 },
        { transform: 'rotate(-2deg)', offset: 0.8 },
        { transform: 'rotate(0deg)' },
      ],
      {
        duration: 1400,
        easing: 'ease-out',
        composite: 'add',
      }
    );
  };

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      aria-label="Hero"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="hero-studio-bg relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-20 sm:pt-24 md:min-h-[max(100svh,640px)] lg:min-h-[100svh]"
    >
      {/* Subtle architectural coordinate lines in background */}
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none absolute inset-0 opacity-35"
      />

      {/* Layer 1: Giant Wordmark + Handwritten Script */}
      <div className="relative mx-auto w-full max-w-[1440px] px-4 pt-2 sm:px-8 sm:pt-4">
        <motion.div
          style={
            disableHeavyMotion
              ? undefined
              : { x: wmParallaxX, y: wmParallaxY }
          }
          className="relative"
        >
          <svg
            ref={wmRef}
            viewBox="0 0 1440 250"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none h-[21vw] max-h-[245px] min-h-[70px] w-full overflow-visible"
          >
            <defs>
              <linearGradient id="tarun-hero-wm" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="0.52" stopColor="#fdf4f6" stopOpacity="0.92" />
                <stop offset="1" stopColor="#f7d8df" stopOpacity="0.28" />
              </linearGradient>
            </defs>
            <text
              x="14"
              y="212"
              textLength="1412"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#tarun-hero-wm)"
              style={{
                fontFamily: "'Inter Tight', sans-serif",
                fontWeight: 900,
                fontSize: '264px',
                letterSpacing: '-6px',
              }}
            >
              {PROFILE.wordmark}
            </text>
          </svg>

          <h1 className="sr-only">
            {PROFILE.name} — Full Stack Developer | AI &amp; Data Science | Embedded Systems &amp; Edge AI
          </h1>

          {/* Handwritten "full-stack" script */}
          <div
            ref={scriptRef}
            aria-hidden="true"
            className="font-script pointer-events-none absolute left-[4%] top-[54%] z-30 select-none text-[10vw] leading-none text-white sm:left-[6%] sm:top-[52%] sm:text-[56px] md:text-[74px]"
            style={{
              transform: 'rotate(-8deg)',
              transformOrigin: '0 50%',
              textShadow: '0 2px 14px rgba(0, 0, 0, 0.22)',
            }}
          >
            {PROFILE.scriptTag}
          </div>
        </motion.div>
      </div>

      {/* Layer 2: Center Cutout Portrait overlapping the wordmark (Zero laptop in initial viewport) */}
      <motion.div
        style={
          disableHeavyMotion
            ? undefined
            : { x: portraitParallaxX, y: portraitParallaxY }
        }
        className="pointer-events-none relative z-20 mx-auto -mt-4 flex w-full max-w-6xl flex-1 items-end justify-center px-4 md:absolute md:inset-x-0 md:bottom-0 md:mt-0"
      >
        <div className="relative aspect-[863/1024] max-h-[430px] min-h-[240px] w-[min(86vw,380px)] sm:max-h-[520px] sm:w-[min(78vw,460px)] md:h-[82svh] md:max-h-[780px] md:w-[min(78vw,640px)] lg:h-[88svh] lg:max-h-[870px] lg:w-[750px]">
          <picture className="block h-full w-full">
            <source srcSet={PROFILE.cutoutWebpSrc} type="image/webp" />
            <img
              src={PROFILE.cutoutSrc}
              width={863}
              height={1024}
              fetchPriority="high"
              decoding="async"
              alt="Tarun V, Full Stack Developer and B.Tech Artificial Intelligence and Data Science student at Rathinam Technical Campus"
              className="h-full w-full object-contain object-bottom drop-shadow-[0_28px_52px_rgba(39,3,11,0.3)]"
              style={{
                WebkitMaskImage:
                  'linear-gradient(180deg, #000 0%, #000 80%, transparent 100%)',
                maskImage:
                  'linear-gradient(180deg, #000 0%, #000 80%, transparent 100%)',
              }}
            />
          </picture>
        </div>
      </motion.div>

      {/* Layer 3: Engineering Identity Card + Scroll Hint */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-col items-center gap-4 px-4 pb-6 pt-2 sm:px-8 sm:pb-7 md:flex-row md:items-end md:justify-between md:pt-0">
        <motion.div
          style={disableHeavyMotion ? undefined : { x: fgParallaxX }}
          className="w-full max-w-sm break-words rounded-2xl border border-burgundy-900/12 bg-white/92 px-4 py-3.5 text-ink-900 shadow-[0_14px_34px_-14px_rgba(74,9,24,0.2)] backdrop-blur-md"
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" aria-hidden="true" />
            <span className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-burgundy-800">
              {PROFILE.discipline}
            </span>
          </div>
          <p className="mt-1.5 text-sm font-bold leading-snug text-ink-900 sm:text-sm">
            {PROFILE.role}
          </p>
          <p className="mt-1 text-sm leading-snug text-ink-700 sm:text-xs">
            {PROFILE.supportingText}
          </p>
        </motion.div>

        {/* Scroll hint with crisp opaque backdrop */}
        <button
          type="button"
          onClick={scrollToWork}
          className="mx-auto flex min-h-[44px] flex-col items-center justify-center gap-1.5 rounded-full border border-burgundy-900/12 bg-[#fdfbf7] px-5 py-2.5 text-[var(--hint-ink)] shadow-[0_10px_24px_-8px_rgba(39,3,11,0.22)] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-700 md:mx-0"
        >
          <div className="hint-drip-track" aria-hidden="true">
            <div className="hint-drip-bead" />
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
            scroll into the 3D showcase
          </span>
        </button>

        {/* Right spacer balancing lanyard column on desktop */}
        <div className="hidden w-[260px] lg:block" aria-hidden="true" />
      </div>

      {/* Hanging Engineer ID Lanyard Card (Enlarged for visual impact & readability) */}
      <div
        ref={badgeRef}
        className="pointer-events-none absolute right-[-20px] top-[-84px] z-30 hidden w-[250px] origin-top md:block lg:right-[-24px] lg:top-[-145px] lg:w-[420px] xl:right-0 xl:top-[-165px] xl:w-[490px]"
      >
        <div
          onPointerEnter={handleBadgeHover}
          className="pointer-events-auto relative cursor-grab"
        >
          <img
            src={LANYARD_BADGE_URL}
            alt=""
            aria-hidden="true"
            className="w-full select-none object-contain"
          />
          <div
            className="absolute text-[#141615]"
            style={{
              left: '29.5%',
              top: '52%',
              width: '41%',
              height: '38%',
              padding: '4% 3.5% 0',
            }}
          >
            <div className="flex items-start justify-between">
              <h2 className="text-[clamp(14px,1.55vw,22px)] font-extrabold uppercase leading-[0.94] tracking-tight">
                {BADGE_CARD.headingLine1}
                <br />
                {BADGE_CARD.headingLine2}
              </h2>
              <span className="text-[clamp(8px,0.75vw,11px)] font-bold">
                {BADGE_CARD.year}
              </span>
            </div>

            <div className="mt-[4.5%] border-t border-[#222] pt-[3%] text-[clamp(7px,0.68vw,9.5px)] font-bold uppercase tracking-wide">
              {BADGE_CARD.role}
            </div>

            <div className="mx-auto my-[5%] aspect-[92/112] w-[39%] overflow-hidden rounded-[5px] bg-[#dfe4e1] ring-1 ring-black/10">
              <picture className="block h-full w-full">
                <source srcSet={PROFILE.cutoutWebpSrc} type="image/webp" />
                <img
                  src={PROFILE.cutoutSrc}
                  width={863}
                  height={1024}
                  decoding="async"
                  alt="Tarun V portrait on engineer ID badge"
                  className="h-full w-full object-cover object-top"
                />
              </picture>
            </div>

            <div className="space-y-[2.2%]">
              {BADGE_CARD.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-end justify-between gap-1 border-b border-dotted border-[#333] pb-[1.5%] text-[clamp(6.5px,0.64vw,9px)] font-bold"
                >
                  <span className="shrink-0">{row.label}</span>
                  <b className="truncate font-semibold">{row.value}</b>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
