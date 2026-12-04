import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { NOT_FOUND_METADATA } from '@/app/not-found';
import { Suspense } from 'react';
import { getEntries } from '@/lib/data/content';
import {
  GENRE_CATEGORIES,
  isGenreCategory,
  isSubcategory,
  subcategoriesOf,
  type GenreCategory,
} from '@/lib/data/meta';
import { DRAWERS } from '@/lib/data/landing';
import { openGraphFor } from '@/lib/seo';
import { ButtonLink } from '@/components/landing/parts';
import { CategoryHero } from '@/components/category/CategoryHero';
import { EntryBrowser, EntryGrid, type EntryCardData } from '@/components/category/EntryBrowser';
import '@/components/landing/landing.css';
import '@/components/category/category.css';
import { longDate } from '@/lib/format';

// Articles, literature and interpretations
type Params = { category: string };

export function generateStaticParams(): Params[] {
  return GENRE_CATEGORIES.map((category) => ({ category }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params;
  const drawer = DRAWERS.find((d) => d.category === category);
  if (!drawer || !isGenreCategory(category)) return NOT_FOUND_METADATA;
  return {
    title: drawer.en,
    description: drawer.blurb,
    openGraph: openGraphFor({ title: drawer.en, description: drawer.blurb, url: `/${category}` }),
  };
}

export default function CategoryPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={null}>
      <Category params={params} />
    </Suspense>
  );
}

async function Category({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  if (!isGenreCategory(category)) notFound();
  const drawer = DRAWERS.find((d) => d.category === category);
  if (!drawer) notFound();

  return <CategoryView category={category} drawer={drawer} />;
}

function CategoryView({ category, drawer }: { category: GenreCategory; drawer: (typeof DRAWERS)[number] }) {
  const all = getEntries(category);
  // Newest First.
  const entries: EntryCardData[] = all
    .filter((e) => isSubcategory(category, e.subcategory))
    .map((e) => ({
      url: e.url,
      title: e.title,
      description: e.description,
      date: e.date,
      genre: e.subcategory,
    }));
  const genresUsed = new Set(entries.map((e) => e.genre)).size;
  const pathname = `/${category}`;
  const subcategories = subcategoriesOf(category);

  return (
    <div className="lp">
      <CategoryHero
        drawer={drawer}
        stats={[
          { label: 'Entries', value: String(entries.length).padStart(2, '0') },
          { label: 'Genres', value: String(genresUsed).padStart(2, '0') },
          ...(entries[0] ? [{ label: 'Last filed', value: longDate.format(new Date(entries[0].date)) }] : []),
        ]}
      />

      {/* Entries */}
      <section aria-label={`${drawer.en} entries`} className="lp-section relative pb-24 lg:pb-32">
        <div className="lp-wrap flex flex-col gap-14">
          <Suspense
            fallback={
              <EntryGrid
                entries={entries}
                label={drawer.en}
                pathname={pathname}
                genre={null}
                page={1}
                subcategories={subcategories}
              />
            }
          >
            <EntryBrowser entries={entries} label={drawer.en} subcategories={subcategories} />
          </Suspense>

          <div className="flex justify-center border-t border-line pt-10">
            <ButtonLink href="/" variant="tonal">
              Go to the home page
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
