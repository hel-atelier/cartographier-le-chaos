'use client';

import { useLayoutEffect } from 'react';
import type { BookTheme } from '@/components/book/themes';

/*
 * Puts the book's theme on <html data-book-theme>, so the site chrome outside the page (ground,
 * navbar, footer) takes the book's colours (components/book/themes.css).
 *
 * The attribute lives exactly as long as the page is shown: the cleanup removes it on navigation,
 * including when React <Activity> keeps the page in the DOM but hidden (Cache Components does
 * this). A `:root:has(.bp--…)` selector would keep matching the hidden page and tint every other
 * page, which is why this is a component and not a CSS selector.
 *
 * A layout effect runs before paint on client navigation. On a full page load the chrome shows
 * the default colours until hydration; the page's own content is themed from the first paint
 * through `.bp--<theme>`. (An inline <script> would avoid that, but React never runs scripts
 * rendered inside components and warns about them.)
 */
export function BookThemeSync({ theme }: { theme: BookTheme }) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.bookTheme = theme;
    return () => {
      if (root.dataset.bookTheme === theme) delete root.dataset.bookTheme;
    };
  }, [theme]);

  return null;
}
