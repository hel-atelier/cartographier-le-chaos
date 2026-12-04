import { Geist, Geist_Mono, Grenze_Gotisch, Silkscreen } from 'next/font/google';

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });
const grenzeGotisch = Grenze_Gotisch({ subsets: ['latin'], variable: '--font-grenze-gotisch' });
const silkscreen = Silkscreen({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-silkscreen' });

export const fontVariables = [geistSans, geistMono, grenzeGotisch, silkscreen]
  .map((f) => f.variable)
  .join(' ');
