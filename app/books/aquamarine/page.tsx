import type { Metadata } from 'next';
import { BookPage, bookMetadata } from '@/components/book/BookPage';
import { CHARACTERS } from '@/lib/data/books/aquamarine/characters';
import { QUOTES } from '@/lib/data/books/aquamarine/quotes';

export const metadata: Metadata = bookMetadata('aquamarine');

export default function AquamarinePage() {
  return (
    <BookPage
      slug="aquamarine"
      ordinal="Book one"
      characters={CHARACTERS}
      quotes={QUOTES}
      theme="aquamarine"
    />
  );
}
