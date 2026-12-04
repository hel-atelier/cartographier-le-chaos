'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { GlitchStripEngine } from '@/lib/glitch/engine';
import { FOOTER_RINGS } from '@/lib/rings/presets';
import { WordRingsEngine, type RingSpec, type WordRingsOptions } from '@/lib/rings/engine';

interface CanvasEngine {
  start(): void;
  destroy(): void;
}

// Creates an engine for the canvas on mount and whenever `key` changes, and
// destroys it on cleanup. `key` must be a primitive so inline props don't
// restart the engine on every render.
function useCanvasEngine(create: (canvas: HTMLCanvasElement) => CanvasEngine, key: string) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const createRef = useRef(create);

  useEffect(() => {
    createRef.current = create;
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const engine = createRef.current(canvas);
    engine.start();

    return () => engine.destroy();
  }, [key]);

  return canvasRef;
}


// engines rebuild with the matching tokens whenever either changes.
const DARK_QUERY = '(prefers-color-scheme: dark)';
function subscribeTheme(onChange: () => void) {
  const mql = window.matchMedia(DARK_QUERY);
  mql.addEventListener('change', onChange);
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-book-theme'] });
  return () => {
    mql.removeEventListener('change', onChange);
    mo.disconnect();
  };
}
function useScheme() {
  return useSyncExternalStore(
    subscribeTheme,
    () =>
      `${window.matchMedia(DARK_QUERY).matches ? 'dark' : 'light'}|${document.documentElement.dataset.bookTheme ?? ''}`,
    () => 'light|',
  );
}

function token(el: Element, name: string, alpha = 1) {
  const hex = getComputedStyle(el).getPropertyValue(name).trim();
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
  if (!m) return undefined;
  const [r, g, b] = m.slice(1).map((h) => parseInt(h, 16));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const defined = <T extends object>(o: T) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined)) as Partial<T>;

interface WordRingsProps {
  className?: string;
  // Defaults to the footer rings.
  rings?: readonly RingSpec[];
  options?: Omit<WordRingsOptions, 'rings'>;
}

export function WordRings({ className, rings = FOOTER_RINGS, options }: WordRingsProps) {
  const config = JSON.stringify({ ...options, rings });
  const scheme = useScheme();
  const canvasRef = useCanvasEngine((canvas) => {
    const themed = defined({
      ink: token(canvas, '--ink', 0.45),
      block: token(canvas, '--ink', 0.78),
      paper: token(canvas, '--bg-deep'),
    });
    return new WordRingsEngine(canvas, { ...themed, ...(JSON.parse(config) as WordRingsOptions) });
  }, `${config}|${scheme}`);

  return <canvas ref={canvasRef} className={`font-mono ${className ?? ''}`} aria-hidden="true" />;
}

const GLITCH_WORDS = FOOTER_RINGS.flatMap((ring) => ring.words);

interface GlitchStripProps {
  className?: string;
}

export function GlitchStrip({ className }: GlitchStripProps) {
  const scheme = useScheme();
  const canvasRef = useCanvasEngine(
    (canvas) =>
      new GlitchStripEngine(canvas, {
        words: GLITCH_WORDS,
        ...defined({
          paper: token(canvas, '--ink'),
          ink: token(canvas, '--bg'),
          dim: token(canvas, '--ink', 0.35),
        }),
      }),
    `glitch-strip|${scheme}`,
  );

  return <canvas ref={canvasRef} className={`font-mono ${className ?? ''}`} aria-hidden="true" />;
}
