import { entries, type Entry } from '#site/content';
import type { Category } from '@/lib/data/meta';

const byDateDesc = (a: Entry, b: Entry) => new Date(b.date).getTime() - new Date(a.date).getTime();

const sortEntries = (a: Entry, b: Entry) =>
  a.chapter !== undefined && b.chapter !== undefined ? a.chapter - b.chapter : byDateDesc(a, b);

const lists = new Map<string, readonly Entry[]>();
const memo = (key: string, make: () => Entry[]) => {
  let list = lists.get(key);
  if (!list) lists.set(key, (list = Object.freeze(make())));
  return list;
};

export function getEntries(category: Category, subcategorySlug?: string): readonly Entry[] {
  return memo(`${category}/${subcategorySlug ?? '*'}`, () =>
    entries
      .filter(
        (e) =>
          e.category === category && (subcategorySlug === undefined || e.subcategorySlug === subcategorySlug),
      )
      .sort(sortEntries),
  );
}

export function getEntry(category: Category, subcategorySlug: string, slug: string) {
  return entries.find(
    (e) => e.category === category && e.subcategorySlug === subcategorySlug && e.slug === slug,
  );
}

export function getNeighbours(entry: Entry): { prev?: Entry; next?: Entry } {
  const list =
    entry.category === 'books'
      ? getEntries('books', entry.subcategorySlug)
      : memo(`${entry.category}/oldest-first`, () =>
          entries
            .filter((e) => e.category === entry.category)
            .sort((a, b) => a.date.localeCompare(b.date) || a.url.localeCompare(b.url)),
        );
  const i = list.findIndex((e) => e.url === entry.url);
  return { prev: list[i - 1], next: list[i + 1] };
}
