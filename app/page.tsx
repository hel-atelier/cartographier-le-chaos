import type { Metadata } from 'next';
import { entries } from '#site/content';
import { getEntries } from '@/lib/data/content';
import { DRAWERS, FEATURED_BOOK } from '@/lib/data/landing';
import { Hero } from '@/components/landing/Hero';
import {
  AboutNote,
  CategoryIndex,
  FeaturedBook,
  LatestEntries,
  Manifesto,
} from '@/components/landing/sections';
import { PixelRule } from '@/components/landing/parts';
import { SITE_TITLE } from '@/lib/data/meta';
import '@/components/landing/landing.css';

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description:
    'A personal blog. Anything that excites my mind, will eventually find its place in the map.',
};

export default function Page() {
  const latest = [...entries].sort((a, b) => b.date.localeCompare(a.date));
  const counts = DRAWERS.map((d) => getEntries(d.category).length);
  const chapters = getEntries('books', FEATURED_BOOK.subcategorySlug);

  return (
    <div className="lp">
      <Hero latest={latest[0]} readHref={`/books/${FEATURED_BOOK.subcategorySlug}`} total={entries.length} counts={counts} />
      <PixelRule />
      <Manifesto />
      <PixelRule />
      <CategoryIndex counts={counts} />
      <PixelRule />
      <FeaturedBook chapters={chapters} />
      <PixelRule />
      <LatestEntries entries={latest.slice(0, 6)} />
      <PixelRule />
      <AboutNote counts={counts} />
    </div>
  );
}
