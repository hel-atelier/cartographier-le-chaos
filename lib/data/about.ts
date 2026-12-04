// ---------- Hero ----------
export const ABOUT_HERO = {
  fr: 'À propos',
  en: 'About',
  lede: 'Everything I write down eventually needs somewhere to live. This is that somewhere: a home for the drafts, the notes, the chapters and the half-thoughts, filed so they can be found again.',
  facts: [
    { label: 'Running On', value: 'Delusions and Caffeine' },
    { label: 'Drafts', value: 'A bit too much' },
    { label: 'Charted from', value: 'Between the lines' },
  ],
} as const;

// ---------- Prose ----------
interface AboutSection {
  id: string;
  fr: string;
  en: string;
  body: readonly string[];
}

export const ABOUT_SECTIONS: readonly AboutSection[] = [
  {
    id: 'why',
    fr: 'Pourquoi ce lieu',
    en: 'Why this place',
    body: [
      'This site is for all the stuff I write down. Notebook pages, phone notes typed [[past midnight|usually, but might as well be on the tram heading home or a random noon while having lunch]], lines scribbled in the margins of other people’s books: each of them gets its own dedicated home here, eventually...',
      'Few of them are finished. Most, on its way. But all of it is charted, and that is the point- once something has an address, it stops getting lost.',
    ],
  },
  {
    id: 'chaos',
    fr: 'Le chaos',
    en: 'The chaos',
    body: [
      'The name is literal. There is a chaos that unfurls in me, an unrest that rarely sits still, and this site is my attempt to map it, one entry, one chapter, one [[coordinate|Every map here starts at 00°00′N, 00°00′E.]] at a time.',
      'That chaos is also the engine. A lot of what you will read here started as restlessness and ended up as a sentence. I am not trying to cure it. I would rather [[chart it|Cartographier : to map. Le chaos, you already know.]] and see where the roads lead to.',
    ],
  },
  {
    id: 'freedom',
    fr: 'Liberté',
    en: 'Freedom',
    body: [
      'It is also a celebration of creative freedom: a place to pursue hobbies for their own sake, with no metrics, no schedule and nobody to impress. Books get written slowly. Essays wander off-topic. Interpretations take the long way round.',
      'Think of it as a safe space, barely known, tucked into a quiet corner of the internet. If you found it, you are [[welcome here|Truly. Stay as long as you like, and read in any order.]].',
    ],
  },
];

// ---------- Quotes ----------
type QuoteMedium = 'brass' | 'typewriter' | 'blackletter' | 'torn' | 'led';

export interface AboutQuote {
  medium: QuoteMedium;
  text: string;
  translation?: string;
  author: string;
  source?: string;
}

export const ABOUT_QUOTES = {
  afterHero: {
    medium: 'brass',
    text: 'Do I contradict myself? Very well then I contradict myself. I am large, I contain multitudes.)',
    author: 'Walt Whitman',
    source: 'Song of Myself, 1855',
  },
  afterWhy: {
    medium: 'typewriter',
    text: 'We write to taste life twice, in the moment and in retrospect.',
    author: 'Anaïs Nin',
    source: 'The Diary of Anaïs Nin, vol. 5',
  },
  afterChaos: {
    medium: 'blackletter',
    text: 'Le cœur a ses raisons que la raison ne connaît point.',
    translation: 'The heart has its reasons, which reason does not know.',
    author: 'Blaise Pascal',
    source: 'Pensées, 1670',
  },
  inHall: {
    medium: 'torn',
    text: 'Tell all the truth but tell it slant. Success in Circuit lies',
    author: 'Emily Dickinson',
    source: 'poem 1263',
  },
  beforeEnd: {
    medium: 'led',
    text: 'I am not afraid of storms, for I am learning how to sail my ship.',
    author: 'Louisa May Alcott',
    source: 'Little Women, 1868',
  },
} as const satisfies Record<string, AboutQuote>;

// ---------- Hall of fame ----------
export const HALL = {
  fr: 'Panthéon',
  en: 'Hall of fame',
  intro:
    'The people, pieces and voices that keep pushing me back to the desk. Ever-growing and never in order of preference.',
} as const;

export interface Author {
  name: string;
  years?: string;
  note: string;
  portrait?: string;
}

export const AUTHORS: readonly Author[] = [
  { name: 'Fyodor Dostoevsky', years: '1821–1881', note: '' },
  { name: 'Franz Kafka', years: '1883–1924', note: '' },
  { name: 'Haruki Murakami', years: '1949–', note: '' },
  { name: 'V. E. Schwab', years: '1987–', note: '' },
  { name: 'Freyaii', years: '', note: '' },
  { name: 'Brandon Sanderson', years: '1975–', note: '' },
  { name: 'Scott Lynch', years: '1978–', note: '' },
  { name: 'George R. R. Martin', years: '1948–', note: '' },
  { name: 'Frederick Forsyth', years: '1938–2025', note: '' },
  { name: 'Leigh Bardugo', years: '1975–', note: '' },
  { name: 'Cixin Liu', years: '1963–', note: '' },
  { name: 'R. F. Kuang', years: '1996–', note: '' },
];

interface Piece {
  title: string;
  by: string;
  year?: string;
  medium: string;
  note: string;
  href?: string;
}

// Placeholders.
export const PIECES: readonly Piece[] = [
  { title: 'The Raven', by: 'Edgar Allan Poe', year: '1845', medium: 'Poem', note: 'There is something simply haungingly beautiful about this piece' },
  {
    title: 'Do Not Go Gentle Into That Good Night',
    by: 'Dylan Thomas',
    year: '1951',
    medium: 'Poem',
    note: 'Reminds me of Sephi, a friend I met on discord- who had this on her bio. My once role model in CS, a very kind person. This also inspired the first ever poem I wrote.',
  },
  {
    title: 'About You',
    by: 'The 1975',
    year: '2022',
    medium: 'Song',
    note: 'A song that went from a heartbreak anthem to one of the most hopeful songs.',
  },
  { title: 'Wildwood', by: 'Travis Knight | Laika Studios', year: '2026', medium: 'Film', note: 'Keeping a dying art alive deserves the recognition and love' },
  { title: 'Ascensionism', by: 'Sleep Token', year: '2024', medium: 'Music', note: 'A perfect conslusion to a chapter of their discography.' },
  {
    title: 'The Invisible Life of Addie LaRue',
    by: 'V.E. Schwab',
    year: '2020',
    medium: 'Novel',
    note: 'While not the best book I\'ve read in any measure, it is the one that\'s the most personal and beloved.',
  },
];

// This needs major work
type SpineTone = 'blue' | 'gold' | 'ink' | 'pale' | 'paper';

interface ShelfBook {
  title: string;
  author: string;
  tone: SpineTone;
  height?: number;
}

export const FAVOURITE_BOOKS: readonly ShelfBook[] = [
  { title: 'Wuthering Heights', author: 'Author', tone: 'blue' },
  { title: 'Gentleman Bastards', author: 'Author', tone: 'gold'},
  { title: 'ASOIAF Series', author: 'Author', tone: 'ink', height: 0.95 },
  { title: 'Poppy War Trilogy', author: 'Author', tone: 'paper', height: 0.85 },
  { title: 'Millenium Series', author: 'Author', tone: 'pale' },
  { title: '1984', author: 'Author', tone: 'blue', height: 0.88 },
  { title: 'The Blacktonngue Thief', author: 'Author', tone: 'gold', height: 0.97 },
  { title: 'Norwegian Woods', author: 'Author', tone: 'ink', height: 0.9 },
];

interface CurrentRead {
  title: string;
  author: string;
  progress: number;
  note?: string;
}

export const CURRENT_READS: readonly CurrentRead[] = [
  { title: 'Normal People', author: 'Author', progress: 0.6, note: 'Tender' },
  { title: 'A Little Life', author: 'Author', progress: 0.1, note: 'Rereading' },
  { title: 'Metro', author: 'Author', progress: 0.9, note: 'Nearly there.' },
];

interface Account {
  name: string;
  handle: string;
  platform: string;
  href: string;
  note: string;
}

export const ACCOUNTS: readonly Account[] = [
  { name: 'baniteami', handle: '@baniteami', platform: 'Instagram', href: 'https://www.instagram.com/baniteami', note: 'intimate pieces which resonate deeply on a personal level' },
  { name: 'Yuumei', handle: '@yuumeiart', platform: 'Instagram', href: 'https://www.instagram.com/yuumeiart', note: 'one of the first artist, whose art made me start respecting art so much more' },
  { name: 'REN', handle: '@RenMakesMusic', platform: 'Youtube', href: 'https://www.youtube.com/channel/UCqq3VcwPGseErHUa0-xLInQ', note: 'a musical and lyrical genius' },
];

// ---------- Notes in the margin ----------
export const MARGINALIA = {
  fr: 'Notes en marge',
  en: 'Notes in the margin',
  notes: [
    'I reread the same book every winter. Which one is a [[secret|Fine. It\'s on the second on my currently reading.]].',
    'Every chapter of Aquamarine has a playlist, or at least a song.',
    'I learned French for the titles. And for the [[swearing|Merde, mostly.]].',
    'This one\'s a [[secret|there\'s a bunch of easter eggs all over the base pages, can you find them all?',
    'The seal at the top has been pressed shut. It is not glued.',
    'Say the magic word. You know the one.',
  ],
} as const;

// ---------- Easter eggs ----------
export const EGGS = {
  seal: {
    clicks: 7,
    letter: {
      title: 'Ouvert.',
      body: 'You kept pressing. That is the right instinct for this place. You keep pressing onward, no matter how futile it seems. There is beauty in effort.',
      signoff: '— the cartographer',
    },
  },
  secretWord: 'chaos',
  secretNote: {
    title: 'Le chaos te salue.',
    body: 'The map shifts for a moment. Nothing is broken; it is only listening.',
  },
  console: [
    'Oh, you opened the console. A fellow cartographer, or a curious tinkerer?',
    'I wonder which one are you?',
    'Three things are hidden on the About page: invisible ink, a stubborn seal, and a word worth typing.',
  ],
  sourceNote: 'The seal breaks on the seventh press. The word is the second half of the name.',
} as const;
