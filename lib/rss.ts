import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL, subcategoryLabel, type Category } from '@/lib/data/meta';

// RSS 2.0 feed of the latest entries, newest first. velite.config.ts calls `buildFeed` in its
// `complete` hook and writes the result to public/rss.xml, so `pnpm dev`, `pnpm build` and
// `pnpm build:pages` all serve it at /rss.xml.

export const FEED_PATH = '/rss.xml';
const FEED_SIZE = 50;

interface FeedEntry {
  title: string;
  category: Category;
  subcategorySlug: string;
  chapter?: number;
  date: string;
  description: string;
  url: string;
}

const escape = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const titleOf = (e: FeedEntry) =>
  e.chapter !== undefined
    ? `${subcategoryLabel(e.category, e.subcategorySlug)}, chapter ${e.chapter}: ${e.title}`
    : e.title;

function item(e: FeedEntry) {
  const link = escape(`${SITE_URL}${e.url}`);
  return `    <item>
      <title>${escape(titleOf(e))}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${new Date(e.date).toUTCString()}</pubDate>
      <category>${escape(subcategoryLabel(e.category, e.subcategorySlug))}</category>
      <description>${escape(e.description)}</description>
    </item>`;
}

export function buildFeed(entries: readonly FeedEntry[]): string {
  const latest = [...entries]
    .sort((a, b) => b.date.localeCompare(a.date) || a.url.localeCompare(b.url))
    .slice(0, FEED_SIZE);
  const updated = latest[0]
    ? `    <lastBuildDate>${new Date(latest[0].date).toUTCString()}</lastBuildDate>\n`
    : '';

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(SITE_TITLE)}</title>
    <link>${escape(SITE_URL)}/</link>
    <description>${escape(SITE_DESCRIPTION)}</description>
    <language>en</language>
    <atom:link href="${escape(SITE_URL + FEED_PATH)}" rel="self" type="application/rss+xml" />
${updated}${latest.map(item).join('\n')}
  </channel>
</rss>
`;
}
