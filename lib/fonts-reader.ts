import { Literata } from 'next/font/google';

const literata = Literata({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-literata',
});

export const READER_FONT = literata.variable;
