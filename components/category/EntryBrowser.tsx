'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import type { SubcategoryOption } from '@/lib/data/meta';

const PAGE_SIZE = 9;

// Plain data for one card: serializable
export interface EntryCardData {
  url: string;
  title: string;
  description: string;
  date: string; // ISO
  genre: string; // subcategory slug
}

const isoDate = (d: string) => d.slice(0, 10);

function href(pathname: string, genre: string | null, page: number) {
  const q = new URLSearchParams();
  if (genre) q.set('genre', genre);
  if (page > 1) q.set('page', String(page));
  const qs = q.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

interface GridProps {
  entries: readonly EntryCardData[];
  label: string;
  pathname: string;
  genre: string | null;
  page: number;
  subcategories: readonly SubcategoryOption[];
}

export function EntryGrid({ entries, label, pathname, genre, page, subcategories }: GridProps) {
  const labelOf = (slug: string) => subcategories.find((o) => o.slug === slug)?.label ?? slug;
  const counts: Record<string, number> = Object.fromEntries(
    subcategories.map((o) => [o.slug, entries.filter((e) => e.genre === o.slug).length]),
  );
  const filtered = genre ? entries.filter((e) => e.genre === genre) : entries;
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, page), pages);
  const start = (current - 1) * PAGE_SIZE;
  const shown = filtered.slice(start, start + PAGE_SIZE);

  return (
    <div className="flex flex-col gap-10">
      <nav aria-label="Filter by genre" className="flex flex-col gap-3">
        <ul className="cp-chips">
          <li>
            <Link
              href={href(pathname, null, 1)}
              scroll={false}
              className="cp-chip"
              aria-current={genre === null ? 'true' : undefined}
            >
              All <span className="cp-chip__count">{entries.length}</span>
            </Link>
          </li>
          {subcategories.map(({ slug: g, label: name }) =>
            counts[g] > 0 ? (
              <li key={g}>
                <Link
                  href={href(pathname, g, 1)}
                  scroll={false}
                  className="cp-chip"
                  aria-current={genre === g ? 'true' : undefined}
                >
                  {name} <span className="cp-chip__count">{counts[g]}</span>
                </Link>
              </li>
            ) : (
              <li key={g}>
                <span className="cp-chip cp-chip--empty" aria-disabled="true">
                  {name} <span className="cp-chip__count">0</span>
                </span>
              </li>
            ),
          )}
        </ul>
      </nav>

      <p className="sr-only" aria-live="polite">
        {filtered.length === 0
          ? `No ${label.toLowerCase()} in ${genre ? labelOf(genre) : 'any genre'} yet.`
          : `Showing ${start + 1} to ${start + shown.length} of ${filtered.length}${genre ? ` in ${labelOf(genre)}` : ''}.`}
      </p>

      {shown.length > 0 ? (
        <ul className="cp-grid">
          {shown.map((e) => (
            <li key={e.url} className="min-w-0">
              <Link href={e.url} className="cp-card glass group">
                <span className="flex items-center justify-between gap-3">
                  <span className="cp-card__genre">{labelOf(e.genre)}</span>
                  <span className="font-mono text-xs tabular-nums text-muted">{isoDate(e.date)}</span>
                </span>
                <span className="cp-card__title">{e.title}</span>
                <span className="cp-card__desc">{e.description}</span>
                <span className="lp-drawer__go mt-auto">Read the entry</span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="cp-empty glass">
          <span className="font-gothic text-3xl text-gold">Rien ici</span>
          <p className="text-muted">Nothing filed under {genre ? labelOf(genre) : 'this category'} yet.</p>
        </div>
      )}

      {pages > 1 ? (
        <nav aria-label="Pages" className="cp-pager">
          {current > 1 ? (
            <Link href={href(pathname, genre, current - 1)} className="cp-page cp-page--step">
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
                  href={href(pathname, genre, n)}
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
            <Link href={href(pathname, genre, current + 1)} className="cp-page cp-page--step">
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

export function EntryBrowser({
  entries,
  label,
  subcategories,
}: {
  entries: readonly EntryCardData[];
  label: string;
  subcategories: readonly SubcategoryOption[];
}) {
  const params = useSearchParams();
  const pathname = usePathname();
  const g = params.get('genre');
  const p = Number.parseInt(params.get('page') ?? '1', 10);
  return (
    <EntryGrid
      entries={entries}
      label={label}
      pathname={pathname}
      genre={g && subcategories.some((o) => o.slug === g) ? g : null}
      subcategories={subcategories}
      page={Number.isFinite(p) ? p : 1}
    />
  );
}
