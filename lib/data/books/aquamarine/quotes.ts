import type { Quote } from '@/lib/data/books/types';

export const QUOTES: readonly Quote[] = [
  { kind: 'book', text: 'Placeholder line from the book, chosen later.', chapter: 1 },
  {
    kind: 'outside',
    text: 'The sea, once it casts its spell, holds one in its net of wonder forever.',
    author: 'Jacques Cousteau',
  },
  { kind: 'book', text: 'Another placeholder line, to be replaced.', speaker: 'Character I' },
  { kind: 'outside', text: 'We are tied to the ocean.', author: 'John F. Kennedy', source: 'remarks, 1962' },
  { kind: 'book', text: 'A third placeholder from a later chapter.', chapter: 3 },
  {
    kind: 'outside',
    text: 'The cure for anything is salt water: sweat, tears or the sea.',
    author: 'Isak Dinesen',
    source: 'Seven Gothic Tales, 1934',
  },
  {
    kind: 'book',
    text: 'Placeholder: a line one of the characters says.',
    speaker: 'Character III',
    chapter: 2,
  },
  {
    kind: 'outside',
    text: 'It is not down in any map; true places never are.',
    author: 'Herman Melville',
    source: 'Moby-Dick, 1851',
  },
  { kind: 'book', text: 'Placeholder: something the narrator notices.', chapter: 4 },
];
