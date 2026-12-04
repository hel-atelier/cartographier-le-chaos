import Image from 'next/image';
import Link from 'next/link';
import type { Entry } from '#site/content';
import {
  BrassDial,
  ButtonLink,
  CompassRose,
  Ghost,
  NouveauFrame,
  SectionHead,
  Stamp,
  Tape,
  VerticalText,
} from '@/components/landing/parts';
import { subcategoryLabel } from '@/lib/data/meta';
import { PLATES } from '@/lib/media';
import { DIRECTIONS, DRAWERS, FEATURED_BOOK, MANIFESTO, PLATE_CREDITS } from '@/lib/data/landing';

const isoDate = (d: string) => d.slice(0, 10);
const pad = (n: number) => String(n).padStart(2, '0');

/* ---------- Manifesto ---------- */

export function Manifesto() {
  return (
    <section
      aria-labelledby="manifeste-title"
      id="manifeste"
      className="lp-section relative overflow-hidden py-24 lg:py-32"
    >
      <Ghost className="lp-ghost--left font-gothic">Wanderers</Ghost>
      <VerticalText className="lp-vertical--right hidden md:block">
        Manifeste · pourquoi cet atlas
      </VerticalText>

      <div className="lp-wrap grid gap-14 lg:grid-cols-12 lg:gap-x-16 lg:gap-y-24">
        {/* row 1: text | Zodiac arch */}
        <div className="flex min-w-0 flex-col gap-10 lg:col-span-7">
          <SectionHead id="manifeste-title" fr="Pourquoi cet atlas" en="What this site is for" />
          <p className="lp-lede">{MANIFESTO.intro}</p>

          {[MANIFESTO.about, MANIFESTO.audience].map((part) => (
            <div key={part.en} className="lp-passage">
              <h3 className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-gothic text-[1.9rem] leading-none text-gold">{part.fr}</span>
                <span className="font-semibold tracking-tight text-muted">{part.en}</span>
              </h3>
              <p>{part.body}</p>
            </div>
          ))}
        </div>

        <div className="relative mx-auto w-full max-w-[380px] lg:col-span-4 lg:col-start-9 lg:max-w-none lg:self-center">
          <div className="lp-arch-wrap">
            <div className="lp-arch">
              <Image
                src={PLATES.muchaZodiac.src}
                alt={PLATES.muchaZodiac.alt}
                sizes="(min-width: 1024px) 30vw, 90vw"
                className="lp-arch__img"
              />
            </div>
          </div>
          <Tape className="lp-tape--arch" />
        </div>

        {/* row 2: Job arch (desktop only) | quotes */}
        <div className="relative hidden w-full lg:col-span-4 lg:block lg:self-center">
          <div className="lp-arch-wrap">
            <div className="lp-arch">
              <Image
                src={PLATES.muchaJob.src}
                alt={PLATES.muchaJob.alt}
                sizes="(min-width: 1024px) 30vw, 1px"
                className="lp-arch__img"
              />
            </div>
          </div>
          <Tape className="lp-tape--arch" />
        </div>

        <div className="flex min-w-0 flex-col gap-10 lg:col-span-7 lg:col-start-6 lg:self-center">
          <div className="lp-fleuron" aria-hidden="true">
            ❦
          </div>
          <div className="flex flex-col gap-9">
            {MANIFESTO.quotes.map((q) => (
              <figure key={q.author} className="lp-quote">
                <blockquote>
                  <p className="lp-quote__text">{q.text}</p>
                  {'translation' in q ? <p className="lp-quote__translation">{q.translation}</p> : null}
                </blockquote>
                <figcaption className="lp-quote__cite">
                  <span>{q.author}</span>
                  <cite>{q.source}</cite>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- The four directions ---------- */

export function CategoryIndex({ counts }: { counts: number[] }) {
  const order = (['n', 'e', 's', 'w'] as const).map((d) => {
    const i = DRAWERS.findIndex((drawer) => drawer.direction === d);
    return { drawer: DRAWERS[i], count: counts[i] };
  });

  return (
    <section
      aria-labelledby="index-title"
      id="index"
      className="lp-section relative overflow-hidden py-24 lg:py-32"
    >
      <Ghost className="lp-ghost--left font-gothic">Cardinals</Ghost>

      <div className="lp-wrap flex flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead id="index-title" fr="Les quatre directions" en="Four ways in" />
          <p className="max-w-[42ch] text-muted">
            The atlas offers four directions to explore. Follow your path, or let the map lead you.
          </p>
        </div>

        <div className="lp-compass">
          <CompassRose />
          <ul className="contents">
            {order.map(({ drawer, count }) => {
              const dir = DIRECTIONS[drawer.direction];
              return (
                <li key={drawer.category} className={`lp-dir lp-dir--${drawer.direction} min-w-0`}>
                  <Link href={`/${drawer.category}`} className="lp-drawer glass group">
                    <div className="lp-drawer__plate">
                      <Image
                        src={drawer.plate.src}
                        alt=""
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 60vw, 90vw"
                        className="lp-drawer__img"
                      />
                      <span className="lp-drawer__count glass font-pixel">
                        {pad(count)} {count === 1 ? 'entry' : 'entries'}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2 p-5 lg:p-6">
                      <span className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <span className="text-2xl font-semibold tracking-tight">{drawer.en}</span>
                        <span className="font-gothic text-xl text-gold">{drawer.fr}</span>
                      </span>
                      <span className="leading-relaxed text-muted">{drawer.blurb}</span>
                      <span className="lp-drawer__go">
                        Head {dir.en.toLowerCase()} to {drawer.en.toLowerCase()}
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Featured book ---------- */

const FEATURED_CHAPTERS = 4;

export function FeaturedBook({ chapters }: { chapters: readonly Entry[] }) {
  const recent = [...chapters].reverse().slice(0, FEATURED_CHAPTERS);
  const more = chapters.length - recent.length;
  const latest = recent[0];
  return (
    <section
      aria-labelledby="book-title"
      id="aquamarine"
      className="lp-section relative overflow-hidden py-24 lg:py-32"
    >
      <Ghost className="lp-ghost--right font-gothic">Aquamarine</Ghost>

      <div className="lp-wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
          <div className="lp-cover">
            <NouveauFrame className="lp-frame--tight" />
            <div className="lp-cover__window">
              <Image
                src={PLATES.haeckelDiscomedusae.src}
                alt={PLATES.haeckelDiscomedusae.alt}
                sizes="(min-width: 1024px) 36vw, 90vw"
                className="lp-cover__img"
              />
            </div>
            <span className="lp-rivet lp-rivet--tl" />
            <span className="lp-rivet lp-rivet--tr" />
            <span className="lp-rivet lp-rivet--bl" />
            <span className="lp-rivet lp-rivet--br" />
          </div>
          <Stamp src={PLATES.starChart.src} value="Vol. I" className="lp-stamp--cover" />
        </div>

        <div className="flex min-w-0 flex-col gap-8 lg:col-span-6 lg:col-start-7">
          <header className="flex flex-col gap-3">
            <h2 id="book-title" className="flex flex-col gap-1">
              <span className="text-[clamp(2.8rem,6vw,4.6rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
                <span className="font-gothic font-normal text-gold">A</span>quamarine
              </span>
              <span className="text-lg font-semibold tracking-tight text-muted">A book in progress</span>
            </h2>
          </header>
          <p className="max-w-[52ch] text-[1.05rem] leading-relaxed text-muted">{FEATURED_BOOK.blurb}</p>

          <ol className="lp-chapters glass">
            {recent.map((ch) => (
              <li key={ch.slug}>
                <Link href={ch.url} className="lp-chapter group">
                  <span className="font-pixel text-xs text-gold">Ch. {pad(ch.chapter ?? 0)}</span>
                  <span className="min-w-0 truncate font-semibold">{ch.title}</span>
                  <span className="font-mono text-xs tabular-nums text-muted">{isoDate(ch.date)}</span>
                </Link>
              </li>
            ))}
          </ol>
          {more > 0 ? (
            <p className="-mt-5 pl-4 text-sm text-muted">
              and {more} more chapter{more === 1 ? '' : 's'} in the book
            </p>
          ) : null}

          {latest ? (
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={latest.url}>Read the latest chapter</ButtonLink>
              <ButtonLink href={`/books/${FEATURED_BOOK.subcategorySlug}`} variant="text">
                See all chapters
              </ButtonLink>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ---------- Latest entries ---------- */

export function LatestEntries({ entries }: { entries: Entry[] }) {
  const newest = entries[0];
  return (
    <section
      aria-labelledby="registre-title"
      id="registre"
      className="lp-section relative overflow-hidden py-24 lg:py-32"
    >
      <Ghost className="lp-ghost--left font-gothic">l&apos;histoire</Ghost>
      <VerticalText className="lp-vertical--left hidden md:block">tail -n 6 /registre.log</VerticalText>

      <div className="lp-wrap flex flex-col gap-12">
        <SectionHead id="registre-title" fr="Le registre" en="Latest entries" />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lp-terminal glass lg:col-span-7" role="presentation">
            <div className="lp-terminal__bar">
              <span className="lp-terminal__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="font-pixel text-[11px] text-muted">registre.log</span>
            </div>
            <ol className="lp-terminal__body">
              {entries.map((e) => (
                <li key={e.path}>
                  <Link href={e.url} className="lp-logline">
                    <span className="text-muted tabular-nums">{isoDate(e.date)}</span>
                    <span className="text-gold">{e.category}</span>
                    <span className="min-w-0 truncate">
                      /{e.subcategorySlug}/{e.slug}
                    </span>
                  </Link>
                </li>
              ))}
              <li className="lp-logline lp-logline--prompt" aria-hidden="true">
                <span className="text-primary">&gt;</span>
                <span className="lp-blink">▮</span>
              </li>
            </ol>
          </div>

          {newest ? (
            <Link href={newest.url} className="lp-index-card group lg:col-span-5">
              <span className="lp-index-card__hole" aria-hidden="true" />
              <span className="flex items-center justify-between gap-3">
                <span className="font-pixel text-xs text-gold">
                  {newest.category} · {subcategoryLabel(newest.category, newest.subcategory)}
                </span>
                <span className="lp-index-card__date font-mono text-xs tabular-nums">
                  {isoDate(newest.date)}
                </span>
              </span>
              <span className="text-3xl font-extrabold tracking-tight">{newest.title}</span>
              <span className="leading-relaxed text-muted">{newest.description}</span>
              <span className="lp-drawer__go mt-auto">Read {newest.title.toLowerCase()}</span>
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

/* ---------- About note ---------- */

export function AboutNote({ counts }: { counts: number[] }) {
  return (
    <section
      aria-labelledby="auteur-title"
      id="auteur"
      className="lp-section relative overflow-hidden py-24 lg:py-32"
    >
      <Ghost className="lp-ghost--right font-gothic">Auteur</Ghost>

      <div className="lp-wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
          <div className="lp-photo">
            <Image
              src={PLATES.sextant.src}
              alt={PLATES.sextant.alt}
              sizes="(min-width: 1024px) 36vw, 90vw"
              className="lp-photo__img"
            />
          </div>
          <Tape className="lp-tape--photo-a" />
          <Tape className="lp-tape--photo-b" />
          <BrassDial
            labels={DRAWERS.map((d) => d.en[0])}
            pointTo={counts.indexOf(Math.max(...counts))}
            className="lp-dial--about"
          />
        </div>

        <div className="lp-note lg:col-span-6 lg:col-start-7">
          <SectionHead id="auteur-title" fr="Note de l'auteur" en="About the person filing these" />
          <p className="max-w-[54ch] text-[1.05rem] leading-relaxed text-muted">
            I read fast, imagine faster, and write slowly, in fragments.<br/>
            My backlog has more drafts than I can count, and barely abything to show against that. <br />
            This site is the instrument I use to find my way through all of it.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/about">About</ButtonLink>
            <ButtonLink href="/contact" variant="tonal">
              Get In Touch
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="lp-wrap mt-20">
        <p className="border-t border-line pt-5 text-xs leading-relaxed text-muted">{PLATE_CREDITS}</p>
      </div>
    </section>
  );
}
