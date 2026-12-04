// "Resume" for books: the last chapter a visitor opened
const key = (book: string) => `clc:resume:${book}`;

export function saveResume(book: string, chapterUrl: string) {
  try {
    localStorage.setItem(key(book), chapterUrl);
  } catch {
    // storage blocked
  }
}

export function readResume(book: string): string | null {
  try {
    return localStorage.getItem(key(book));
  } catch {
    return null;
  }
}
