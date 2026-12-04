# Deployment

[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-current_target-222222?style=flat-square&logo=githubpages&logoColor=white)](#github-pages)
[![Vercel](https://img.shields.io/badge/Vercel-supported-000000?style=flat-square&logo=vercel&logoColor=white)](#vercel)
[![Netlify](https://img.shields.io/badge/Netlify-supported-00C7B7?style=flat-square&logo=netlify&logoColor=white)](#netlify)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A520.9-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white)](#self-hosting-nodejs-server)
[![Docker](https://img.shields.io/badge/Docker-supported-2496ED?style=flat-square&logo=docker&logoColor=white)](#docker)

[Back to README](../README.md) · [Technical guide](TECHNICAL.md)

## Contents

1. [Build modes](#build-modes)
2. [Configuration that depends on the host](#configuration-that-depends-on-the-host)
3. [GitHub Pages](#github-pages)
4. [Vercel](#vercel)
5. [Netlify](#netlify)
6. [Self-hosting: Node.js server](#self-hosting-nodejs-server)
7. [Docker](#docker)
8. [Any static host](#any-static-host)
9. [Checklist](#checklist)

## Build modes

The site builds in one of two modes. Pick the mode by host.

| | Server build | Static export |
|---|---|---|
| Command | `pnpm build`, then `pnpm start` | `pnpm build:pages` |
| Output | `.next/`, served by `next start` | Plain HTML, CSS and JS in `out/` |
| Needs | A Node.js 20.9+ process | Any file server |
| Cache Components, partial prerendering | On | Off (export does not support them) |
| Image optimization (`next/image`) | On, through sharp | Off; images are served as committed (use `pnpm images`) |
| Missing page (`notFound()`) status | HTTP 200 with the 404 design (streaming has started) | Real 404 from the host |
| Hosts | Vercel, Netlify (Next.js runtime), Node servers, Docker | GitHub Pages, Netlify (static), Cloudflare Pages, S3, nginx |

Both modes run `velite build --strict` first, which also writes `public/rss.xml` and `.velite/image-sizes.json`.

## Configuration that depends on the host

| Setting | Where | Current value | Change when |
|---|---|---|---|
| `NEXT_PUBLIC_DEPLOY=pages` | Set by the `build:pages` script | Turns on static export and the base path | Never set it for a server build |
| Base path | `BASE_PATH` in `lib/data/meta.ts` | `/cartographier-le-chaos` in Pages mode, empty otherwise | The site is served from a domain root (custom domain, Vercel, Netlify) |
| Repository name | `REPO_NAME` in `lib/data/meta.ts` | `cartographier-le-chaos` | You rename or fork the repository |
| Site URL | `NEXT_PUBLIC_SITE_URL`, fallback in `lib/data/meta.ts` | `https://not-hexil.github.io/cartographier-le-chaos` | Any host other than that address. No trailing slash. Used for RSS links |
| Export settings | `next.config.ts` | `output: 'export'`, `trailingSlash`, `images.unoptimized` in Pages mode | Only if you change how static export works |

### Static export at a domain root

`BASE_PATH` is tied to Pages mode today. A static export served from a domain root (custom domain, Netlify static, Cloudflare Pages) needs the export **without** the base path. Make the base path its own variable in `lib/data/meta.ts`:

```ts
const REPO_NAME = 'cartographier-le-chaos';
const IS_EXPORT = process.env.NEXT_PUBLIC_DEPLOY === 'pages';

// NEXT_PUBLIC_BASE_PATH overrides the default: set it to an empty string for a domain root.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? (IS_EXPORT ? `/${REPO_NAME}` : '');
```

In `next.config.ts`, add `basePath` only when it is not empty:

```ts
...(isPages && {
  output: 'export',
  ...(BASE_PATH && { basePath: BASE_PATH }),
  trailingSlash: true,
  images: { unoptimized: true },
}),
```

Then build with:

```bash
NEXT_PUBLIC_BASE_PATH= NEXT_PUBLIC_SITE_URL=https://example.com pnpm build:pages
```

Every image path in the code goes through `publicAsset()` or `image()` in `lib/media.ts`, and Velite's asset base uses `BASE_PATH`, so no other file needs to change.

## GitHub Pages

The current target. The site is a project site, served at `https://<user>.github.io/cartographier-le-chaos/`.

### One-time setup

1. In the repository, open **Settings > Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.

That's all: the workflow is already in the repository.

### Workflow
Copy the workflows/ci.yml to.github/workflows/ci.yml.
`.github/workflows/ci.yml` runs on every push to `main`. Pushes to other branches and pull requests don't trigger it.

| Step | Command |
|---|---|
| Install | `pnpm install --frozen-lockfile` (Node 24, pnpm from `packageManager`) |
| Lint, format | `pnpm lint`, `pnpm format:check` |
| Typecheck | `pnpm typecheck` |
| Server build | `pnpm build` |
| Static export | `pnpm build:pages` |
| Smoke test | `pnpm test` (`scripts/check-export.mjs`) |
| Deploy | Upload `out/` and publish it with `actions/deploy-pages` |

A failing step blocks the deploy. Run it by hand from the **Actions** tab with **Run workflow**: on `main` it checks and deploys, on any other branch it only checks.

Work on a `dev` branch and merge into `main` when you want the site checked and published.

### Notes

- **Fonts** are downloaded from Google Fonts at build time by `next/font`, so the build needs network access (Actions has it).
- **404 page:** the export writes `out/404.html`; GitHub Pages serves it for unknown paths.
- **Deploying from a branch instead of Actions:** push the contents of `out/` to a `gh-pages` branch and add an empty `.nojekyll` file at its root. Without it, Jekyll drops the `_next/` folder and the site loads without scripts or styles.
- **Renamed or forked repository:** update `REPO_NAME` in `lib/data/meta.ts`, or every asset path breaks.
- **Custom domain:** the site moves to the domain root. Apply [Static export at a domain root](#static-export-at-a-domain-root), build with `NEXT_PUBLIC_BASE_PATH=` and your `NEXT_PUBLIC_SITE_URL`, and add the domain under **Settings > Pages**.
- **Headers:** GitHub Pages cannot set HTTP headers. The CSP and referrer policy ship as `<meta>` tags instead; clickjacking protection (`frame-ancestors`) is not available there. Everything is cached for about 10 minutes.

## Vercel

Server build. Every Next.js feature works, including image optimization and Cache Components. Vercel's adapter is verified by the Next.js team.

1. Import the repository at vercel.com. The framework is detected as Next.js and the package manager as pnpm.
2. Leave **Build Command** as the default (`pnpm build`). It already runs Velite first.
3. Under **Environment Variables**, set `NEXT_PUBLIC_SITE_URL` to the production URL, for example `https://cartographier-le-chaos.vercel.app`.
4. Deploy.

Do **not** set `NEXT_PUBLIC_DEPLOY`. The base path is empty in a server build, so no code changes are needed.

Security headers (CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) are already sent by `next.config.ts` on server builds.

## Netlify

Two options.

### Option A: Next.js runtime (server features)

Netlify detects Next.js and uses its own Next.js integration. It is not yet a verified adapter, so check Netlify's documentation for its current support of Cache Components and partial prerendering before relying on it.

```toml
# netlify.toml
[build]
  command = "pnpm build"

[build.environment]
  NODE_VERSION = "24"
  NEXT_PUBLIC_SITE_URL = "https://your-site.netlify.app"
```

### Option B: static export (simplest, no runtime)

Apply [Static export at a domain root](#static-export-at-a-domain-root) first.

```toml
# netlify.toml
[build]
  command = "pnpm build:pages"
  publish = "out"

[build.environment]
  NODE_VERSION = "24"
  NEXT_PUBLIC_BASE_PATH = ""
  NEXT_PUBLIC_SITE_URL = "https://your-site.netlify.app"
```

Netlify serves `out/404.html` for unknown paths. Headers can be added with a `[[headers]]` block in `netlify.toml`.

## Self-hosting: Node.js server

Server build on any machine with Node.js 20.9 or later.

```bash
pnpm install --frozen-lockfile
NEXT_PUBLIC_SITE_URL=https://example.com pnpm build
pnpm start -p 3000
```

- Run it under a process manager (systemd, pm2) so it restarts on failure.
- Put a reverse proxy (nginx, Caddy) in front for TLS. Do not buffer responses: streaming must reach the browser. In nginx, set `proxy_buffering off;` for the site.
- Image optimization uses sharp, already a dependency. On glibc Linux, see sharp's notes on the memory allocator if memory grows.
- Rebuild and restart after every content change; content is compiled at build time.

### Security headers

Server builds send these from `headers()` in `next.config.ts`, with the policy defined in `lib/security.ts`:

| Header | Value |
|---|---|
| `Content-Security-Policy` | Same-origin only, plus `frame-ancestors 'none'` (production only; dev needs eval) |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |

A static export cannot send headers, so the export carries the CSP in a `<meta http-equiv>` tag and the referrer policy in `<meta name="referrer">`. `frame-ancestors`, `X-Frame-Options` and `nosniff` are not possible on GitHub Pages; static hosts that allow headers (Netlify `[[headers]]`, nginx `add_header`) can add them.

## Docker

Use standalone output for a small image. In `next.config.ts`, add `output: 'standalone'` for the server build only:

```ts
...(!isPages && { output: 'standalone' }),
```

```dockerfile
FROM node:24-slim AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL
RUN pnpm build

FROM node:24-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.com -t cartographier .
docker run -p 3000:3000 cartographier
```

`public/` must be copied after the build, because the build writes `public/rss.xml` into it. Add a `.dockerignore` with `node_modules`, `.next`, `.velite` and `out` so the build context stays small.

## Any static host

Cloudflare Pages, S3 with CloudFront, nginx or Apache: apply [Static export at a domain root](#static-export-at-a-domain-root) (or keep the base path if the site lives under `/cartographier-le-chaos/`), run `pnpm build:pages`, and upload `out/`.

- Serve `404.html` for unknown paths.
- Directory URLs end with `/` (`trailingSlash: true`), so the server must serve `index.html` for a directory.
- Files under `_next/static/` have hashed names; cache them for a year. Cache HTML briefly.

Minimal nginx block:

```nginx
server {
  listen 80;
  server_name example.com;
  root /var/www/cartographier/out;

  location / {
    try_files $uri $uri/ $uri/index.html =404;
  }
  location /_next/static/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
  }
  error_page 404 /404.html;
}
```

## Checklist

Before any deploy:

- [ ] `pnpm lint` and the build pass locally.
- [ ] `NEXT_PUBLIC_SITE_URL` matches the public address (RSS links use it).
- [ ] Base path matches where the site is served: `/cartographier-le-chaos` for the GitHub project site, empty for a domain root.
- [ ] `REPO_NAME` matches the repository name if deploying to GitHub Pages.
- [ ] Images in `public/media/` are committed (they are not ignored by `.gitignore`).
- [ ] After a build, open `/rss.xml` and a book page to confirm paths and images resolve.

### Summarized by Claude Sonnet
