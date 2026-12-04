import type { Metadata } from 'next';
import { PageBackground } from '@/components/layout/ContourField';
import { NotFoundView } from '@/components/NotFoundView';
import { fontVariables } from '@/lib/fonts';
import { IS_STATIC_EXPORT, SITE_TITLE } from '@/lib/data/meta';
import { CSP_META, REFERRER_POLICY } from '@/lib/security';
import './globals.css';

export const metadata: Metadata = {
  title: `Lost in the archives · ${SITE_TITLE}`,
  referrer: REFERRER_POLICY,
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      {IS_STATIC_EXPORT && process.env.NODE_ENV === 'production' ? (
        <head>
          <meta httpEquiv="Content-Security-Policy" content={CSP_META} />
        </head>
      ) : null}
      <body>
        <main>
          <NotFoundView />
        </main>
        <PageBackground />
      </body>
    </html>
  );
}
