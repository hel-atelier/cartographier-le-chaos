'use client';

import { useSyncExternalStore } from 'react';
import { BASE_PATH } from '@/lib/data/meta';

const noSubscribe = () => () => {};

export function RequestedPath() {
  const pathname = useSyncExternalStore(
    noSubscribe,
    // Drop the GitHub Pages prefix so the path reads as the site's own URL.
    () => {
      const path = window.location.pathname;
      return BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))
        ? path.slice(BASE_PATH.length) || '/'
        : path;
    },
    () => null,
  );
  return (
    <p className="nf-lookup glass">
      <span className="text-primary">&gt;</span> find{' '}
      <span className="min-w-0 truncate">{pathname ?? '…'}</span>
      <span className="ml-auto shrink-0 text-gold">0 results</span>
    </p>
  );
}

export function NotFoundActions() {
  const goBack = () => {
    const sameOrigin =
      document.referrer !== '' && new URL(document.referrer).origin === window.location.origin;
    window.location.assign(sameOrigin ? document.referrer : `${BASE_PATH}/`);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <a href={`${BASE_PATH}/`} className="lp-btn lp-btn--filled">
        Go to the home page
      </a>
      <button type="button" onClick={goBack} className="lp-btn lp-btn--tonal">
        Go back
      </button>
    </div>
  );
}
