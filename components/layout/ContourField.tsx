'use client';

import { useEffect, useRef } from 'react';

type Variant = 'page' | 'plate';

interface Peak {
  x: number; // fraction of width
  y: number; // fraction of height
  rings: number;
}

// Shapes and strokes per variant.
// two peaks in the --contour tone, one loop picked out in --primary.
const VARIANTS: Record<
  Variant,
  {
    peaks: Peak[];
    step: (w: number, h: number) => number;
    stretch: number;
    accentRing: number;
    line: { token: string; alpha: number; width: number };
    accent: { token: string; alpha: number; width: number };
  }
> = {
  page: {
    peaks: [
      { x: 0.72, y: 0.36, rings: 11 },
      { x: 0.18, y: 0.86, rings: 7 },
    ],
    step: (w, h) => 22 * Math.max(1, Math.min(w, h) / 430),
    stretch: 1.35,
    accentRing: 5,
    line: { token: '--contour', alpha: 1, width: 1 },
    accent: { token: '--primary', alpha: 0.7, width: 1.4 },
  },
  plate: {
    peaks: [
      { x: 0.66, y: 0.42, rings: 13 },
      { x: 0.12, y: 0.9, rings: 8 },
    ],
    step: (w, h) => Math.min(w, h) / 22,
    stretch: 1.4,
    accentRing: 6,
    line: { token: '--gold-bright', alpha: 0.42, width: 0.9 },
    accent: { token: '--primary', alpha: 0.75, width: 1.4 },
  },
};

export function ContourField({
  className = '',
  variant = 'plate',
}: {
  className?: string;
  variant?: Variant;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const v = VARIANTS[variant];

    const draw = () => {
      const { width, height } = canvas.getBoundingClientRect();
      if (width === 0 || height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const styles = getComputedStyle(canvas);
      const color = (token: string) => styles.getPropertyValue(token).trim();
      const step = v.step(width, height);

      v.peaks.forEach((peak, pi) => {
        const px = width * peak.x;
        const py = height * peak.y;
        for (let i = 1; i <= peak.rings; i++) {
          const base = i * step;
          ctx.beginPath();
          for (let a = 0; a <= Math.PI * 2 + 0.01; a += Math.PI / 90) {
            const wobble = 1 + 0.09 * Math.sin(a * 3 + i * 0.7 + pi) + 0.05 * Math.sin(a * 5 - i * 0.4);
            const x = px + Math.cos(a) * base * v.stretch * wobble;
            const y = py + Math.sin(a) * base * wobble;
            if (a === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          const stroke = pi === 0 && i === v.accentRing ? v.accent : v.line;
          ctx.strokeStyle = color(stroke.token);
          ctx.globalAlpha = stroke.alpha;
          ctx.lineWidth = stroke.width;
          ctx.stroke();
        }
      });
      ctx.globalAlpha = 1;
    };

    let frame = 0;
    let force = false;
    let lastW = -1;
    let lastH = -1;
    const schedule = (recolour: boolean) => {
      force ||= recolour;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const { width, height } = canvas.getBoundingClientRect();
        if (!force && width === lastW && height === lastH) return;
        force = false;
        lastW = width;
        lastH = height;
        draw();
      });
    };
    const onResize = () => schedule(false);
    const onRecolour = () => schedule(true);

    draw();
    ({ width: lastW, height: lastH } = canvas.getBoundingClientRect());
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    mql.addEventListener('change', onRecolour);
    const mo = new MutationObserver(onRecolour);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-book-theme'] });
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      mql.removeEventListener('change', onRecolour);
      mo.disconnect();
    };
  }, [variant]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

export function PageBackground() {
  return (
    <div aria-hidden="true" className="page-ground pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <ContourField variant="page" className="absolute inset-0 h-full w-full" />
      <span className="page-glow page-glow--gold" />
      <span className="page-glow page-glow--blue" />
    </div>
  );
}
