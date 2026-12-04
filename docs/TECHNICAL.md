# Technical guide

[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Velite](https://img.shields.io/badge/Velite-0.4-1B1F24?style=flat-square&logo=mdx&logoColor=white)](https://velite.js.org)
[![sharp](https://img.shields.io/badge/sharp-0.35-99CC00?style=flat-square&logo=sharp&logoColor=white)](https://sharp.pixelplumbing.com)

[Back to README](../README.md) · [Deployment](DEPLOYMENT.md)

## Contents

1. [Stack](#stack)
2. [Project layout](#project-layout)
3. [Build pipeline](#build-pipeline)
4. [Routes](#routes)
5. [Content](#content)
6. [Images](#images)
7. [Customising the site](#customising-the-site)
8. [Deployment](#deployment)
9. [Gotchas](#gotchas)

## Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 16.4.6, App Router | `cacheComponents` and `partialPrefetching` on for normal builds, off for the Pages export. Experimental `globalNotFound` |
| UI | React 19.3 | Server components by default; 21 client components |
| Language | TypeScript 6.0, strict | Path aliases: `@/*` (repo root), `#site/content`, `#site/image-sizes` |
| Styling | Tailwind CSS 4.3 through the Turbopack loader, plus per-area CSS files | Theme tokens in `app/globals.css` |
| Content | Velite 0.4 (MDX with Zod schemas) | Output in `.velite/`, run with `--strict` |
| Animation | framer-motion (navbar), custom canvas engines (footer rings, 404 glitch, contour ground) | Every animation stops under `prefers-reduced-motion` |
| Icons | lucide-react, simple-icons | |
| Fonts | `next/font/google`, self-hosted at build | Site: Geist, Geist Mono, Grenze Gotisch, Silkscreen. Reader: Literata. Books: Cinzel, Cinzel Decorative, UnifrakturMaguntia |
| Images | `next/image` (unoptimized on Pages), sharp for build-time sizes and `pnpm images` | |
| Tooling | pnpm 12, ESLint 9 (`eslint-config-next`), Prettier 3 | Dependency overrides in `pnpm-workspace.yaml` |
| Hosting | GitHub Pages, static export under `/cartographier-le-chaos/` | |

## Project layout

```text
app/                    Routes (App Router)
components/             UI, one folder per area (see COMPONENTS.md)
content/                MDX: <category>/<subcategory>/<slug>.mdx, extras/<book>/<slug>.mdx
lib/
  data/                 All copy, lists and taxonomy (edit these to customise)
    books/<book>/       Characters and quotes per book
  rings/, glitch/       Canvas engines and presets
  media.ts              Image registry: PLATES, image(), publicAsset()
  image-sizes.ts        Build-time image size reader
  rss.ts                RSS feed builder
  fonts*.ts             Font loading
public/
  media/                All images (plates, book media, contact)
scripts/
  optimize-images.mjs   pnpm images
  check-export.mjs      pnpm test (smoke test of the static export)
  check-server-build.mjs  guard run by pnpm start
.github/workflows/
  ci.yml                On main: lint, typecheck, builds, smoke test, deploy to GitHub Pages
docs/                   This documentation
velite.config.ts        Content schema, validation, build hooks
next.config.ts          Pages export switch, experimental flags
```

## Build pipeline

`pnpm dev` and `pnpm build` run `velite build --strict` first, then Next.js.

1. **Velite** compiles `content/**/*.mdx` into `.velite/` (`entries`, `extras`). Schema checks in `velite.config.ts` fail the build on a bad entry: wrong folder, unknown subcategory, missing or duplicate chapter number, missing extra cover.
2. **Velite `complete` hook** writes two generated files:
   - `public/rss.xml`, the 50 newest entries (`lib/rss.ts`).
   - `public/sitemap.xml` and `public/robots.txt` (`lib/sitemap.ts`).
   - `.velite/image-sizes.json`, the pixel size of every image in `public/media/` (`lib/image-sizes.ts`).
3. **Next.js** prerenders every route from the Velite data. `generateStaticParams` lists every category and entry.

Generated, not committed: `.velite/`, `.next/`, `out/`, `public/static/`, `public/rss.xml`, `public/sitemap.xml`, `public/robots.txt`.

### Checks

| Command | What it checks |
|---|---|
| `pnpm lint`, `pnpm format:check` | ESLint, Prettier |
| `pnpm typecheck` | Builds content, then `tsc --noEmit` |
| `pnpm test` | After `pnpm build:pages`: every sitemap page was exported with a title, description, Open Graph image and CSP tag, and every same-site link, script, stylesheet and image resolves to a file in `out/` |

CI (`.github/workflows/ci.yml`) runs all of them plus both builds on every push to `main`, then deploys. Other branches don't trigger it; run `pnpm lint`, `pnpm typecheck`, `pnpm build:pages` and `pnpm test` locally before merging.

## Routes

| Route | File | Notes |
|---|---|---|
| `/` | `app/page.tsx` | Landing |
| `/articles`, `/literature`, `/interpretations` | `app/[category]/page.tsx` | Genre filter and paging through `?genre=&page=` |
| `/books` | `app/books/page.tsx` | One section per book |
| `/books/aquamarine`, `/books/je-suis-le-chaos` | `app/books/<slug>/page.tsx` | `BookPage` template with a per-book theme |
| `/<category>/<subcategory>/<slug>` | `app/[category]/[subcategory]/[slug]/page.tsx` | Reader |
| `/about`, `/contact` | `app/about/page.tsx`, `app/contact/page.tsx` | |
| 404 | `app/global-not-found.tsx`, `app/not-found.tsx` | Unmatched URL, and `notFound()` inside a route |
| `/rss.xml` | generated into `public/` | |

## Content

### Entries

File: `content/<category>/<subcategory>/<slug>.mdx`. The URL is the same path.

```yaml
---
title: The title                 # max 200 characters
category: articles               # books | articles | literature | interpretations; must match the folder
subcategory: tech                # must be listed in SUBCATEGORIES and match the folder
date: 2026-11-27
description: One or two lines.   # max 500 characters; used in cards, metadata and RSS
chapter: 3                       # books only, required there, unique per book
---
```

Reading time and word count are computed automatically.

### Extras

File: `content/extras/<book>/<slug>.mdx`. Shown as cards on the book page; each opens in a modal.

```yaml
---
title: Poster references
book: aquamarine                 # must match the folder
kind: inspo                      # moodboard | characters | maps | inspo
summary: One line for the card.  # max 200 characters
cover: /media/plates/mucha-job.webp   # optional; must exist in public/
credit: Artist, work, licence    # optional; printed on the book page
order: 4                         # optional; lower first
---
```

### Taxonomy

Categories, subcategories (genres, and one per book) and extra kinds live in `lib/data/meta.ts` (`CATEGORIES`, `SUBCATEGORIES`, `EXTRA_KINDS`). Add a subcategory there before filing entries under it.

## Images

All images live in `public/media/`.

| Folder | Holds | Referenced from |
|---|---|---|
| `public/media/plates/` | The site's own art | `PLATES` in `lib/media.ts` (with alt text and credit); extras `cover` |
| `public/media/<book>/characters/` | Character portraits, 4:5, at least 560 px wide | `lib/data/books/<book>/characters.ts` |
| `public/media/contact/` | Contact portrait and cabinet thumbnails | `lib/data/contact.ts` |

### Adding or replacing an image

1. Put the file in the right folder.
2. Run `pnpm images`. It resizes to at most 1400 px on the long edge and converts to WebP at quality 75. Originals in other formats are deleted (keep them with `--keep`), and the script lists every reference to the old file name.
3. Point the data file, MDX or `PLATES` entry at the new path.
4. Update its credit, in code and in [CREDITS.md](CREDITS.md).

Options: `--dry` (preview), `--max <px>`, `--quality <0-100>`, `--budget <KB>` (re-encode WebPs above this size, default 300), and paths to limit the run.

### How sizes work

`next/image` needs each image's width and height to reserve space before it loads. Images in `public/` carry no size information, so the build reads it:

- `lib/image-sizes.ts` reads every file in `public/media/` with sharp and writes `.velite/image-sizes.json`.
- `image('/media/plates/x.webp')` in `lib/media.ts` returns `{ src, width, height }`, with the GitHub Pages prefix added to `src`.
- A path that isn't in the list throws, so a misspelt plate path fails the build.

While `pnpm dev` is running, run `pnpm content` after adding an image to refresh the list.

For images in MDX, add `width` and `height` to reserve space: `<img src="/media/…" alt="…" width={1200} height={800} />`.

## Customising the site

| To change | Edit |
|---|---|
| Colours (light and dark) | CSS variables at the top of `app/globals.css` (`--bg`, `--ink`, `--primary`, `--gold`, …). Dark values are in the `prefers-color-scheme: dark` block. Tailwind names (`bg-bg`, `text-ink`) map to them in `@theme inline` |
| Book colours and fonts | `components/book/themes.css` (`aquamarine`, `chaos`), fonts in `lib/fonts-books.ts` |
| Site fonts | `lib/fonts.ts`, reader font in `lib/fonts-reader.ts` |
| Site title, description, URL | `SITE_TITLE`, `SITE_DESCRIPTION`, `SITE_URL` in `lib/data/meta.ts` |
| Share preview (Open Graph, Twitter) | Image: `public/og.jpg`, 1200 x 630. Shared fields: `lib/seo.ts`. Entries, books and categories set their own title and description; articles also send their date and genre |
| Sitemap, robots.txt | `lib/sitemap.ts` (fixed pages are listed there; entries are added automatically) |
| Navbar items and footer link columns | `NAV_ITEMS` and `CATEGORY_NAV` in `lib/data/navigation.ts` (the footer columns reuse them) |
| Social links | `SOCIAL_LINKS` in `lib/data/footer.ts` (footer and contact switchboard) |
| Contact email | `encodedHref` of the Email entry in `lib/data/footer.ts`: Base64 of the `mailto:` link, decoded in the browser so the address isn't in the HTML. Generate with `node -e "console.log(btoa('mailto:you@example.com'))"` |
| Security policy (CSP, referrer) | `lib/security.ts`. Sent as headers on server builds (`next.config.ts`), as a `<meta>` tag in the Pages export (`app/layout.tsx`, `app/global-not-found.tsx`). Allow a new external source there before embedding it |
| Footer ring words | `FOOTER_RINGS` in `lib/rings/presets.ts` |
| Landing copy | `lib/data/landing.ts`: `DRAWERS` (category blurbs and plates), `MANIFESTO`, `FEATURED_BOOK`, `BOOKS` (blurbs and covers) |
| About page | `lib/data/about.ts` |
| Contact page | `lib/data/contact.ts` |
| A book's characters | `lib/data/books/<book>/characters.ts` |
| A book's quotes | `lib/data/books/<book>/quotes.ts` |
| Categories and genres | `lib/data/meta.ts` |
| Entries per page | `PAGE_SIZE` in `components/category/EntryBrowser.tsx`, `CHAPTERS_PER_PAGE` in `components/book/ChapterList.tsx` |
| RSS length | `FEED_SIZE` in `lib/rss.ts` |

### Adding a book

1. Add the slug and title to `SUBCATEGORIES.books` in `lib/data/meta.ts`.
2. Add its entry to `BOOKS` in `lib/data/landing.ts` (blurb, cover plate).
3. Create `lib/data/books/<slug>/characters.ts` and `quotes.ts` (types in `lib/data/books/types.ts`).
4. Create `app/books/<slug>/page.tsx`, copying `app/books/aquamarine/page.tsx` and choosing a `theme`.
5. Map the slug to a theme in `BOOK_THEMES` (`components/book/themes.tsx`). For a new look, add a theme to `themes.tsx` and `themes.css`.
6. Write chapters in `content/books/<slug>/`, each with a unique `chapter` number.

### Removing sample content

- **Book chapters** are named `content/books/<book>/chapter-NN.mdx`, and the samples already use those names (Aquamarine 01 to 14, Je suis le chaos 01 to 02). To write chapter 2, overwrite `chapter-02.mdx`: keep `chapter: 2` and replace the title, date, description and body. Delete the sample chapters past your last real one. Two files with the same `chapter` number in one book fail the build.
- **Genre entries:** delete `content/articles/*/sample-*.mdx`, `content/literature/*/sample-*.mdx` and `content/interpretations/*/sample-*.mdx` once real entries exist. Name real entries after their title (`content/articles/tech/my-first-post.mdx`); the file name is the URL.
- **Extras:** replace the sample extras in `content/extras/<book>/`.

Every sample entry and chapter has a description starting with "Sample" or "Placeholder", so `grep -rl "^description: \(Sample\|Placeholder\)" content` lists the ones left (extras use `summary` and are listed by folder).

## Deployment

| Variable | Effect |
|---|---|
| `NEXT_PUBLIC_DEPLOY=pages` | Set by `pnpm build:pages`. Static export, `basePath` `/cartographier-le-chaos`, trailing slashes, unoptimized images, Cache Components off |
| `NEXT_PUBLIC_SITE_URL` | Absolute site URL for RSS links (no trailing slash). Defaults to the GitHub Pages URL |

`pnpm build:pages` writes the site to `out/`; publish that folder. It also overwrites `.next/`; `pnpm start` detects that and asks for `pnpm build` instead of serving the export.

Step-by-step setup for GitHub Pages, and the changes needed for Vercel, Netlify, a Node server, Docker or any static host: [Deployment guide](DEPLOYMENT.md).

## Gotchas

1. **Cache Components keeps visited pages in the DOM**, hidden by `<Activity>`. Never style the site from a page's presence (`:root:has(.page-class)`); it keeps matching after you leave. Book themes use `<html data-book-theme>` from `BookThemeSync`.
2. **`global-not-found` is its own root layout.** Its buttons use full page loads (`<a>`, `location.assign`).
3. **`useSearchParams` must sit inside `<Suspense>`.** Browser-only values (localStorage, the 404 path) use `useSyncExternalStore` with a server snapshot.
4. **Velite 0.4 ignores `strict` in the config.** Only the `--strict` CLI flag fails the build; keep it in the scripts.
5. **Unlayered CSS beats Tailwind utilities.** Fix an override with a scoped CSS rule, not a utility.
6. **`PageBackground` renders last in `<body>`** so nodes injected by browser extensions don't break hydration.
7. **String `src` values don't get the Pages `basePath`.** Use `image()` or `publicAsset()` from `lib/media.ts`.
8. **RSS is written by Velite, not a route handler.** The export needs `force-static`, which Cache Components rejects.
9. **`notFound()` inside a route can answer HTTP 200 on a Node server** (streaming has started; a repeat request is often 404). The page still shows the 404 design, its title and `noindex`. The static export returns a real 404.
10. **Next.js docs for this version** are in `node_modules/next/dist/docs/`. APIs differ from older releases.
11. **Content Security Policy:** everything loads from the site's own origin. An embed (YouTube, external images or scripts) is blocked until its origin is added in `lib/security.ts`.

### Summarized by Claude Sonnet
