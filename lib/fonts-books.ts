import { Cinzel, Cinzel_Decorative, UnifrakturMaguntia } from 'next/font/google';

const cinzelDecorative = Cinzel_Decorative({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-cinzel-decorative',
});
const cinzel = Cinzel({ subsets: ['latin'], variable: '--font-cinzel' });

const unifraktur = UnifrakturMaguntia({ subsets: ['latin'], weight: '400', variable: '--font-unifraktur' });

export const BOOK_FONTS = {
  aquamarine: `${cinzelDecorative.variable} ${cinzel.variable}`,
  chaos: unifraktur.variable,
} as const;
