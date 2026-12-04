import type { Quote } from '@/lib/data/books/types';

export const QUOTES: readonly Quote[] = [
  { kind: 'book', text: 'Placeholder line from the book, chosen later.', chapter: 1 },
  {
    kind: 'outside',
    text: 'Chaos was the law of nature; Order was the dream of man.',
    author: 'Henry Adams',
    source: 'The Education of Henry Adams, 1907',
  },
  { kind: 'book', text: 'Another placeholder line, to be replaced.', speaker: 'Character II' },
  {
    kind: 'outside',
    text: 'Chaos is merely order waiting to be deciphered.',
    author: 'José Saramago',
    source: 'The Double, 2002',
  },
  { kind: 'book', text: 'A third placeholder, from the second chapter.', chapter: 2 },
  {
    kind: 'outside',
    text: 'Rudis indigestaque moles: a rough and unordered mass.',
    author: 'Ovid',
    source: 'Metamorphoses, I.7',
  },
  { kind: 'book', text: 'Placeholder: something the narrator admits.', speaker: 'Character IV', chapter: 1 },
  { kind: 'book', text: 'Placeholder: a line to close the row.', chapter: 2 },
];
