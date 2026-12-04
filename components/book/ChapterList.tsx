'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import { isoDate, toRoman } from '@/lib/format';
import { readResume, saveResume } from '@/lib/resume';

const CHAPTERS_PER_PAGE = 12;

export interface ChapterItem {
  url: string;
  title: string;
  chapter: number;
  date: string;
}

interface ListProps {
  book: string; // slug, for the resume key
  chapters: readonly ChapterItem[]; // reading order
  pathname: string;
  page: number;
  resumeUrl: string | null;
}

const pageHref = (pathname: string, page: number) =>
  page > 1 ? `${pathname}?page=${page}#chapters` : `${pathname}#chapters`;

export function ChapterListView({ book, chapters, pathname, page, resumeUrl }: ListProps) {
  const pages = Math.max(1, Math.ceil(chapters.length / CHAPTERS_PER_PAGE));
  const current = Math.min(Math.max(1, page), pages);
  const shown = chapters.slice((current - 1) * CHAPTERS_PER_PAGE, current * CHAPTERS_PER_PAGE);
  const first = chapters[0];
  const latest = chapters.at(-1);
  const resume = resumeUrl ? chapters.find((c) => c.url === resumeUrl) : undefined;
  const remember = (url: string) => () => saveResume(book, url);

  if (!first || !latest) {
    return <p className="bp-empty glass">No chapters yet. The first one is on its way.</p>;
  }

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-wrap items-center gap-3">
        {resume ? (
          <Link href={resume.url} className="lp-btn lp-btn--filled" onClick={remember(resume.url)}>
            Resume at chapter {toRoman(resume.chapter)}
          </Link>
        ) : null}
        <Link
          href={first.url}
          className={`lp-btn ${resume ? 'lp-btn--tonal' : 'lp-btn--filled'}`}
          onClick={remember(first.url)}
        >
          Read the first chapter
        </Link>
        <Link href={latest.url} className="lp-btn lp-btn--tonal" onClick={remember(latest.url)}>
          Read the latest chapter
        </Link>
      </div>

      <ol className="bp-chapters">
        {shown.map((c) => (
          <li key={c.url}>
            <Link
              href={c.url}
              className="bp-chapter group"
              onClick={remember(c.url)}
              aria-current={resume?.url === c.url ? 'true' : undefined}
            >
              <span className="bp-chapter__num" aria-hidden="true">
                {toRoman(c.chapter)}
              </span>
              <span className="bp-chapter__title">
                <span className="sr-only">Chapter {c.chapter}: </span>
                {c.title}
              </span>
              {resume?.url === c.url ? <span className="bp-chapter__mark">You left off here</span> : null}
              <span className="bp-chapter__date">{isoDate(c.date)}</span>
            </Link>
          </li>
        ))}
      </ol>

      {pages > 1 ? (
        <nav aria-label="Chapter pages" className="cp-pager">
          {current > 1 ? (
            <Link href={pageHref(pathname, current - 1)} className="cp-page cp-page--step">
              <span aria-hidden="true">←</span> Previous
            </Link>
          ) : (
            <span className="cp-page cp-page--step cp-page--off" aria-hidden="true">
              <span>←</span> Previous
            </span>
          )}
          <ol className="flex flex-wrap items-center gap-2">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <li key={n}>
                <Link
                  href={pageHref(pathname, n)}
                  className="cp-page"
                  aria-label={`Page ${n}`}
                  aria-current={n === current ? 'page' : undefined}
                >
                  {n}
                </Link>
              </li>
            ))}
          </ol>
          {current < pages ? (
            <Link href={pageHref(pathname, current + 1)} className="cp-page cp-page--step">
              Next <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <span className="cp-page cp-page--step cp-page--off" aria-hidden="true">
              Next <span>→</span>
            </span>
          )}
        </nav>
      ) : null}
    </div>
  );
}

const subscribeStorage = (onChange: () => void) => {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
};

export function ChapterList({ book, chapters }: { book: string; chapters: readonly ChapterItem[] }) {
  const params = useSearchParams();
  const pathname = usePathname();
  const resumeUrl = useSyncExternalStore(
    subscribeStorage,
    () => readResume(book),
    () => null,
  );
  const p = Number.parseInt(params.get('page') ?? '1', 10);
  return (
    <ChapterListView
      book={book}
      chapters={chapters}
      pathname={pathname}
      page={Number.isFinite(p) ? p : 1}
      resumeUrl={resumeUrl}
    />
  );
}
