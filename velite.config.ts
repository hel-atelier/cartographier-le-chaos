import { existsSync, writeFileSync } from 'node:fs';
import { defineConfig, s } from 'velite';
import {
  BASE_PATH,
  CATEGORIES,
  EXTRA_KINDS,
  isSubcategory,
  SUBCATEGORIES,
  subcategoriesOf,
} from '@/lib/data/meta';
import { buildFeed, FEED_PATH } from '@/lib/rss';
import { writeImageSizes } from '@/lib/image-sizes';
import { buildRobots, buildSitemap, ROBOTS_PATH, SITEMAP_PATH } from '@/lib/sitemap';

const BOOK_SLUGS = Object.keys(SUBCATEGORIES.books) as [string, ...string[]];
const KIND_SLUGS = Object.keys(EXTRA_KINDS) as [string, ...string[]];

export default defineConfig({
  root: 'content',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: `${BASE_PATH}/static/`,
    name: '[name]-[hash:8].[ext]',
    clean: true,
  },
  prepare: ({ entries }) => {
    const seen = new Map<string, string>();
    for (const e of entries) {
      if (e.category !== 'books' || e.chapter === undefined) continue;
      const key = `${e.subcategory}#${e.chapter}`;
      const other = seen.get(key);
      if (other)
        throw new Error(`${e.path}: chapter ${e.chapter} of "${e.subcategory}" is already used by ${other}`);
      seen.set(key, e.path);
    }
  },
  complete: async ({ entries }) => {
    writeFileSync(`public${FEED_PATH}`, buildFeed(entries));
    writeFileSync(`public${SITEMAP_PATH}`, buildSitemap(entries));
    writeFileSync(`public${ROBOTS_PATH}`, buildRobots());
    await writeImageSizes();
  },
  collections: {
    entries: {
      name: 'Entry',
      pattern: `{${CATEGORIES.join(',')}}/**/*.mdx`,
      schema: s
        .object({
          path: s.path(),
          title: s.string().max(200),
          category: s.enum(CATEGORIES),
          subcategory: s.string().max(100),
          chapter: s.number().int().positive().optional(),
          date: s.isodate(),
          description: s.string().max(500),
          metadata: s.metadata(),
          body: s.mdx(),
        })
        .transform((data, { addIssue }) => {
          const [dir, subcategorySlug, slug, ...extra] = data.path.split('/');

          if (!subcategorySlug || !slug || extra.length > 0) {
            addIssue({
              fatal: true,
              code: 'custom',
              message: `${data.path}: must be <category>/<subcategory>/<slug>.mdx`,
            });
          }
          if (dir !== data.category) {
            addIssue({
              fatal: true,
              code: 'custom',
              message: `${data.path}: category "${data.category}" does not match directory "${dir}"`,
            });
          }
          if (!isSubcategory(data.category, data.subcategory)) {
            addIssue({
              fatal: true,
              code: 'custom',
              message: `${data.path}: subcategory "${data.subcategory}" is not allowed in ${data.category} (${subcategoriesOf(
                data.category,
              )
                .map((o) => o.slug)
                .join(', ')})`,
            });
          } else if (subcategorySlug !== data.subcategory) {
            addIssue({
              fatal: true,
              code: 'custom',
              message: `${data.path}: subcategory "${data.subcategory}" does not match directory "${subcategorySlug}"`,
            });
          }
          if (data.category === 'books' && data.chapter === undefined) {
            addIssue({
              fatal: true,
              code: 'custom',
              message: `${data.path}: book chapters need a chapter number`,
            });
          }
          if (data.chapter !== undefined && data.category !== 'books') {
            addIssue({
              fatal: true,
              code: 'custom',
              message: `${data.path}: chapter is only allowed in books`,
            });
          }

          return {
            ...data,
            subcategorySlug,
            slug,
            url: `/${data.path}`,
          };
        }),
    },
    extras: {
      name: 'Extra',
      pattern: 'extras/**/*.mdx',
      schema: s
        .object({
          path: s.path(),
          title: s.string().max(120),
          book: s.enum(BOOK_SLUGS),
          kind: s.enum(KIND_SLUGS),
          summary: s.string().max(200),
          cover: s.string().optional(),
          credit: s.string().optional(),
          order: s.number().int().optional(),
          body: s.mdx(),
        })
        .transform((data, { addIssue }) => {
          const [root, book, slug, ...extra] = data.path.split('/');
          if (root !== 'extras' || !book || !slug || extra.length > 0) {
            addIssue({
              fatal: true,
              code: 'custom',
              message: `${data.path}: must be extras/<book>/<slug>.mdx`,
            });
          } else if (book !== data.book) {
            addIssue({
              fatal: true,
              code: 'custom',
              message: `${data.path}: book "${data.book}" does not match directory "${book}"`,
            });
          }
          if (data.cover && !existsSync(`public${data.cover}`)) {
            addIssue({
              fatal: true,
              code: 'custom',
              message: `${data.path}: cover ${data.cover} is not in public/`,
            });
          }
          return { ...data, slug };
        }),
    },
  },
});
