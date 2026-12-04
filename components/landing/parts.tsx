import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { DIRECTIONS, type Direction } from '@/lib/data/landing';

/* Small building blocks shared by the landing sections. */

function NouveauCorner({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path d="M4 116 V40 C4 18 18 4 40 4 H116" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 116 V44 C10 24 24 10 44 10 H116" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
      <path
        d="M16 96 C14 60 30 30 62 22 C80 18 92 26 90 38 C88 48 76 50 72 42 C69 36 75 30 80 34"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path d="M30 70 C40 62 52 62 58 70 C50 74 38 76 30 70 Z" fill="currentColor" opacity="0.35" />
      <circle cx="16" cy="100" r="2.4" fill="currentColor" />
      <circle cx="100" cy="16" r="2.4" fill="currentColor" />
    </svg>
  );
}

// Gold art nouveau frame around a block
export function NouveauFrame({ className = '' }: { className?: string }) {
  return (
    <div className={`lp-frame ${className}`} aria-hidden="true">
      <NouveauCorner className="lp-frame__corner lp-frame__corner--tl" />
      <NouveauCorner className="lp-frame__corner lp-frame__corner--tr" />
      <NouveauCorner className="lp-frame__corner lp-frame__corner--bl" />
      <NouveauCorner className="lp-frame__corner lp-frame__corner--br" />
    </div>
  );
}

// Brass gauge whose needle swings to the drawer that holds the most entries.
export function BrassDial({
  labels,
  pointTo,
  className = '',
}: {
  labels: string[];
  pointTo: number;
  className?: string;
}) {
  // Labels sit on a 180deg arc from -90 (left) to +90 (right).
  const step = 180 / Math.max(labels.length - 1, 1);
  const angle = -90 + pointTo * step;
  return (
    <div className={`lp-dial ${className}`} aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="56" className="lp-dial__rim" />
        <circle cx="60" cy="60" r="47" className="lp-dial__face" />
        {Array.from({ length: 19 }, (_, i) => {
          const a = ((-90 + i * 10 - 90) * Math.PI) / 180;
          const r1 = i % 3 === 0 ? 37 : 41;
          return (
            <line
              key={i}
              x1={60 + Math.cos(a) * r1}
              y1={60 + Math.sin(a) * r1}
              x2={60 + Math.cos(a) * 45}
              y2={60 + Math.sin(a) * 45}
              className="lp-dial__tick"
            />
          );
        })}
        {labels.map((label, i) => {
          const a = ((-90 + i * step - 90) * Math.PI) / 180;
          return (
            <text
              key={label}
              x={60 + Math.cos(a) * 28}
              y={60 + Math.sin(a) * 28 + 3}
              className="lp-dial__label"
            >
              {label}
            </text>
          );
        })}
        <g className="lp-dial__needle" style={{ ['--a' as string]: `${angle}deg` }}>
          <path d="M60 62 L58.4 60 L60 20 L61.6 60 Z" />
        </g>
        <circle cx="60" cy="60" r="4.5" className="lp-dial__hub" />
        {[45, 135, 225, 315].map((d) => (
          <circle
            key={d}
            cx={60 + Math.cos((d * Math.PI) / 180) * 52}
            cy={60 + Math.sin((d * Math.PI) / 180) * 52}
            r="1.8"
            className="lp-dial__rivet"
          />
        ))}
      </svg>
    </div>
  );
}

// Postage stamp
export function Stamp({
  src,
  className = '',
  value,
}: {
  src: StaticImageData;
  className?: string;
  value: string;
}) {
  return (
    <div className={`lp-stamp ${className}`} aria-hidden="true">
      <div className="lp-stamp__inner">
        <Image src={src} alt="" sizes="160px" className="lp-stamp__img" />
        <span className="lp-stamp__value">{value}</span>
      </div>
    </div>
  );
}

export function Tape({ className = '' }: { className?: string }) {
  return <span className={`lp-tape ${className}`} aria-hidden="true" />;
}

export function VerticalText({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`lp-vertical ${className}`} aria-hidden="true">
      {children}
    </span>
  );
}

export function Ghost({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`lp-ghost ${className}`} aria-hidden="true">
      {children}
    </span>
  );
}

export function PixelRule() {
  return <div className="lp-pixel-rule" aria-hidden="true" />;
}

export function SectionHead({ fr, en, id }: { fr: string; en: string; id: string }) {
  return (
    <header className="flex flex-col gap-3">
      <h2 id={id} className="flex flex-col gap-1">
        <span className="font-gothic text-[clamp(2.4rem,5vw,3.8rem)] leading-[0.95] text-ink">{fr}</span>
        <span className="text-lg font-semibold tracking-tight text-muted">{en}</span>
      </h2>
    </header>
  );
}

export function ButtonLink({
  href,
  children,
  variant = 'filled',
}: {
  href: string;
  children: ReactNode;
  variant?: 'filled' | 'tonal' | 'text';
}) {
  return (
    <Link href={href} className={`lp-btn lp-btn--${variant}`}>
      {children}
    </Link>
  );
}

const ENGRAVINGS: { d: Direction; path: 'cw' | 'ccw'; offset: string }[] = [
  { d: 'w', path: 'cw', offset: '25%' },
  { d: 'n', path: 'cw', offset: '50%' },
  { d: 'e', path: 'cw', offset: '75%' },
  { d: 's', path: 'ccw', offset: '50%' },
];

export function CompassRose({ pointTo, className = '' }: { pointTo?: Direction; className?: string }) {
  const uid = `rose-${pointTo ?? 'free'}`;
  const ticks = Array.from({ length: 32 }, (_, i) => i * 11.25);
  return (
    <div className={`lp-rose ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="96" className="lp-rose__rim" />
        <circle cx="100" cy="100" r="83" className="lp-rose__face" />
        <circle cx="100" cy="100" r="62" className="lp-rose__ring" />
        {ticks.map((deg) => {
          const a = ((deg - 90) * Math.PI) / 180;
          const r1 = deg % 90 === 0 ? 69 : deg % 45 === 0 ? 73 : 77;
          return (
            <line
              key={deg}
              x1={100 + Math.cos(a) * r1}
              y1={100 + Math.sin(a) * r1}
              x2={100 + Math.cos(a) * 82}
              y2={100 + Math.sin(a) * 82}
              className="lp-rose__tick"
            />
          );
        })}
        {/* intercardinal points */}
        {[45, 135, 225, 315].map((deg) => (
          <path
            key={deg}
            d="M100 52 L106 100 L94 100 Z"
            transform={`rotate(${deg} 100 100)`}
            className="lp-rose__point lp-rose__point--minor"
          />
        ))}
        {/* cardinal points, split light/dark */}
        {[0, 90, 180, 270].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 100 100)`}>
            <path d="M100 30 L100 100 L91 100 Z" className="lp-rose__point lp-rose__point--light" />
            <path d="M100 30 L109 100 L100 100 Z" className="lp-rose__point lp-rose__point--dark" />
          </g>
        ))}
        {/* Direction names engraved on the rim */}
        <defs>
          <path id={`${uid}-cw`} d="M100 189.5 A89.5 89.5 0 1 1 100 10.5 A89.5 89.5 0 1 1 100 189.5" />
          <path id={`${uid}-ccw`} d="M100 10.5 A89.5 89.5 0 1 0 100 189.5 A89.5 89.5 0 1 0 100 10.5" />
        </defs>
        {ENGRAVINGS.map(({ d, path, offset }) =>
          (['lp-rose__engrave-light', 'lp-rose__engrave'] as const).map((cls) => (
            <text
              key={`${d}-${cls}`}
              className={`${cls} lp-rose__letter--${d}`}
              dy={cls === 'lp-rose__engrave-light' ? 0.8 : 0}
            >
              <textPath
                href={`#${uid}-${path}`}
                startOffset={offset}
                textAnchor="middle"
                dominantBaseline="central"
              >
                {DIRECTIONS[d].fr}
              </textPath>
            </text>
          )),
        )}
        <g
          className="lp-rose__needle"
          style={pointTo ? { transform: `rotate(${DIRECTIONS[pointTo].angle}deg)` } : undefined}
        >
          <path d="M100 22 L104 100 L96 100 Z" className="lp-rose__needle-n" />
          <path d="M100 178 L104 100 L96 100 Z" className="lp-rose__needle-s" />
        </g>
        <circle cx="100" cy="100" r="7" className="lp-rose__hub" />
        <circle cx="100" cy="100" r="2.5" className="lp-rose__pin" />
      </svg>
    </div>
  );
}
