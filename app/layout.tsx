import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { MaterialRadialNav } from '@/components/layout/MaterialRadialNavbar';
import '@/app/globals.css';
import { Footer } from '@/components/layout/MinimaFooter';
import { fontVariables } from '@/lib/fonts';
import { PageBackground } from '@/components/layout/ContourField';
import { IS_STATIC_EXPORT, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '@/lib/data/meta';
import { CSP_META, REFERRER_POLICY } from '@/lib/security';
import { FEED_PATH } from '@/lib/rss';
import { openGraphFor, TWITTER } from '@/lib/seo';

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: { default: SITE_TITLE, template: `%s · ${SITE_TITLE}` },
  description: SITE_DESCRIPTION,
  referrer: REFERRER_POLICY,
  alternates: { types: { 'application/rss+xml': [{ url: `${SITE_URL}${FEED_PATH}`, title: SITE_TITLE }] } },
  openGraph: openGraphFor({ title: SITE_TITLE, description: SITE_DESCRIPTION }),
  twitter: TWITTER,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      {IS_STATIC_EXPORT && process.env.NODE_ENV === 'production' ? (
        <head>
          <meta httpEquiv="Content-Security-Policy" content={CSP_META} />
        </head>
      ) : null}
      <body id="top" className="flex flex-col">
        <MaterialRadialNav />
        <main className="flex-1">{children}</main>
        <Footer />
        <PageBackground />
      </body>
    </html>
  );
}
