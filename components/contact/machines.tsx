'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import type { Achievement, CabinetItem } from '@/lib/data/contact';
import { MediaLink, Thumb } from '@/components/contact/media-link';
import { useDecodedHref } from '@/lib/encoded-href';

// ---------- Achievements ----------
const KEY = 'clc:achievements';
const listeners = new Set<() => void>();

function readUnlocked(): string {
  try {
    return localStorage.getItem(KEY) ?? '';
  } catch {
    return '';
  }
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) fn();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(fn);
    window.removeEventListener('storage', onStorage);
  };
}

function useUnlocked(): string[] {
  const raw = useSyncExternalStore(subscribe, readUnlocked, () => '');
  return useMemo(() => raw.split(',').filter(Boolean), [raw]);
}

const AchievementsContext = createContext<(id: string) => void>(() => {});
const useUnlock = () => useContext(AchievementsContext);

export function Achievements({ list, children }: { list: readonly Achievement[]; children: ReactNode }) {
  const [toast, setToast] = useState<Achievement | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const unlock = useCallback(
    (id: string) => {
      const have = readUnlocked().split(',').filter(Boolean);
      if (have.includes(id)) return;
      try {
        localStorage.setItem(KEY, [...have, id].join(','));
      } catch {
        // storage blocked: the toast still shows, nothing is kept
      }
      listeners.forEach((fn) => fn());
      const found = list.find((a) => a.id === id);
      if (!found) return;
      setToast(found);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setToast(null), 4800);
    },
    [list],
  );

  return (
    <AchievementsContext.Provider value={unlock}>
      {children}
      <div role="status" className="ct-toast-slot">
        {toast ? (
          <div className="ct-toast" key={toast.id}>
            <span className="ct-toast__badge" aria-hidden="true">
              ★
            </span>
            <span className="ct-toast__text">
              <span className="ct-toast__kicker">Achievement unlocked</span>
              <span className="ct-toast__title">{toast.title}</span>
              <span className="ct-toast__desc">{toast.description}</span>
            </span>
          </div>
        ) : null}
      </div>
    </AchievementsContext.Provider>
  );
}

// Shown once at least one achievement is unlocked; the rest stay "???".
export function Logbook({ list }: { list: readonly Achievement[] }) {
  const unlocked = useUnlocked();
  if (unlocked.length === 0) return null;
  const got = list.filter((a) => unlocked.includes(a.id)).length;
  return (
    <section aria-labelledby="ct-logbook" className="ct-logbook">
      <h2 id="ct-logbook" className="ct-logbook__head">
        <span className="font-gothic">Le journal de bord</span>
        <span>
          Logbook · {got}/{list.length}
        </span>
      </h2>
      <ul className="ct-logbook__list">
        {list.map((a) => {
          const has = unlocked.includes(a.id);
          return (
            <li key={a.id} className={has ? 'is-on' : undefined}>
              <span className="ct-logbook__star" aria-hidden="true">
                {has ? '★' : '☆'}
              </span>
              <span className="ct-logbook__title">{has ? a.title : '???'}</span>
              <span className="ct-logbook__desc">{has ? a.description : 'Still hidden.'}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function KonamiWatch() {
  const unlock = useUnlock();
  useEffect(() => {
    const code = 'ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a';
    let keys: string[] = [];
    const onKey = (e: KeyboardEvent) => {
      keys = [...keys, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-10);
      if (keys.join(' ') === code) {
        keys = [];
        unlock('konami');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [unlock]);
  return null;
}

export function EndSentinel() {
  const unlock = useUnlock();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) unlock('end');
    });
    io.observe(el);
    return () => io.disconnect();
  }, [unlock]);
  return <div ref={ref} aria-hidden="true" className="h-px" />;
}

// ---------- Switchboard ----------
export function ChannelLink({
  href,
  encodedHref,
  external,
  className,
  children,
}: {
  href: string;
  // Decoded in the browser; see SocialLink.encodedHref in lib/data/footer.ts.
  encodedHref?: string;
  external?: boolean;
  className: string;
  children: ReactNode;
}) {
  const unlock = useUnlock();
  const target = useDecodedHref(encodedHref, href);
  return (
    <a
      href={target}
      className={className}
      onClick={() => unlock('first-contact')}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}

// ---------- Telegraph ----------
const MORSE: Record<string, string> = {
  '.-': 'A',
  '-...': 'B',
  '-.-.': 'C',
  '-..': 'D',
  '.': 'E',
  '..-.': 'F',
  '--.': 'G',
  '....': 'H',
  '..': 'I',
  '.---': 'J',
  '-.-': 'K',
  '.-..': 'L',
  '--': 'M',
  '-.': 'N',
  '---': 'O',
  '.--.': 'P',
  '--.-': 'Q',
  '.-.': 'R',
  '...': 'S',
  '-': 'T',
  '..-': 'U',
  '...-': 'V',
  '.--': 'W',
  '-..-': 'X',
  '-.--': 'Y',
  '--..': 'Z',
};
const TO_MORSE = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));

const DOT_MAX_MS = 220;
const LETTER_GAP_MS = 700;
const CLEAR_AFTER_MS = 4500;

export function Telegraph({
  replies,
  card,
  hint,
}: {
  replies: Record<string, string>;
  card: readonly string[];
  hint: string;
}) {
  const unlock = useUnlock();
  const [code, setCode] = useState('');
  const [text, setText] = useState('');
  const [reply, setReply] = useState<string | null>(null);
  const [down, setDown] = useState(false);
  const r = useRef({ down: false, t0: 0, code: '', text: '', letter: 0, clear: 0 });

  useEffect(() => {
    const s = r.current;
    return () => {
      window.clearTimeout(s.letter);
      window.clearTimeout(s.clear);
    };
  }, []);

  const commit = () => {
    const s = r.current;
    const letter = MORSE[s.code] ?? '?';
    s.code = '';
    setCode('');
    s.text = (s.text + letter).slice(-12);
    setText(s.text);
    const match = Object.keys(replies)
      .filter((k) => s.text.endsWith(k))
      .sort((a, b) => b.length - a.length)[0];
    if (match) {
      setReply(replies[match]);
      unlock('operator');
    }
    s.clear = window.setTimeout(() => {
      s.text = '';
      setText('');
      setReply(null);
    }, CLEAR_AFTER_MS);
  };

  const press = () => {
    const s = r.current;
    if (s.down) return;
    s.down = true;
    setDown(true);
    s.t0 = performance.now();
    window.clearTimeout(s.letter);
    window.clearTimeout(s.clear);
    if (reply) {
      setReply(null);
      s.text = '';
      setText('');
    }
  };

  const release = () => {
    const s = r.current;
    if (!s.down) return;
    s.down = false;
    setDown(false);
    s.code += performance.now() - s.t0 < DOT_MAX_MS ? '.' : '-';
    setCode(s.code);
    s.letter = window.setTimeout(commit, LETTER_GAP_MS);
  };

  const shown = reply ?? `${text}${code ? '_' : ''}`;
  const tubes = Array.from({ length: Math.max(12, shown.length) }, (_, i) => shown[i] ?? '');

  return (
    <div className="ct-telegraph">
      <div className="ct-nixie" aria-hidden="true">
        {tubes.map((ch, i) => (
          <span key={i} className={`ct-tube${ch && ch !== ' ' ? ' is-lit' : ''}${reply ? ' is-reply' : ''}`}>
            {ch === ' ' ? '' : ch}
          </span>
        ))}
      </div>
      <p className="ct-telegraph__code" aria-hidden="true">
        {code.replaceAll('.', '·').replaceAll('-', '−') || ' '}
      </p>
      <p className="sr-only" aria-live="polite">
        {reply ? `The operator answers: ${reply}` : text ? `Sent so far: ${text}` : ''}
      </p>

      <div className="ct-telegraph__desk">
        <button
          type="button"
          className="ct-key"
          data-down={down || undefined}
          aria-label="Telegraph key. Press briefly for a dot, hold for a dash."
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            press();
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onKeyDown={(e) => {
            if (e.key !== ' ' && e.key !== 'Enter') return;
            e.preventDefault();
            if (!e.repeat) press();
          }}
          onKeyUp={(e) => {
            if (e.key !== ' ' && e.key !== 'Enter') return;
            e.preventDefault();
            release();
          }}
        >
          <span className="ct-key__base" aria-hidden="true" />
          <span className="ct-key__arm" aria-hidden="true" />
          <span className="ct-key__knob" aria-hidden="true" />
        </button>

        <div className="ct-telegraph__side">
          <p className="ct-telegraph__hint">{hint}</p>
          <details className="ct-card">
            <summary>Operator&apos;s card</summary>
            <dl>
              {card.map((l) => (
                <div key={l}>
                  <dt>{l}</dt>
                  <dd>{TO_MORSE[l]?.replaceAll('.', '·').replaceAll('-', '−')}</dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      </div>
    </div>
  );
}

// ---------- Boiler gauge ----------
const VENT_MS = 9000;

export function Gauge({ label, vented }: { label: string; vented: string }) {
  const unlock = useUnlock();
  const [p, setP] = useState(0);
  const [vent, setVent] = useState(false);
  const s = useRef({ p: 0, vent: false, timer: 0 });

  const add = useCallback(
    (n: number) => {
      const st = s.current;
      if (st.vent) return;
      st.p = Math.min(100, st.p + n);
      setP(st.p);
      if (st.p >= 100) {
        st.vent = true;
        setVent(true);
        unlock('overpressure');
        st.timer = window.setTimeout(() => {
          st.vent = false;
          st.p = 0;
          setVent(false);
          setP(0);
        }, VENT_MS);
      }
    },
    [unlock],
  );

  useEffect(() => {
    const st = s.current;
    const onDown = () => add(5);
    document.addEventListener('pointerdown', onDown);
    const decay = window.setInterval(() => {
      if (st.vent || st.p === 0) return;
      st.p = Math.max(0, st.p - 1);
      setP(st.p);
    }, 450);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      window.clearInterval(decay);
      window.clearTimeout(st.timer);
    };
  }, [add]);

  const angle = -120 + p * 2.4;
  const ticks = Array.from({ length: 11 }, (_, i) => -120 + i * 24);
  // Rounded so the server and the browser print the same attribute: Math.cos/sin can differ in
  // the last digits between engines, which broke hydration.
  const at = (n: number) => Math.round(n * 1000) / 1000;

  return (
    <div className="ct-gauge" data-vent={vent || undefined}>
      <button
        type="button"
        className="ct-gauge__dial"
        aria-label={`${label}: ${p} percent. Press to add pressure.`}
        onClick={() => add(9)}
      >
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="56" className="ct-gauge__rim" />
          <circle cx="60" cy="60" r="48" className="ct-gauge__face" />
          {/* red zone: the last sixth of the sweep */}
          <path d="M 103.8 55.4 A 44 44 0 0 1 98.1 82" className="ct-gauge__red" />
          {ticks.map((a, i) => {
            const rad = ((a - 90) * Math.PI) / 180;
            const r1 = i % 5 === 0 ? 36 : 40;
            return (
              <line
                key={a}
                x1={at(60 + Math.cos(rad) * r1)}
                y1={at(60 + Math.sin(rad) * r1)}
                x2={at(60 + Math.cos(rad) * 45)}
                y2={at(60 + Math.sin(rad) * 45)}
                className="ct-gauge__tick"
              />
            );
          })}
          <text x="60" y="84" textAnchor="middle" className="ct-gauge__label">
            PSI
          </text>
          <g
            style={{ transform: `rotate(${angle}deg)`, transformOrigin: '60px 60px' }}
            className="ct-gauge__needle"
          >
            <path d="M58.5 60 L60 20 L61.5 60 Z" />
          </g>
          <circle cx="60" cy="60" r="5" className="ct-gauge__hub" />
        </svg>
      </button>
      <span className="ct-gauge__name">{label}</span>
      <span className="ct-steam" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <p role="status" className="ct-gauge__note">
        {vent ? vented : ''}
      </p>
    </div>
  );
}

// ---------- Game cartridges ----------
export function Cartridges({ loved, next }: { loved: readonly CabinetItem[]; next: readonly CabinetItem[] }) {
  const unlock = useUnlock();
  const all = useMemo(() => [...loved, ...next], [loved, next]);
  const [flipped, setFlipped] = useState<ReadonlySet<string>>(new Set());

  const flip = (title: string) => {
    const nextSet = new Set(flipped);
    if (nextSet.has(title)) nextSet.delete(title);
    else nextSet.add(title);
    setFlipped(nextSet);
    if (all.every((g) => nextSet.has(g.title) || flipped.has(g.title))) unlock('collector');
  };

  const row = (items: readonly CabinetItem[], kind: 'loved' | 'next') => (
    <ul className="ct-carts">
      {items.map((g) => {
        const on = flipped.has(g.title);
        return (
          <li key={g.title} className="ct-cart-slot">
            <button
              type="button"
              className={`ct-cart ct-cart--${kind}`}
              aria-pressed={on}
              onClick={() => flip(g.title)}
            >
              <span className="ct-cart__notch" aria-hidden="true" />
              <span className="ct-cart__label">
                <Thumb src={g.image} className="ct-cart__img" />
                <span className="ct-cart__title">{g.title}</span>
                <span className="ct-cart__meta">
                  {on
                    ? (g.status ?? (kind === 'loved' ? 'Loved it' : 'Up next'))
                    : (g.meta ?? g.status ?? '')}
                </span>
              </span>
              <span className="ct-cart__pins" aria-hidden="true" />
            </button>
            {/* A sibling, not inside the button: a link can't nest in a button. */}
            {g.href ? (
              <MediaLink href={g.href} className="ct-cart__link" label={`Open ${g.title}`}>
                Open
              </MediaLink>
            ) : null}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <p className="ct-shelf-label">Loved</p>
        {row(loved, 'loved')}
      </div>
      <div className="flex flex-col gap-3">
        <p className="ct-shelf-label">Excited to finish</p>
        {row(next, 'next')}
      </div>
    </div>
  );
}
