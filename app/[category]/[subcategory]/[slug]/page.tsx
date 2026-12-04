import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { NOT_FOUND_METADATA } from '@/app/not-found';
import { entries } from '#site/content';
import { getEntry } from '@/lib/data/content';
import { isCategory, subcategoryLabel } from '@/lib/data/meta';
import { Reader } from '@/components/reader/Reader';
import { openGraphFor } from '@/lib/seo';
import { Suspense } from 'react';

type Params = { category: string; subcategory: string; slug: string };

const findEntry = ({ category, subcategory, slug }: Params) =>
  isCategory(category) ? getEntry(category, subcategory, slug) : undefined;

export function generateStaticParams(): Params[] {
  return entries.map((e) => ({
    category: e.category,
    subcategory: e.subcategorySlug,
    slug: e.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const entry = findEntry(await params);
  if (!entry) return NOT_FOUND_METADATA;
  const where = subcategoryLabel(entry.category, entry.subcategorySlug);
  const title =
    entry.chapter !== undefined ? `${entry.title} · Chapter ${entry.chapter} · ${where}` : entry.title;
  return {
    title,
    description: entry.description,
    openGraph: openGraphFor({
      type: 'article',
      title,
      description: entry.description,
      url: entry.url,
      publishedTime: entry.date,
      section: where,
    }),
  };
}

export default function EntryPage({ params }: { params: Promise<Params> }) {
  return (
    <Suspense fallback={null}>
      <Entry params={params} />
    </Suspense>
  );
}

async function Entry({ params }: { params: Promise<Params> }) {
  const entry = findEntry(await params);
  if (!entry) notFound();

  return <Reader entry={entry} />;
}
