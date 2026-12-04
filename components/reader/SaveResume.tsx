'use client';

import { useEffect } from 'react';
import { saveResume } from '@/lib/resume';

// Records the open chapter as the book's "resume" point (lib/resume.ts). Runs again whenever the
// page is shown, including a return to a page Cache Components kept hidden.
export function SaveResume({ book, url }: { book: string; url: string }) {
  useEffect(() => {
    saveResume(book, url);
  }, [book, url]);

  return null;
}
