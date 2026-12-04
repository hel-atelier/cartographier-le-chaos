'use client';

import { useEffect, useId, useState } from 'react';

/*
 * The About page's interactive bits and easter eggs (data: EGGS in lib/data/about.ts):
 *   Ink           a word in invisible ink; hover, focus or tap reveals its note
 *   SealEnvelope  a sealed envelope; pressing the seal enough times breaks it and opens the letter
 *   SecretWord    typing the secret word (or the Konami code) stirs the map and shows a note
 *   ConsoleNote   a message in the browser console, once per visit
 * Everything here cleans up in its effects, so a page Cache Components keeps hidden stays inert.
 */

export function Ink({ word, note }: { word: string; note: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <span className="ab-ink" data-open={open || undefined}>
      <button
        type="button"
        className="ab-ink__word"
        aria-expanded={open}
        aria-describedby={id}
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setOpen(false)}
      >
        {word}
      </button>
      <span id={id} role="note" className="ab-ink__note">
        {note}
      </span>
    </span>
  );
}

// Crack lines drawn across the seal, one more per press (viewBox 0 0 100 100).
const CRACKS = [
  'M50 50 L28 22',
  'M50 50 L78 30',
  'M50 50 L70 80',
  'M50 50 L24 70',
  'M50 50 L50 12',
  'M50 50 L88 56',
];

// Wobbly wax outline around the centre.
const WAX = (() => {
  const pts: string[] = [];
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const r = 44 + (i % 2 ? 2.6 : -1.4) + Math.sin(i * 1.7) * 1.4;
    pts.push(`${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
})();

function Seal({ presses }: { presses: number }) {
  return (
    <svg viewBox="0 0 100 100" className="ab-seal__wax" aria-hidden="true">
      <path d={WAX} className="ab-seal__blob" />
      <circle cx="50" cy="50" r="31" className="ab-seal__ring" />
      <text x="50" y="50" className="ab-seal__mono" textAnchor="middle" dominantBaseline="central">
        C
      </text>
      {CRACKS.map((d, i) => (
        <path key={d} d={d} className="ab-seal__crack" style={{ opacity: presses > i ? 1 : 0 }} />
      ))}
    </svg>
  );
}

export function SealEnvelope({
  clicks,
  letter,
}: {
  clicks: number;
  letter: { title: string; body: string; signoff: string };
}) {
  const [presses, setPresses] = useState(0);
  const open = presses >= clicks;

  return (
    <div className="ab-envelope" data-open={open || undefined}>
      <div className="ab-envelope__back" aria-hidden="true" />
      <div className="ab-envelope__letter" aria-hidden={!open} inert={!open}>
        <p className="ab-envelope__title font-gothic">{letter.title}</p>
        <p className="ab-envelope__body">{letter.body}</p>
        <p className="ab-envelope__sign">{letter.signoff}</p>
      </div>
      <div className="ab-envelope__front" aria-hidden="true" />
      <div className="ab-envelope__flap" aria-hidden="true" />

      {open ? (
        <div className="ab-seal ab-seal--broken" aria-hidden="true">
          <span className="ab-seal__half ab-seal__half--l">
            <Seal presses={CRACKS.length} />
          </span>
          <span className="ab-seal__half ab-seal__half--r">
            <Seal presses={CRACKS.length} />
          </span>
        </div>
      ) : (
        <button
          type="button"
          className="ab-seal"
          aria-label="A wax seal, pressed shut"
          onClick={() => setPresses((n) => n + 1)}
        >
          {/* re-keyed per press so the wobble replays */}
          <span key={presses} className={presses > 0 ? 'ab-seal__press' : undefined}>
            <Seal presses={Math.floor((presses / clicks) * (CRACKS.length + 1))} />
          </span>
        </button>
      )}

      <p role="status" className="sr-only">
        {open ? `The seal broke. The letter reads: ${letter.title} ${letter.body} ${letter.signoff}` : ''}
      </p>
    </div>
  );
}

const KONAMI = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a';

export function SecretWord({ word, title, body }: { word: string; title: string; body: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let typed = '';
    let keys: string[] = [];
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as HTMLElement | null)?.closest?.('input, textarea, select, [contenteditable="true"]'))
        return;
      keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-10);
      typed = (typed + (e.key.length === 1 ? e.key.toLowerCase() : '')).slice(-word.length);
      if (typed === word.toLowerCase() || keys.join(' ') === KONAMI) {
        typed = '';
        keys = [];
        setShown(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [word]);

  // While shown, <html data-egg="chaos"> stirs the page ground (about.css) for a few seconds.
  useEffect(() => {
    if (!shown) return;
    const root = document.documentElement;
    root.dataset.egg = 'chaos';
    const t = window.setTimeout(() => delete root.dataset.egg, 6000);
    return () => {
      window.clearTimeout(t);
      delete root.dataset.egg;
    };
  }, [shown]);

  return (
    <div role="status" className="ab-secret" data-shown={shown || undefined}>
      {shown ? (
        <div className="ab-secret__card">
          <p className="ab-secret__title font-gothic">{title}</p>
          <p className="ab-secret__body">{body}</p>
          <button type="button" className="ab-secret__close" onClick={() => setShown(false)}>
            Close
          </button>
        </div>
      ) : null}
    </div>
  );
}

let consoleNoted = false;

export function ConsoleNote({ lines }: { lines: readonly string[] }) {
  useEffect(() => {
    if (consoleNoted) return;
    consoleNoted = true;
    const [first, ...rest] = lines;
    console.log(`%c${first}`, 'font: 600 15px Georgia, serif; color: #b8892a; padding: 4px 0;');
    for (const line of rest) console.log(`%c${line}`, 'font: 12px ui-monospace, monospace; color: #7e8bc4;');
  }, [lines]);
  return null;
}
