import type { Category, Subcategory } from '@/lib/data/meta';
import { creditsFor, PLATES, type Plate, type PlateName } from '@/lib/media';

export const SITE_SINCE = 2026;

export type Direction = 'n' | 'e' | 's' | 'w';

// Cardinal order and names
export const DIRECTIONS: Record<Direction, { fr: string; en: string; angle: number }> = {
  n: { fr: 'Nord', en: 'North', angle: 0 },
  e: { fr: 'Est', en: 'East', angle: 90 },
  s: { fr: 'Sud', en: 'South', angle: 180 },
  w: { fr: 'Ouest', en: 'West', angle: 270 },
};

export interface Drawer {
  category: Category;
  // Books: north, the long journey. Articles: east, the newest. Literature: west, looking back. Interpretations: south, beneath the surface.
  direction: Direction;
  fr: string;
  en: string;
  blurb: string;
  plate: Plate;
}

export const DRAWERS: readonly Drawer[] = [
  {
    category: 'books',
    direction: 'n',
    fr: 'Livres',
    en: 'Books',
    blurb: 'Books that never quite took a complete form, with landmarks appearing and disappearing from the atlas all too often. The path ahead only seems to grow.',
    plate: PLATES.manuscript,
  },
  {
    category: 'articles',
    direction: 'e',
    fr: 'Articles',
    en: 'Articles',
    blurb: 'Short, precise coordinates that struggle to keep up with the rapid pace of civilizations: An attempt to map the ever-changing solid, surroundings.',
    plate: PLATES.worldPlat,
  },
  {
    category: 'literature',
    direction: 'w',
    fr: 'Littérature',
    en: 'Literature',
    blurb: 'Shorter, impulsive surveys that led to the finding of these volatile coordinates. Too disconnected to be considered books, too fictious to be labeled articles.',
    plate: PLATES.haeckelMedusae,
  },
  {
    category: 'interpretations',
    direction: 's',
    fr: 'Interprétations',
    en: 'Interpretations',
    blurb: "The meaning of art dances in the grey between the black and whites, and these coordinates are attempts to mark the nearest meaning of art in my own mind.",
    plate: PLATES.steamEngine,
  },
];

export const MANIFESTO = {
  intro:
    'The art we admire, each holds their own chaos that shapes their very essence. This atlas exists to map both, the beauty of art and the chaos that comes with it.',
  about: {
    fr: "De quoi il s'agit",
    en: "What it's about",
    body: "Cartographier le chaos is a working archive of what I read and write. Books, essays, interpretations, literature- anything that stays on my mind beyond that passing thought, finds its place in the map.",
  },
  audience: {
    fr: 'Pour qui',
    en: "Who it's for",
    body: 'This is for those who wander, wonder and create. Those who can appreciate the result as well as the path that led to it. For those who find beauty in the everyday things, and for those who wish to view not the tamed chaos, but all the mess that comes with it.',
  },
  // Manifesto Quotes
  quotes: [
    {
      text: 'The map is not the territory.',
      author: 'Alfred Korzybski',
      source: 'Science and Sanity, 1933',
    },
    {
      text: 'Il faut encore porter en soi un chaos pour pouvoir enfanter une étoile qui danse.',
      translation: 'One must still have chaos in oneself to be able to give birth to a dancing star.',
      author: 'Friedrich Nietzsche',
      source: 'Ainsi parlait Zarathoustra, 1883',
    },
    {
      text: "Je n'enseigne point, je raconte.",
      translation: 'I do not teach; I tell.',
      author: 'Michel de Montaigne',
      source: 'Essais, III, 2',
    },
  ],
} as const;

export const FEATURED_BOOK = {
  subcategorySlug: 'aquamarine',
  title: 'Aquamarine',
  blurb: 'A bunch of unlikely companions struggle to survive in an unforgiving, dying world gets dragged into a race against time to save their planet. What could ever go wrong?',
} as const;

export interface Book {
  slug: Subcategory<'books'>;
  fr: string;
  blurb: string;
  cover: Plate;
  coverPosition?: string;
}

export const BOOKS: readonly Book[] = [
  {
    slug: 'aquamarine',
    fr: 'Livre I',
    blurb: 'A bunch of unlikely companions struggle to survive in an unforgiving, dying world gets dragged into a race against time to save their planet. What could ever go wrong?',
    cover: PLATES.haeckelDiscomedusae,
  },
  {
    slug: 'je-suis-le-chaos',
    fr: 'Livre II',
    blurb: 'A broken man, on death\'s door, tries to reconcile with life when he\'s given another chance to put things right.',
    cover: PLATES.flammarion,
    coverPosition: '18% 50%',
  },
];

const LANDING_PLATES: readonly PlateName[] = [
  'starChart',
  'muchaZodiac',
  'muchaJob',
  'manuscript',
  'worldPlat',
  'haeckelMedusae',
  'steamEngine',
  'haeckelDiscomedusae',
  'sextant',
];

export const PLATE_CREDITS = creditsFor(LANDING_PLATES);
