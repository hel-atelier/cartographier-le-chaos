import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getEntries } from '@/lib/data/content';
import { subcategoryLabel } from '@/lib/data/meta';
import { BOOKS, DRAWERS, type Book } from '@/lib/data/landing';
import { ButtonLink, Ghost, NouveauFrame, PixelRule } from '@/components/landing/parts';
import { CategoryHero } from '@/components/category/CategoryHero';
import '@/components/landing/landing.css';
import '@/components/category/category.css';
import { longDate } from '@/lib/format';

const drawer = DRAWERS.find((d) => d.category === 'books')!;

export const metadata: Metadata = {
  title: drawer.en,
  description: drawer.blurb,
};

const SHOWN_CHAPTERS = 3;
const pad = (n: number) => String(n).padStart(2, '0');
const isoDate = (d: string) => d.slice(0, 10);
export default function BooksPage() {
  // Chapters per book, in reading order (getEntries sorts by chapter number).
  const books = BOOKS.map((book) => ({ book, chapters: getEntries('books', book.slug) }));
  const allChapters = books.flatMap((b) => b.chapters);
  const newest = [...allChapters].sort((a, b) => b.date.localeCompare(a.date))[0];

  return (
    <div className="lp">
      <CategoryHero
        drawer={drawer}
        stats={[
          { label: 'Books', value: pad(BOOKS.length) },
          { label: 'Chapters', value: pad(allChapters.length) },
          ...(newest ? [{ label: 'Last filed', value: longDate.format(new Date(newest.date)) }] : []),
        ]}
      />

      {books.map(({ book, chapters }, i) => (
        <div key={book.slug}>
          <PixelRule />
          <BookSection book={book} chapters={chapters} flip={i % 2 === 1} />
        </div>
      ))}
    </div>
  );
}

function BookSection({
  book,
  chapters,
  flip,
}: {
  book: Book;
  chapters: ReturnType<typeof getEntries>;
  flip: boolean;
}) {
  const title = subcategoryLabel('books', book.slug);
  const titleId = `book-${book.slug}`;
  // Latest first
  const recent = [...chapters].reverse().slice(0, SHOWN_CHAPTERS);
  const more = chapters.length - recent.length;
  const latest = recent[0];

  return (
    <section
      id={book.slug}
      aria-labelledby={titleId}
      className="lp-section relative overflow-hidden py-24 lg:py-32"
    >
      <Ghost className={`${flip ? 'lp-ghost--left' : 'lp-ghost--right'} font-gothic`}>{title}</Ghost>

      <div className="lp-wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* cover */}
        <div
          className={`relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-none ${
            flip ? 'lg:order-2 lg:col-start-8' : ''
          }`}
        >
          <Link href={`/books/${book.slug}`} className="bk-cover-link" aria-label={`Open ${title}`}>
            <div className="lp-cover">
              <NouveauFrame className="lp-frame--tight" />
              <div className="lp-cover__window">
                <Image
                  src={book.cover.src}
                  alt={book.cover.alt}
                  sizes="(min-width: 1024px) 36vw, 90vw"
                  className="lp-cover__img"
                  style={book.coverPosition ? { objectPosition: book.coverPosition } : undefined}
                />
              </div>
              <span className="lp-rivet lp-rivet--tl" />
              <span className="lp-rivet lp-rivet--tr" />
              <span className="lp-rivet lp-rivet--bl" />
              <span className="lp-rivet lp-rivet--br" />
            </div>
          </Link>
        </div>

        {/* text */}
        <div
          className={`flex min-w-0 flex-col gap-7 lg:col-span-6 ${flip ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7'}`}
        >
          <header className="flex flex-col gap-2">
            <span className="font-gothic text-2xl leading-none text-gold">{book.fr}</span>
            <h2
              id={titleId}
              className="text-[clamp(2.6rem,5.5vw,4.2rem)] font-extrabold leading-[0.95] tracking-[-0.03em]"
            >
              <span className="font-gothic font-normal text-gold">{title[0]}</span>
              {title.slice(1)}
            </h2>
          </header>

          <p className="max-w-[52ch] text-[1.05rem] leading-relaxed text-muted">{book.blurb}</p>

          {recent.length > 0 ? (
            <div className="flex flex-col gap-2">
              <ol className="lp-chapters glass" aria-label={`Latest chapters of ${title}`}>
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
                <p className="pl-4 text-sm text-muted">
                  and {more} more chapter{more === 1 ? '' : 's'} in the book
                </p>
              ) : null}
            </div>
          ) : (
            <p className="bk-empty glass">No chapters yet. The first one is on its way.</p>
          )}

          <div className="flex flex-wrap gap-3">
            {latest ? <ButtonLink href={latest.url}>Read the latest chapter</ButtonLink> : null}
            <ButtonLink href={`/books/${book.slug}`} variant="tonal">
              Open the book
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
