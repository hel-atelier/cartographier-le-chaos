import Link from 'next/link';
import type { Entry } from '#site/content';
import { getEntries, getNeighbours } from '@/lib/data/content';
import { subcategoryLabel, type Subcategory } from '@/lib/data/meta';
import { BOOKS, DRAWERS } from '@/lib/data/landing';
import { isoDate, longDate, toRoman } from '@/lib/format';
import { BOOK_FONTS } from '@/lib/fonts-books';
import { READER_FONT } from '@/lib/fonts-reader';
import { MDXContent } from '@/components/content/mdx-content';
import { mdxComponents } from '@/components/content/mdx-components';
import { BOOK_THEMES } from '@/components/book/themes';
import { BookThemeSync } from '@/components/book/BookThemeSync';
import { ChapterPicker } from '@/components/reader/ChapterPicker';
import { ReadingProgress } from '@/components/reader/ReadingProgress';
import { SaveResume } from '@/components/reader/SaveResume';
import '@/components/landing/landing.css';
import '@/components/book/themes.css';
import '@/components/reader/reader.css';

const minutes = (e: Entry) => Math.max(1, Math.round(e.metadata.readingTime));

export function Reader({ entry }: { entry: Entry }) {
  const isBook = entry.category === 'books';
  const bookSlug = entry.subcategorySlug as Subcategory<'books'>;
  const theme = isBook ? BOOK_THEMES[bookSlug] : undefined;
  const book = isBook ? BOOKS.find((b) => b.slug === bookSlug) : undefined;
  const drawer = DRAWERS.find((d) => d.category === entry.category)!;
  const genre = subcategoryLabel(entry.category, entry.subcategorySlug);
  const { prev, next } = getNeighbours(entry);
  const chapters = isBook ? getEntries('books', bookSlug) : [];

  const back = isBook
    ? { href: `/books/${bookSlug}`, label: genre }
    : { href: `/${entry.category}?genre=${entry.subcategorySlug}`, label: `${drawer.en} · ${genre}` };

  const rootClass = ['lp rd', READER_FONT, theme ? `bp--${theme} rd--${theme} ${BOOK_FONTS[theme]}` : '']
    .filter(Boolean)
    .join(' ');

  return (
    <article className={rootClass} aria-labelledby="rd-title">
      {theme ? <BookThemeSync theme={theme} /> : null}
      {isBook ? <SaveResume book={bookSlug} url={entry.url} /> : null}
      <ReadingProgress />

      <header className="rd-head rd-col">
        <Link href={back.href} className="rd-back">
          <span aria-hidden="true">←</span> {back.label}
        </Link>

        <p className="rd-kicker lp-enter">
          <span className="rd-kicker__fr">{isBook ? book?.fr : drawer.fr}</span>
          <span className="rd-kicker__en">
            {isBook ? `Chapter ${entry.chapter} of ${chapters.length}` : genre}
          </span>
        </p>

        {isBook ? (
          <span className="rd-numeral lp-enter" style={{ ['--d' as string]: '60ms' }} aria-hidden="true">
            {toRoman(entry.chapter ?? 0)}
          </span>
        ) : null}

        <h1 id="rd-title" className="rd-title lp-enter" style={{ ['--d' as string]: '120ms' }}>
          {isBook ? <span className="sr-only">Chapter {entry.chapter}: </span> : null}
          {entry.title}
        </h1>

        {isBook ? null : (
          <p className="rd-lede lp-enter" style={{ ['--d' as string]: '180ms' }}>
            {entry.description}
          </p>
        )}

        <p className="rd-meta lp-enter" style={{ ['--d' as string]: '220ms' }}>
          <time dateTime={isoDate(entry.date)}>{longDate.format(new Date(entry.date))}</time>
          <span aria-hidden="true">·</span>
          <span>{minutes(entry)} min read</span>
        </p>

        <div className="lp-fleuron rd-fleuron" aria-hidden="true">
          ✦
        </div>
      </header>

      <div className="rd-prose rd-col">
        <MDXContent code={entry.body} components={mdxComponents} />
      </div>

      <footer className="rd-foot rd-col">
        <div className="rd-end" aria-hidden="true">
          ✦ ✦ ✦
        </div>

        <nav aria-label={isBook ? 'Chapters' : `More ${drawer.en.toLowerCase()}`} className="rd-steps">
          <Step entry={prev} dir="prev" isBook={isBook} />
          <Step entry={next} dir="next" isBook={isBook} />
        </nav>

        {isBook ? (
          <ChapterPicker
            current={entry.url}
            chapters={chapters.map((c) => ({
              url: c.url,
              label: `${toRoman(c.chapter ?? 0)} · ${c.title}`,
            }))}
          />
        ) : null}

        <Link href={back.href} className="lp-btn lp-btn--tonal rd-home">
          {isBook ? `Back to ${genre}` : `All ${drawer.en.toLowerCase()}`}
        </Link>
      </footer>
    </article>
  );
}

// One previous/next card
function Step({ entry, dir, isBook }: { entry?: Entry; dir: 'prev' | 'next'; isBook: boolean }) {
  const label = isBook
    ? dir === 'prev'
      ? 'Previous chapter'
      : 'Next chapter'
    : dir === 'prev'
      ? 'Previous'
      : 'Next';

  if (!entry) {
    const none = isBook
      ? dir === 'prev'
        ? 'This is the first chapter.'
        : 'The next chapter is still being written.'
      : dir === 'prev'
        ? 'Nothing earlier yet.'
        : 'This is the latest.';
    return <p className={`rd-step rd-step--${dir} rd-step--empty`}>{none}</p>;
  }

  return (
    <Link href={entry.url} className={`rd-step rd-step--${dir} glass`} rel={dir}>
      <span className="rd-step__dir">
        {dir === 'prev' ? <span aria-hidden="true">← </span> : null}
        {label}
        {dir === 'next' ? <span aria-hidden="true"> →</span> : null}
      </span>
      <span className="rd-step__title">
        {isBook ? <span className="rd-step__num">{toRoman(entry.chapter ?? 0)}</span> : null}
        {entry.title}
      </span>
      <span className="rd-step__meta">
        {isBook ? null : `${subcategoryLabel(entry.category, entry.subcategorySlug)} · `}
        <time dateTime={isoDate(entry.date)}>{longDate.format(new Date(entry.date))}</time>
      </span>
    </Link>
  );
}
