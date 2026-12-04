'use client';

import { useEffect, useRef, type CSSProperties, type PointerEvent } from 'react';
import { WordRings } from '@/components/layout/Canvas-Effects';

const ease = (t: number) => t * t * (3 - 2 * t);

function easedFade(top: number, bottom: number, steps = 12): string {
  const stops: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    stops.push(`rgba(0,0,0,${ease(t).toFixed(3)}) ${(t * top).toFixed(2)}%`);
  }
  for (let i = steps; i >= 0; i--) {
    const t = i / steps;
    stops.push(`rgba(0,0,0,${ease(t).toFixed(3)}) ${(100 - t * bottom).toFixed(2)}%`);
  }
  return `linear-gradient(to bottom, ${stops.join(', ')})`;
}

const FADE = easedFade(32, 22);
const maskStyle: CSSProperties = { maskImage: FADE, WebkitMaskImage: FADE };

function toCoords(fx: number, fy: number) {
  const lat = 90 - fy * 180;
  const lon = fx * 360 - 180;
  const fmt = (v: number, pos: string, neg: string) => {
    const a = Math.abs(v);
    const d = Math.floor(a);
    const m = Math.floor((a - d) * 60);
    return `${String(d).padStart(2, '0')}°${String(m).padStart(2, '0')}′${v >= 0 ? pos : neg}`;
  };
  return `${fmt(lat, 'N', 'S')} · ${fmt(lon, 'E', 'W')}`;
}

export function FooterStage() {
  const coordsRef = useRef<HTMLSpanElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    try {
      localStorage.removeItem('clc:footer-notes');
    } catch {
      // storage blocked: nothing to clean
    }
  }, []);

  // Local clock, updated once a second.
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const tick = () => {
      if (clockRef.current) clockRef.current.textContent = fmt.format(new Date());
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (coordsRef.current) {
      coordsRef.current.textContent = toCoords(
        (e.clientX - r.left) / r.width,
        (e.clientY - r.top) / r.height,
      );
    }
  };

  return (
    <div className="fs-stage" onPointerMove={onMove}>
      {/* the rings, faded top and bottom into the page */}
      <div className="absolute inset-0 overflow-hidden bg-bg-deep/70" style={maskStyle}>
        <WordRings className="absolute inset-0 h-full w-full" />
      </div>

      {/* horizon: a hairline and a soft gradient where the page ends and the rings begin */}
      <div className="fs-horizon" aria-hidden="true" />

      <div className="fs-layer" aria-hidden="true">
        <span className="fs-crop fs-crop--tl" />
        <span className="fs-crop fs-crop--tr" />
        <span className="fs-crop fs-crop--bl" />
        <span className="fs-crop fs-crop--br" />

        <div className="fs-hud fs-hud--tl">
          <span className="fs-hud__label">Carte du chaos · feuille 01</span>
          <span ref={coordsRef} className="fs-hud__value">
            00°00′N · 00°00′E
          </span>
        </div>

        <div className="fs-hud fs-hud--tr">
          <span className="fs-hud__label">Heure locale</span>
          <span ref={clockRef} className="fs-hud__value" suppressHydrationWarning>
            --:--:--
          </span>
        </div>

        <div className="fs-scale">
          <span className="fs-scale__bar">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="fs-scale__labels">
            <span>0</span>
            <span>1</span>
            <span>2</span>
            <span>∞</span>
          </span>
          <span className="fs-hud__label">Échelle 1 : ∞</span>
        </div>

        <span className="fs-vertical fs-vertical--left">Fin de la page · end of the page</span>
        <span className="fs-vertical fs-vertical--right">Fin du registre · end of the register</span>
      </div>
    </div>
  );
}
