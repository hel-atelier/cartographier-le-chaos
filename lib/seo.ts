import type { Metadata } from 'next';
import { SITE_TITLE } from '@/lib/data/meta';

export const OG_IMAGE = { url: '/og.jpg', width: 1200, height: 630, alt: `${SITE_TITLE}: home page` };

type OpenGraph = NonNullable<Metadata['openGraph']>;

export function openGraphFor(extra: OpenGraph = {}): OpenGraph {
  return {
    siteName: SITE_TITLE,
    locale: 'en',
    type: 'website',
    images: [OG_IMAGE],
    ...extra,
  } as OpenGraph;
}

export const TWITTER: Metadata['twitter'] = { card: 'summary_large_image', images: [OG_IMAGE.url] };
