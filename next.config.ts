import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';
import { BASE_PATH } from './lib/data/meta';
import { CSP_HEADER, REFERRER_POLICY } from './lib/security';

// `pnpm build:pages` sets NEXT_PUBLIC_DEPLOY=pages: emit a static export served under /<repo>/.
const isPages = process.env.NEXT_PUBLIC_DEPLOY === 'pages';

const nextConfig: NextConfig = {
  ...(isPages && {
    output: 'export',
    basePath: BASE_PATH,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  // Server builds only: a static export can't send headers (app/layout.tsx uses a meta tag there).
  ...(!isPages && {
    async headers() {
      const headers = [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: REFERRER_POLICY },
        { key: 'X-Frame-Options', value: 'DENY' },
      ];
      // Dev tooling needs eval and websockets, so the CSP is production-only.
      if (process.env.NODE_ENV === 'production') {
        headers.push({ key: 'Content-Security-Policy', value: CSP_HEADER });
      }
      return [{ source: '/:path*', headers }];
    },
  }),
  experimental: {
    agentFeedback: true,
    globalNotFound: true,
  },
  // Cache Components (PPR) and partial prefetching are not supported by static export.
  cacheComponents: !isPages,
  partialPrefetching: !isPages,
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

// `pnpm dev` runs a strict content build first; during `next dev` Velite then keeps watching
// content/, so MDX edits rebuild .velite/ (and the RSS feed and image sizes) without a restart.
// The env flag guards against a second config load starting another watcher.
export default function config(phase: string): NextConfig {
  if (phase === PHASE_DEVELOPMENT_SERVER && !process.env.VELITE_WATCHING) {
    process.env.VELITE_WATCHING = '1';
    void import('velite').then(({ build }) => build({ watch: true, clean: false }));
  }
  return nextConfig;
}
