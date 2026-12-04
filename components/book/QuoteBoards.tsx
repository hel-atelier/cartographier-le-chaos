'use client';

import { useState } from 'react';
import type { Quote } from '@/lib/data/books/types';
import { toRoman } from '@/lib/format';

const attribution = (q: Quote, bookTitle: string) =>
  q.kind === 'book'
    ? [q.speaker, q.chapter ? `Chapter ${toRoman(q.chapter)}` : undefined].filter(Boolean).join(', ') ||
      bookTitle
    : [q.author, q.source].filter(Boolean).join(', ');

function Row({
  quotes,
  reverse,
  seconds,
  bookTitle,
}: {
  quotes: readonly Quote[];
  reverse: boolean;
  seconds: number;
  bookTitle: string;
}) {
  const items = (copy: boolean) =>
    quotes.map((q, i) => (
      <li key={`${copy}-${i}`} className="bp-board__item" aria-hidden={copy || undefined}>
        <span className="bp-board__text">{q.text}</span>
        <span className="bp-board__by">{attribution(q, bookTitle)}</span>
        <span className="bp-board__dot" aria-hidden="true">
          ✦
        </span>
      </li>
    ));
  return (
    <div className="bp-board">
      <ul
        className={`bp-board__track ${reverse ? 'bp-board__track--reverse' : ''}`}
        style={{ ['--secs' as string]: `${seconds}s` }}
      >
        {items(false)}
        {items(true)}
      </ul>
    </div>
  );
}

export function QuoteBoards({ quotes, bookTitle }: { quotes: readonly Quote[]; bookTitle: string }) {
  const [paused, setPaused] = useState(false);
  const per = Math.ceil(quotes.length / 3);
  const rows = [0, 1, 2].map((r) => quotes.slice(r * per, (r + 1) * per)).filter((r) => r.length > 0);

  return (
    <div className={`flex flex-col gap-3 ${paused ? 'bp-boards--paused' : ''}`}>
      {rows.map((row, i) => (
        <Row key={i} quotes={row} reverse={i % 2 === 1} seconds={36 + i * 6} bookTitle={bookTitle} />
      ))}
      <div className="flex justify-end">
        <button
          type="button"
          className="cp-page cp-page--step"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
        >
          {paused ? 'Play the quotes' : 'Pause the quotes'}
        </button>
      </div>
    </div>
  );
}
