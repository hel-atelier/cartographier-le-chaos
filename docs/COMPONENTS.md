# Components

[![React](https://img.shields.io/badge/React-19.3-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Server first](https://img.shields.io/badge/Server_components-default-2B48A6?style=flat-square)](#conventions)
[![Client](https://img.shields.io/badge/Client_components-21_files-7E5A0E?style=flat-square)](#conventions)

[Back to README](../README.md)

Every component in `components/`, grouped by area. **Kind** is `Server` (rendered at build time, no JavaScript shipped) or `Client` (`'use client'`, hydrated in the browser).

## Conventions

- Components render on the server unless they need state, effects or browser APIs.
- Copy and lists never live in components. They come from `lib/data/` (see [Technical guide: Customising](TECHNICAL.md#customising-the-site)).
- Each area keeps its own stylesheet with a class prefix: `lp-` landing, `cp-` category, `bp-` book, `rd-` reader, `ab-` about, `ct-` contact.
- Hooks that read the URL (`useSearchParams`) sit inside `<Suspense>`, with a hook-free `…View` / `…Grid` twin rendered as the fallback.

## Layout chrome

Rendered on every page by `app/layout.tsx`.

| Component | File | Kind | Purpose |
|---|---|---|---|
| `MaterialRadialNav` | `layout/MaterialRadialNavbar.tsx` | Client | Navbar root: picks desktop corner menus or the compact dial |
| `CornerMenu` | `layout/nav-desktop.tsx` | Client | Desktop quarter-circle menus |
| `CompactNav` | `layout/nav-compact.tsx` | Client | Rotary dial for small screens |
| `NavLink`, `IconSwap`, tokens | `layout/nav-shared.tsx` | Client | Shared nav atoms, style tokens, focus helpers |
| `useNavigationLayout` | `layout/useNavigationLayout.ts` | Client hook | Chooses desktop or compact layout from viewport |
| `Footer` | `layout/MinimaFooter.tsx` | Server | Link columns and social buttons (`lib/data/footer.ts`) |
| `FooterStage` | `layout/footer-stage.tsx` | Client | Map stage: word rings, crop marks, pointer coordinates, clock |
| `WordRings`, `GlitchStrip` | `layout/canvas-effects.tsx` | Client | Canvas wrappers for `lib/rings/engine.ts` and `lib/glitch/engine.ts` |
| `PageBackground`, `ContourField` | `layout/ContourField.tsx` | Client | Site-wide contour-map ground and glows |
| `EncodedLink` | `layout/EncodedLink.tsx` | Client | Link whose href (the email `mailto:`) is decoded in the browser, keeping it out of the HTML |

## Landing page

Used by `app/page.tsx`.

| Component | File | Kind | Purpose |
|---|---|---|---|
| `Hero` | `landing/Hero.tsx` | Server | Title, lede, latest-entry readout, hero plate |
| `Manifesto` | `landing/sections.tsx` | Server | Manifesto text and quotes |
| `CategoryIndex` | `landing/sections.tsx` | Server | Four directions (compass rose) linking to categories |
| `FeaturedBook` | `landing/sections.tsx` | Server | Featured book with latest chapters |
| `LatestEntries` | `landing/sections.tsx` | Server | Newest entries across categories |
| `AboutNote` | `landing/sections.tsx` | Server | Short about block with counts |

### Shared parts

`landing/parts.tsx`, reused across the landing, category, book, about, contact and 404 pages.

| Component | Purpose |
|---|---|
| `NouveauFrame` | Gold art nouveau frame with mirrored corners |
| `BrassDial` | Decorative dial readout |
| `Stamp` | Postage-stamp crop of a plate |
| `Tape` | Strip of tape over a frame |
| `VerticalText` | Rotated side label |
| `Ghost` | Large faint background word |
| `PixelRule` | Pixel-font divider |
| `SectionHead` | Section heading with kicker |
| `ButtonLink` | Filled, tonal or outline link button |
| `CompassRose` | Compass pointing at a category direction |

## Categories

Used by `app/[category]/page.tsx` (articles, literature, interpretations) and `app/books/page.tsx`.

| Component | File | Kind | Purpose |
|---|---|---|---|
| `CategoryHero` | `category/CategoryHero.tsx` | Server | Category title, blurb, figures and framed plate |
| `EntryBrowser` | `category/EntryBrowser.tsx` | Client | Reads `?genre=&page=` and renders `EntryGrid` |
| `EntryGrid` | `category/EntryBrowser.tsx` | Client, no hooks | Genre chips, 9-per-page grid, pager (also the Suspense fallback) |

## Books

Used by `app/books/<slug>/page.tsx` through `BookPage`.

| Component | File | Kind | Purpose |
|---|---|---|---|
| `BookPage`, `bookMetadata` | `book/BookPage.tsx` | Server | Book page template and its metadata |
| `ThemedCover`, `BOOK_THEMES` | `book/themes.tsx` | Server | Per-book hero art (porthole and gears, rose window) |
| `BookThemeSync` | `book/BookThemeSync.tsx` | Client | Sets `<html data-book-theme>` so chrome takes the book's colours |
| `CharacterCarousel` | `book/CharacterCarousel.tsx` | Client | Snap-scrolling portrait carousel |
| `ChapterList` | `book/ChapterList.tsx` | Client | Reads `?page=` and resume point, renders `ChapterListView` |
| `ChapterListView` | `book/ChapterList.tsx` | Client, no hooks | First / latest / resume buttons, 12-per-page list |
| `ExtraDialog` | `book/ExtraDialog.tsx` | Client | Card that opens an extra's MDX in a native `<dialog>` |
| `QuoteBoards` | `book/QuoteBoards.tsx` | Client | Three scrolling LED quote rows |

## Reader

Used by `app/[category]/[subcategory]/[slug]/page.tsx`.

| Component | File | Kind | Purpose |
|---|---|---|---|
| `Reader` | `reader/Reader.tsx` | Server | Article or chapter in a single column, with previous / next |
| `ReadingProgress` | `reader/ReadingProgress.tsx` | Client | Progress pill pinned to the top |
| `ChapterPicker` | `reader/ChapterPicker.tsx` | Client | Accessible custom listbox to jump between chapters |
| `SaveResume` | `reader/SaveResume.tsx` | Client | Stores the open chapter as the book's resume point |

## Content (MDX)

| Component | File | Kind | Purpose |
|---|---|---|---|
| `MDXContent` | `content/mdx-content.tsx` | Server | Runs Velite's compiled MDX |
| `mdxComponents` | `content/mdx-components.tsx` | Server | Element overrides: images get the Pages prefix, site links use `next/link` |

## About

Used by `app/about/page.tsx`. Data: `lib/data/about.ts`.

| Component | File | Kind | Purpose |
|---|---|---|---|
| `AboutPage` | `about/AboutPage.tsx` | Server | Prose, quotes, hall of fame, margin notes |
| `Ink`, `SealEnvelope`, `SecretWord`, `ConsoleNote` | `about/eggs.tsx` | Client | Invisible-ink words and easter eggs |

## Contact

Used by `app/contact/page.tsx`. Data: `lib/data/contact.ts`, social links from `lib/data/footer.ts`.

| Component | File | Kind | Purpose |
|---|---|---|---|
| `ContactPage` | `contact/ContactPage.tsx` | Server | Porthole portrait, switchboard, projects, cabinet, hall of fame |
| `ChannelLink`, `Telegraph`, `Gauge`, `Cartridges` | `contact/machines.tsx` | Client | Interactive switchboard, telegraph and boiler-gauge eggs |
| `Achievements`, `Logbook`, `KonamiWatch`, `EndSentinel` | `contact/machines.tsx` | Client | Hidden achievements, stored in `localStorage` |
| `MediaLink`, `Thumb` | `contact/media-link.tsx` | Server | Cabinet links and thumbnails |

## 404

Used by `app/global-not-found.tsx` (unmatched URLs) and `app/not-found.tsx` (`notFound()` in a route).

| Component | File | Kind | Purpose |
|---|---|---|---|
| `NotFoundView` | `NotFoundView.tsx` | Server | 404 design |
| `NotFoundActions`, `RequestedPath` | `NotFoundActions.tsx` | Client | Back / home buttons, the requested path |

## Third-party UI

| Package | Used for |
|---|---|
| `framer-motion` | Navbar animation |
| `lucide-react` | Navbar and UI icons |
| `simple-icons` | Brand marks for footer and contact social links |
| `next/image`, `next/link`, `next/font` | Images, client navigation, self-hosted fonts |

### Summarized by Claude Haiku
