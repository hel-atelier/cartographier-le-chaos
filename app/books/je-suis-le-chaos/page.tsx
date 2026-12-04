import type { Metadata } from 'next';
import { BookPage, bookMetadata } from '@/components/book/BookPage';
import { CHARACTERS } from '@/lib/data/books/je-suis-le-chaos/characters';
import { QUOTES } from '@/lib/data/books/je-suis-le-chaos/quotes';

export const metadata: Metadata = bookMetadata('je-suis-le-chaos');

export default function JeSuisLeChaosPage() {
  return (
    <BookPage
      slug="je-suis-le-chaos"
      ordinal="Book two"
      characters={CHARACTERS}
      quotes={QUOTES}
      theme="chaos"
    />
  );
}
