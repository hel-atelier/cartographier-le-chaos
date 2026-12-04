const REPO_NAME = 'cartographier-le-chaos';

export const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_DEPLOY === 'pages';

export const BASE_PATH = IS_STATIC_EXPORT ? `/${REPO_NAME}` : '';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? `https://not-hexil.github.io/${REPO_NAME}`;

export const SITE_TITLE = 'Cartographier le chaos';
export const SITE_DESCRIPTION = 'Books, essays, literature and interpretations, filed by hand.';

export const CATEGORIES = ['books', 'articles', 'literature', 'interpretations'] as const;

export type Category = (typeof CATEGORIES)[number];

export const isCategory = (value: string): value is Category =>
  (CATEGORIES as readonly string[]).includes(value);

export const GENRE_CATEGORIES = [
  'articles',
  'literature',
  'interpretations',
] as const satisfies readonly Category[];

export type GenreCategory = (typeof GENRE_CATEGORIES)[number];

export const isGenreCategory = (value: string): value is GenreCategory =>
  (GENRE_CATEGORIES as readonly string[]).includes(value);

export const SUBCATEGORIES = {
  books: {
    aquamarine: 'Aquamarine',
    'je-suis-le-chaos': 'Je suis le chaos',
  },
  articles: {
    tech: 'Tech',
    reviews: 'Reviews',
    news: 'News',
    research: 'Research',
    projects: 'Projects',
  },
  interpretations: {
    music: 'Music',
    videos: 'Videos',
    quotes: 'Quotes',
  },
  literature: {
    poems: 'Poems',
    fiction: 'Fiction',
    'non-fiction': 'Non-fiction',
    philosophy: 'Philosophy',
    rants: 'Rants',
  },
} as const satisfies Record<Category, Record<string, string>>;

export type Subcategory<C extends Category = Category> = Extract<keyof (typeof SUBCATEGORIES)[C], string>;

export interface SubcategoryOption {
  slug: string;
  label: string;
}

export const subcategoriesOf = (category: Category): SubcategoryOption[] =>
  Object.entries(SUBCATEGORIES[category]).map(([slug, label]) => ({ slug, label }));

export const isSubcategory = <C extends Category>(category: C, value: string): value is Subcategory<C> =>
  Object.hasOwn(SUBCATEGORIES[category], value);

export const subcategoryLabel = (category: Category, slug: string): string =>
  (SUBCATEGORIES[category] as Record<string, string>)[slug] ?? slug;

export const EXTRA_KINDS = {
  moodboard: 'Moodboard',
  characters: 'Character archive',
  maps: 'Map archive',
  inspo: 'Inspiration',
} as const;

export type ExtraKind = keyof typeof EXTRA_KINDS;
