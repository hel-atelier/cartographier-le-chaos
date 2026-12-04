'use client';

import { useRef } from 'react';
import { publicAsset } from '@/lib/media';
import type { Character } from '@/lib/data/books/types';
import { toRoman } from '@/lib/format';

// Mugshot carousel: a native horizontal scroller with snap points
export function CharacterCarousel({ characters }: { characters: readonly Character[] }) {
  const track = useRef<HTMLUListElement>(null);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('li');
    const amount = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col gap-6">
      <ul
        ref={track}
        className="bp-cast"
        tabIndex={0}
        aria-label="Characters, scroll sideways"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            step(1);
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            step(-1);
          }
        }}
      >
        {characters.map((c, i) => (
          <li key={c.image} className="bp-mug">
            <div className="bp-mug__frame">
              {/* eslint-disable-next-line @next/next/no-img-element -- files in public/ are edited without code changes, so their size isn't known at build time */}
              <img
                src={publicAsset(c.image)}
                alt={`Portrait of ${c.name}`}
                className="bp-mug__img"
                loading="lazy"
              />
              <span className="bp-mug__ruler" aria-hidden="true" />
            </div>
            <div className="bp-mug__placard">
              <span className="bp-mug__no">No. {toRoman(i + 1)}</span>
              <span className="bp-mug__name">{c.name}</span>
              <span className="bp-mug__role">{c.role}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          className="cp-page cp-page--step"
          onClick={() => step(-1)}
          aria-label="Previous characters"
        >
          <span aria-hidden="true">←</span>
        </button>
        <button
          type="button"
          className="cp-page cp-page--step"
          onClick={() => step(1)}
          aria-label="Next characters"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
