import { GENRE_CATEGORIES, IS_STATIC_EXPORT, SITE_URL, SUBCATEGORIES } from '@/lib/data/meta';

export const SITEMAP_PATH = '/sitemap.xml';
export const ROBOTS_PATH = '/robots.txt';

interface SitemapEntry {
  url: string; // site path of an entry
  date: string;
}

const page = (path: string) => `${SITE_URL}${path === '/' ? '/' : IS_STATIC_EXPORT ? `${path}/` : path}`;

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function buildSitemap(entries: readonly SitemapEntry[]): string {
  const newest = entries.reduce((max, e) => (e.date > max ? e.date : max), '');
  const fixed = [
    '/',
    '/about',
    '/contact',
    '/books',
    ...Object.keys(SUBCATEGORIES.books).map((book) => `/books/${book}`),
    ...GENRE_CATEGORIES.map((category) => `/${category}`),
  ].map((path) => ({ loc: page(path), lastmod: path === '/' ? newest : '' }));
  const content = [...entries]
    .sort((a, b) => a.url.localeCompare(b.url))
    .map((e) => ({ loc: page(e.url), lastmod: e.date }));

  const urls = [...fixed, ...content].map(
    ({ loc, lastmod }) =>
      `  <url>\n    <loc>${escape(loc)}</loc>\n${lastmod ? `    <lastmod>${lastmod.slice(0, 10)}</lastmod>\n` : ''}  </url>`,
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;
}

export function buildRobots(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}${SITEMAP_PATH}\n`;
}
