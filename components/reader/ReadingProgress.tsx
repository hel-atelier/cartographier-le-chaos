'use client';

import { useEffect, useRef } from 'react';

export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bar.current;
    const prose = el?.closest('article')?.querySelector<HTMLElement>('.rd-prose');
    if (!el || !prose) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = prose.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight - top) / Math.max(1, height)));
      el.style.setProperty('--p', p.toFixed(4));
      el.setAttribute('aria-valuenow', String(Math.round(p * 100)));
      el.toggleAttribute('data-done', p >= 1);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const ro = new ResizeObserver(schedule);
    ro.observe(prose);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      ref={bar}
      className="rd-progress"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      <span className="rd-progress__fill" />
    </div>
  );
}
