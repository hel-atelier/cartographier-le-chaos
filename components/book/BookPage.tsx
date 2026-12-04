import Link from 'next/link';
import { Suspense } from 'react';
import { extras } from '#site/content';
import { getEntries } from '@/lib/data/content';
import { EXTRA_KINDS, subcategoryLabel, type ExtraKind, type Subcategory } from '@/lib/data/meta';
import { BOOKS } from '@/lib/data/landing';
import { openGraphFor } from '@/lib/seo';
import type { Character, Quote } from '@/lib/data/books/types';
import { publicAsset } from '@/lib/media';
import { longDate, pad2 } from '@/lib/format';
import { Ghost, PixelRule, VerticalText } from '@/components/landing/parts';
import { MDXContent } from '@/components/content/mdx-content';
import { mdxComponents } from '@/components/content/mdx-components';
import { CharacterCarousel } from '@/components/book/CharacterCarousel';
import { ChapterList, ChapterListView, type ChapterItem } from '@/components/book/ChapterList';
import { ExtraDialog } from '@/components/book/ExtraDialog';
import { QuoteBoards } from '@/components/book/QuoteBoards';
import { ThemedCover, type BookTheme } from '@/components/book/themes';
import { BookThemeSync } from '@/components/book/BookThemeSync';
import { BOOK_FONTS } from '@/lib/fonts-books';
import '@/components/landing/landing.css';
import '@/components/category/category.css';
import '@/components/book/book.css';
import '@/components/book/themes.css';

interface BookPageProps {
  slug: Subcategory<'books'>;
  ordinal: string; // Ordinal for the vertical edge text
  characters: readonly Character[];
  quotes: readonly Quote[];
  theme: BookTheme;
}

export const bookMetadata = (slug: Subcategory<'books'>) => {
  const book = BOOKS.find((b) => b.slug === slug)!;
  const title = subcategoryLabel('books', slug);
  return {
    title,
    description: book.blurb,
    openGraph: openGraphFor({ title, description: book.blurb, url: `/books/${slug}` }),
  };
};

const SectionTitle = ({ id, fr, en }: { id: string; fr: string; en: string }) => (
  <h2 id={id} className="flex flex-col gap-1">
    <span className="font-gothic text-[clamp(2.2rem,4.5vw,3.4rem)] leading-[0.95]">{fr}</span>
    <span className="text-lg font-semibold tracking-tight text-muted">{en}</span>
  </h2>
);

export function BookPage({ slug, ordinal, characters: CHARACTERS, quotes: QUOTES, theme }: BookPageProps) {
  const book = BOOKS.find((b) => b.slug === slug)!;
  const title = subcategoryLabel('books', slug);
  const SLUG = slug;
  const PATH = `/books/${slug}`;
  const chapters: ChapterItem[] = getEntries('books', SLUG).map((e) => ({
    url: e.url,
    title: e.title,
    chapter: e.chapter ?? 0,
    date: e.date,
  }));
  const bookExtras = extras
    .filter((x) => x.book === SLUG)
    .sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity) || a.title.localeCompare(b.title));
  const lastFiled = [...chapters].sort((a, b) => b.date.localeCompare(a.date))[0];

  const credits = [
    book.cover.credit,
    ...new Set(CHARACTERS.flatMap((c) => (c.credit ? [c.credit] : []))),
    ...new Set(bookExtras.flatMap((x) => (x.credit ? [x.credit] : []))),
  ];

  return (
    <div className={`lp bp bp--${theme} ${BOOK_FONTS[theme]}`}>
      <BookThemeSync theme={theme} />
      {/* Hero */}
      <section
        aria-labelledby="bp-title"
        className="lp-section relative overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-24"
      >
        <Ghost className="lp-ghost--hero font-gothic">{title}</Ghost>
        <VerticalText className="lp-vertical--left hidden md:block">
          {book.fr} · {ordinal} · {title}
        </VerticalText>

        <div className="lp-wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
            <Link href="/books" className="bp-back">
              <span aria-hidden="true">←</span> All books
            </Link>
            <span className="font-gothic text-2xl leading-none text-gold">{book.fr}</span>
            <h1 id="bp-title" className="lp-title lp-enter" style={{ ['--d' as string]: '60ms' }}>
              <span className="lp-title__row">
                <span className="lp-title__initial font-gothic">{title[0]}</span>
                <span className="lp-title__word">{title.slice(1)}</span>
              </span>
            </h1>
            <p
              className="lp-enter max-w-[48ch] text-[1.1rem] leading-relaxed text-muted"
              style={{ ['--d' as string]: '160ms' }}
            >
              {book.blurb}
            </p>
            <dl className="lp-enter lp-readout" style={{ ['--d' as string]: '240ms' }}>
              <div>
                <dt>Chapters</dt>
                <dd>{pad2(chapters.length)}</dd>
              </div>
              <div>
                <dt>Characters</dt>
                <dd>{pad2(CHARACTERS.length)}</dd>
              </div>
              <div>
                <dt>Extras</dt>
                <dd>{pad2(bookExtras.length)}</dd>
              </div>
              {lastFiled ? (
                <div>
                  <dt>Last filed</dt>
                  <dd>{longDate.format(new Date(lastFiled.date))}</dd>
                </div>
              ) : null}
            </dl>
            <div className="lp-enter flex flex-wrap gap-3" style={{ ['--d' as string]: '320ms' }}>
              <a href="#chapters" className="lp-btn lp-btn--filled">
                See the chapters
              </a>
              <a href="#extras" className="lp-btn lp-btn--tonal">
                Open the archive
              </a>
            </div>
          </div>

          <ThemedCover theme={theme} cover={book.cover} coverPosition={book.coverPosition} />
        </div>
      </section>

      <PixelRule />

      {/* Characters */}
      <section aria-labelledby="bp-cast" className="lp-section relative overflow-hidden py-20 lg:py-28">
        <Ghost className="lp-ghost--right font-gothic">Visages</Ghost>
        <div className="lp-wrap flex flex-col gap-10">
          <SectionTitle id="bp-cast" fr="Les visages" en="The characters" />
          <CharacterCarousel characters={CHARACTERS} />
        </div>
      </section>

      <PixelRule />

      {/* Chapters */}
      <section
        id="chapters"
        aria-labelledby="bp-chapters"
        className="lp-section relative scroll-mt-24 overflow-hidden py-20 lg:py-28"
      >
        <Ghost className="lp-ghost--left font-gothic">Chapitres</Ghost>
        <div className="lp-wrap flex flex-col gap-10">
          <SectionTitle id="bp-chapters" fr="Les chapitres" en="Chapters" />
          <Suspense
            fallback={
              <ChapterListView book={SLUG} chapters={chapters} pathname={PATH} page={1} resumeUrl={null} />
            }
          >
            <ChapterList book={SLUG} chapters={chapters} />
          </Suspense>
        </div>
      </section>

      <PixelRule />

      {/* Extras */}
      <section
        id="extras"
        aria-labelledby="bp-extras"
        className="lp-section relative scroll-mt-24 overflow-hidden py-20 lg:py-28"
      >
        <Ghost className="lp-ghost--right font-gothic">Archives</Ghost>
        <div className="lp-wrap flex flex-col gap-10">
          <SectionTitle id="bp-extras" fr="Les archives" en="Moodboards, maps and notes" />
          {bookExtras.length > 0 ? (
            <ul className="bp-extras">
              {bookExtras.map((x) => (
                <li key={x.slug} className="min-w-0">
                  <ExtraDialog
                    title={x.title}
                    kind={EXTRA_KINDS[x.kind as ExtraKind]}
                    card={
                      <>
                        {x.cover ? (
                          <span className="bp-extra__cover">
                            {/* eslint-disable-next-line @next/next/no-img-element -- covers live in public/ and are swapped without code changes */}
                            <img src={publicAsset(x.cover)} alt="" loading="lazy" />
                          </span>
                        ) : null}
                        <span className="flex flex-1 flex-col gap-2 p-5">
                          <span className="cp-card__genre w-fit">{EXTRA_KINDS[x.kind as ExtraKind]}</span>
                          <span className="cp-card__title">{x.title}</span>
                          <span className="cp-card__desc">{x.summary}</span>
                          <span className="lp-drawer__go">Open {x.title}</span>
                        </span>
                      </>
                    }
                  >
                    <MDXContent code={x.body} components={mdxComponents} />
                  </ExtraDialog>
                </li>
              ))}
            </ul>
          ) : (
            <p className="bp-empty glass">Nothing in the archive yet.</p>
          )}
        </div>
      </section>

      <PixelRule />

      {/* Quotes */}
      <section aria-labelledby="bp-quotes" className="lp-section relative overflow-hidden py-20 lg:py-28">
        <div className="lp-wrap flex flex-col gap-8">
          <SectionTitle id="bp-quotes" fr="Les mots" en="Lines from the book and beyond" />
        </div>
        <div className="mt-8">
          <QuoteBoards quotes={QUOTES} bookTitle={title} />
        </div>
        <div className="lp-wrap mt-16">
          <p className="border-t border-line pt-5 text-xs leading-relaxed text-muted">
            Images: {credits.join(' · ')}. Placeholder art until the book&apos;s own images are in.
          </p>
        </div>
      </section>
    </div>
  );
}
