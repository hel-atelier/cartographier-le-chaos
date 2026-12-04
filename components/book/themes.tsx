import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { Plate } from '@/lib/media';
import type { Subcategory } from '@/lib/data/meta';

/*
 * Per-book hero art. Each book page picks a theme; the theme decides the cover frame and what
 * sits behind it. Colours, fonts and the rest of the restyle live in components/book/themes.css.
 *   aquamarine  fantasy x steampunk: a riveted brass porthole with gears turning behind it
 *   chaos       psychedelic x gothic: a pointed arch with an iridescent rim before a rose window
 */

export type BookTheme = 'aquamarine' | 'chaos';

// Which theme each book uses: its page and its chapters in the reader.
export const BOOK_THEMES: Record<Subcategory<'books'>, BookTheme> = {
  aquamarine: 'aquamarine',
  'je-suis-le-chaos': 'chaos',
};

// Outline of a cog: `teeth` trapezoid teeth between two radii, around a centre hole.
export function cogPath(teeth: number, outer: number, inner: number) {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const corners = [
      [inner, a],
      [outer, a + step * 0.18],
      [outer, a + step * 0.5],
      [inner, a + step * 0.68],
    ];
    for (const [r, t] of corners)
      pts.push(`${(100 + Math.cos(t) * r).toFixed(2)} ${(100 + Math.sin(t) * r).toFixed(2)}`);
  }
  return `M${pts.join(' L')} Z`;
}

function Cog({ teeth, className, style }: { teeth: number; className: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 200 200" className={`bp-cog ${className}`} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={`brass-${teeth}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--gold-container)" />
          <stop offset="0.45" stopColor="var(--gold-bright)" />
          <stop offset="1" stopColor="var(--gold)" />
        </linearGradient>
      </defs>
      <path d={cogPath(teeth, 96, 80)} fill={`url(#brass-${teeth})`} stroke="var(--gold)" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="62" fill="none" stroke="var(--gold)" strokeWidth="1.5" opacity="0.7" />
      {Array.from({ length: 6 }, (_, i) => (
        <rect
          key={i}
          x="94"
          y="40"
          width="12"
          height="40"
          rx="3"
          fill="var(--gold)"
          opacity="0.55"
          transform={`rotate(${i * 60} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="22" fill="var(--gold)" />
      <circle cx="100" cy="100" r="9" fill="var(--bg)" />
    </svg>
  );
}

// Gothic rose window: twelve petals and a ring of roundels around a centre boss, in stained-glass
// colours. The whole window drifts through the hue wheel (CSS) for the psychedelic side.
const GLASS = ['#ff3cac', '#9b4bd6', '#2b86c5', '#2fd3b0', '#f7e15a', '#ff7a3c'];

function RoseWindow() {
  return (
    <svg viewBox="0 0 200 200" className="bp-rose-window" aria-hidden="true">
      <circle cx="100" cy="100" r="98" fill="none" stroke="var(--ink)" strokeWidth="2" opacity="0.5" />
      <circle cx="100" cy="100" r="90" fill="none" stroke="var(--ink)" strokeWidth="1" opacity="0.4" />
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse
          key={`p${i}`}
          cx="100"
          cy="47"
          rx="13"
          ry="34"
          fill={GLASS[i % GLASS.length]}
          fillOpacity="0.55"
          stroke="var(--ink)"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          transform={`rotate(${i * 30} 100 100)`}
        />
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const a = ((i * 30 + 15 - 90) * Math.PI) / 180;
        return (
          <circle
            key={`r${i}`}
            cx={100 + Math.cos(a) * 82}
            cy={100 + Math.sin(a) * 82}
            r="7"
            fill={GLASS[(i + 3) % GLASS.length]}
            fillOpacity="0.6"
            stroke="var(--ink)"
            strokeOpacity="0.55"
          />
        );
      })}
      <circle
        cx="100"
        cy="100"
        r="24"
        fill={GLASS[0]}
        fillOpacity="0.5"
        stroke="var(--ink)"
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />
      <circle
        cx="100"
        cy="100"
        r="10"
        fill={GLASS[3]}
        fillOpacity="0.7"
        stroke="var(--ink)"
        strokeOpacity="0.6"
      />
    </svg>
  );
}

// The hero's cover column for one theme.
export function ThemedCover({
  theme,
  cover,
  coverPosition,
}: {
  theme: BookTheme;
  cover: Plate;
  coverPosition?: string;
}) {
  const imgStyle = coverPosition ? { objectPosition: coverPosition } : undefined;

  if (theme === 'aquamarine') {
    return (
      <div className="bp-hero-art relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-none">
        <Cog teeth={18} className="bp-cog--a" />
        <Cog teeth={12} className="bp-cog--b" />
        <Cog teeth={9} className="bp-cog--c" />
        <div className="bp-porthole lp-enter-plate">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="bp-porthole__bolt" style={{ ['--i' as string]: i }} aria-hidden="true" />
          ))}
          <div className="bp-porthole__glass">
            <Image
              src={cover.src}
              alt={cover.alt}
              priority
              sizes="(min-width: 1024px) 34vw, 85vw"
              style={imgStyle}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bp-hero-art relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none">
      <RoseWindow />
      <div className="lp-arch-wrap bp-arch lp-enter-plate">
        <div className="lp-arch">
          <Image
            src={cover.src}
            alt={cover.alt}
            priority
            sizes="(min-width: 1024px) 34vw, 85vw"
            className="lp-arch__img"
            style={imgStyle}
          />
        </div>
      </div>
    </div>
  );
}
