import type { CSSProperties, ReactNode } from 'react';
import {
  ABOUT_HERO,
  ABOUT_QUOTES,
  ABOUT_SECTIONS,
  ACCOUNTS,
  AUTHORS,
  CURRENT_READS,
  EGGS,
  FAVOURITE_BOOKS,
  HALL,
  MARGINALIA,
  PIECES,
  type AboutQuote,
} from '@/lib/data/about';
import { publicAsset } from '@/lib/media';
import { READER_FONT } from '@/lib/fonts-reader';
import { ButtonLink, Ghost, PixelRule, SectionHead, VerticalText } from '@/components/landing/parts';
import { ConsoleNote, Ink, SealEnvelope, SecretWord } from '@/components/about/eggs';
import '@/components/landing/landing.css';
import '@/components/about/about.css';

// [[shown|hidden]] in a data string becomes an invisible-ink word.
function inked(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    out.push(text.slice(last, m.index));
    out.push(<Ink key={m.index} word={m[1]} note={m[2]} />);
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2);

function Quote({ q, className = '' }: { q: AboutQuote; className?: string }) {
  const cite = (
    <figcaption className="ab-q__cite">
      {q.author}
      {q.source ? <span>, {q.source}</span> : null}
    </figcaption>
  );
  return (
    <div className={`ab-q-wrap ab-q-wrap--${q.medium} ${className}`}>
      <figure className={`ab-q ab-q--${q.medium}`}>
        {q.medium === 'brass'
          ? ['tl', 'tr', 'bl', 'br'].map((c) => (
              <span key={c} className={`ab-screw ab-screw--${c}`} aria-hidden="true" />
            ))
          : null}
        {q.medium === 'typewriter' ? <span className="lp-tape ab-q__tape" aria-hidden="true" /> : null}
        <blockquote lang={q.translation ? 'fr' : undefined}>
          <p className="ab-q__text">{q.text}</p>
        </blockquote>
        {q.translation ? <p className="ab-q__translation">{q.translation}</p> : null}
        {cite}
      </figure>
    </div>
  );
}

function SubHead({ fr, en, id }: { fr: string; en: string; id: string }) {
  return (
    <h3 id={id} className="ab-subhead">
      <span className="font-gothic">{fr}</span>
      <span>{en}</span>
    </h3>
  );
}

function ProgressCells({ value, cells = 12 }: { value: number; cells?: number }) {
  const filled = Math.round(Math.min(1, Math.max(0, value)) * cells);
  return (
    <span className="ab-progress" aria-hidden="true">
      {Array.from({ length: cells }, (_, i) => (
        <span key={i} className={i < filled ? 'is-on' : undefined} />
      ))}
    </span>
  );
}

export function AboutPage() {
  return (
    <div className={`lp ab ${READER_FONT}`} data-for-the-curious={EGGS.sourceNote}>
      <ConsoleNote lines={EGGS.console} />
      <SecretWord word={EGGS.secretWord} title={EGGS.secretNote.title} body={EGGS.secretNote.body} />

      {/* ---------- Hero ---------- */}
      <section
        aria-labelledby="ab-title"
        className="lp-section relative overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-20"
      >
        <Ghost className="lp-ghost--hero font-gothic">{ABOUT_HERO.fr}</Ghost>
        <VerticalText className="lp-vertical--left hidden md:block">
          {ABOUT_HERO.fr} · {ABOUT_HERO.en} · Carnet personnel
        </VerticalText>

        <div className="lp-wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
            <span className="font-gothic text-2xl leading-none text-gold">{ABOUT_HERO.fr}</span>
            <h1 id="ab-title" className="lp-title lp-enter" style={{ ['--d' as string]: '60ms' }}>
              <span className="lp-title__row">
                <span className="lp-title__initial font-gothic">{ABOUT_HERO.en[0]}</span>
                <span className="lp-title__word">{ABOUT_HERO.en.slice(1)}</span>
              </span>
            </h1>
            <p
              className="lp-enter ab-lede max-w-[46ch] text-[1.15rem] leading-relaxed text-muted"
              style={{ ['--d' as string]: '180ms' }}
            >
              {ABOUT_HERO.lede}
            </p>
            <dl className="lp-enter lp-readout" style={{ ['--d' as string]: '260ms' }}>
              {ABOUT_HERO.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lp-enter-plate flex justify-center lg:col-span-5">
            <SealEnvelope clicks={EGGS.seal.clicks} letter={EGGS.seal.letter} />
          </div>
        </div>
      </section>

      <Quote q={ABOUT_QUOTES.afterHero} />

      {/* ---------- Prose ---------- */}
      {ABOUT_SECTIONS.map((s, i) => (
        <section key={s.id} aria-labelledby={`ab-${s.id}`} className="lp-section relative py-16 lg:py-20">
          <div className="lp-wrap grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <SectionHead id={`ab-${s.id}`} fr={s.fr} en={s.en} />
            </div>
            <div className="ab-prose lg:col-span-7 lg:col-start-6">
              {s.body.map((p, j) => (
                <p key={j}>{inked(p)}</p>
              ))}
            </div>
          </div>
          {i === 0 ? <Quote q={ABOUT_QUOTES.afterWhy} className="mt-16" /> : null}
          {i === 1 ? <Quote q={ABOUT_QUOTES.afterChaos} className="mt-16" /> : null}
        </section>
      ))}

      <PixelRule />

      {/* ---------- Hall of fame ---------- */}
      <section aria-labelledby="ab-hall" className="lp-section relative overflow-hidden py-24 lg:py-32">
        <Ghost className="lp-ghost--right font-gothic">{HALL.fr}</Ghost>
        <div className="lp-wrap flex flex-col gap-20">
          <header className="flex max-w-[52ch] flex-col gap-4">
            <SectionHead id="ab-hall" fr={HALL.fr} en={HALL.en} />
            <p className="text-[1.05rem] leading-relaxed text-muted">{HALL.intro}</p>
          </header>

          {/* Authors */}
          <div className="flex flex-col gap-8">
            <SubHead id="ab-authors" fr="Les auteurs" en="Authors" />
            <ul className="ab-portraits" aria-labelledby="ab-authors">
              {AUTHORS.map((a, i) => (
                <li key={`${a.name}-${i}`} className="ab-portrait">
                  <div className="ab-portrait__frame">
                    <div className="ab-portrait__mat">
                      {a.portrait ? (
                        // eslint-disable-next-line @next/next/no-img-element -- swapped by hand in public/
                        <img src={publicAsset(a.portrait)} alt="" className="ab-portrait__img" />
                      ) : (
                        <span className="ab-portrait__mono font-gothic" aria-hidden="true">
                          {initials(a.name)}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="ab-plate">
                    <p className="ab-plate__name">{a.name}</p>
                    {a.years ? <p className="ab-plate__years">{a.years}</p> : null}
                  </div>
                  <p className="ab-portrait__note">{a.note}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Pieces */}
          <div className="flex flex-col gap-8">
            <SubHead id="ab-pieces" fr="Les œuvres" en="Pieces" />
            <ul className="ab-labels" aria-labelledby="ab-pieces">
              {PIECES.map((p, i) => {
                const body = (
                  <>
                    <span className="ab-label__no">No. {String(i + 1).padStart(3, '0')}</span>
                    <span className="ab-label__title">{p.title}</span>
                    <span className="ab-label__by">
                      {p.by}
                      {p.year ? `, ${p.year}` : ''}
                    </span>
                    <span className="ab-label__medium">{p.medium}</span>
                    <span className="ab-label__note">{p.note}</span>
                  </>
                );
                return (
                  <li key={`${p.title}-${i}`}>
                    {p.href ? (
                      <a
                        href={p.href}
                        className="ab-label ab-label--link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="ab-label">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <Quote q={ABOUT_QUOTES.inHall} />

          {/* Shelf + reading now */}
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col gap-8 lg:col-span-7">
              <SubHead id="ab-books" fr="La bibliothèque" en="Favourite books" />
              <div className="ab-shelf">
                <ul className="ab-shelf__row" aria-labelledby="ab-books">
                  {FAVOURITE_BOOKS.map((b, i) => (
                    <li
                      key={`${b.title}-${i}`}
                      className={`ab-spine ab-spine--${b.tone}`}
                      style={{ ['--h' as string]: b.height ?? 1 } as CSSProperties}
                      tabIndex={0}
                    >
                      <span className="ab-spine__title">{b.title}</span>
                      <span className="ab-spine__author">
                        <span className="sr-only">by </span>
                        {b.author}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="ab-shelf__board" aria-hidden="true" />
              </div>
            </div>

            <div className="flex flex-col gap-8 lg:col-span-5">
              <SubHead id="ab-reading" fr="En cours" en="Reading now" />
              <ul className="ab-reading" aria-labelledby="ab-reading">
                {CURRENT_READS.map((r, i) => (
                  <li key={`${r.title}-${i}`} className="ab-read glass">
                    <span className="ab-read__ribbon" aria-hidden="true" />
                    <span className="ab-read__title">{r.title}</span>
                    <span className="ab-read__author">{r.author}</span>
                    <span className="ab-read__progress">
                      <ProgressCells value={r.progress} />
                      <span className="ab-read__pct">{Math.round(r.progress * 100)}% read</span>
                    </span>
                    {r.note ? <span className="ab-read__note">{r.note}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Accounts */}
          <div className="flex flex-col gap-8">
            <SubHead id="ab-accounts" fr="Les voix" en="Accounts I follow" />
            <ul className="ab-cards" aria-labelledby="ab-accounts">
              {ACCOUNTS.map((a, i) => (
                <li key={`${a.handle}-${i}`}>
                  <a
                    href={a.href}
                    className="ab-card"
                    {...(a.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    <span className="ab-card__platform">{a.platform}</span>
                    <span className="ab-card__name">{a.name}</span>
                    <span className="ab-card__handle">{a.handle}</span>
                    <span className="ab-card__note">{a.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Quote q={ABOUT_QUOTES.beforeEnd} />

      {/* ---------- Notes in the margin ---------- */}
      <section aria-labelledby="ab-margin" className="lp-section relative py-24 lg:py-28">
        <div className="lp-wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead id="ab-margin" fr={MARGINALIA.fr} en={MARGINALIA.en} />
          </div>
          <ol className="ab-margin lg:col-span-7 lg:col-start-6">
            {MARGINALIA.notes.map((n, i) => (
              <li key={i}>{inked(n)}</li>
            ))}
          </ol>
        </div>
        <div className="lp-wrap mt-16 flex flex-wrap justify-center gap-3 border-t border-line pt-10">
          <ButtonLink href="/contact">Get In Touch</ButtonLink>
          <ButtonLink href="/" variant="tonal">
            Go to the home page
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
