<div align="center">

# Cartographier le chaos

Books, essays, literature and interpretations, filed by hand.

[![Next.js](https://img.shields.io/badge/Next.js-16.4-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19.3-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![MDX](https://img.shields.io/badge/MDX-Velite_0.4-1B1F24?style=flat-square&logo=mdx&logoColor=white)](https://velite.js.org)
[![pnpm](https://img.shields.io/badge/pnpm-12-F69220?style=flat-square&logo=pnpm&logoColor=white)](https://pnpm.io)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)
[![License: MIT](https://img.shields.io/badge/License-MIT-7E5A0E?style=flat-square)](LICENSE)
![Site preview](docs/assets/preview.webp)

</div>

## About

A personal blog and writing archive, built as a static Next.js site and published on GitHub Pages. Development moved to an AI-assisted workflow on 2026-12-01.

## Quick start

Requires Node.js 20 or later and pnpm.

```bash
git clone https://github.com/not-hexil/cartographier-le-chaos.git
cd cartographier-le-chaos
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Scripts

| Command | Purpose |
|---|---|
| `pnpm dev` | Build content, start the dev server |
| `pnpm build` | Build content, production build |
| `pnpm start` | Serve the production build (refuses a Pages build) |
| `pnpm build:pages` | Static export for GitHub Pages, written to `out/` |
| `pnpm content` | Rebuild MDX content, RSS feed, sitemap and image sizes only |
| `pnpm images` | Resize and convert images in `public/media/` to WebP |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | Build content, then `tsc --noEmit` |
| `pnpm test` | Smoke-test the static export (after `pnpm build:pages`) |
| `pnpm format` / `pnpm format:check` | Prettier |

## Status

| Area | State |
|---|---|
| Navbar, footer, 404 | Done |
| Landing page, theme (Gilt Folio, follows system light/dark) | Done |
| Category pages: articles, literature, interpretations | Done |
| Books landing, book pages (Aquamarine, Je suis le chaos) | Done |
| Subcategory pages (books only) | Done |
| Reader, reading progress, chapter resume | Done |
| About, contact | Done |
| RSS feed (`/rss.xml`), sitemap, Open Graph tags | Done |
| CI and GitHub Pages deploy (`.github/workflows/ci.yml`) | Done |
| Real copy and art in place of placeholders | Done |

## Documentation

| Document | Contents |
|---|---|
| [Technical guide](docs/TECHNICAL.md) | Stack, project layout, build pipeline, how to customise every part of the site |
| [Deployment](docs/DEPLOYMENT.md) | GitHub Pages setup, and the changes needed for Vercel, Netlify, Node, Docker or any static host |
| [Components](docs/COMPONENTS.md) | Every component, where it lives and what uses it |
| [Image credits](docs/CREDITS.md) | Source and licence of every image on the site |

## Acknowledgements

Footer inspired by [adxy/minima](https://github.com/adxy/minima).

## License

[MIT](LICENSE). Third-party images keep their own licences; see [Image credits](docs/CREDITS.md).
