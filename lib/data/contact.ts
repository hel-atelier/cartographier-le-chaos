// ---------- Hero ----------
export const CONTACT_HERO = {
  fr: 'Écrire',
  en: 'Contact',
  lede: 'Who is behind the map, what else he builds, and every way to reach him. The short version: send a message on Instagram.',
  portrait: { src: '/media/contact/portrait.svg', alt: 'Monogram portrait: CLC over FMG' },
  readout: [
    { label: 'Status', value: 'Online-ish' },
    { label: 'Replies', value: 'Within a week' },
  ],
} as const;

// ---------- Prose ----------
export const WHO = {
  fr: 'Qui je suis',
  en: 'Who I am',
  body: [
    'I am the one filing everything on this site: the chapters of Aquamarine, the essays, the notes in the margins. A reader first, a writer second, and a tinkerer whenever the first two run out of steam.',
    'I\'m originally from Bangladesh, an introvert for most of my life. That\'s where my hobby of reading started, until it devoured me. But Writing was never really on my mind.',
    'But then I came across Espoir, a novella on wattpad- and something about the way it was written changed something in me. Since then, I\'ve been writing now and then, in between the quiet moments where I can finally pull away from the restlessness of life.',
  ],
} as const;

export const OFF_PAGE = {
  fr: 'Hors des pages',
  en: 'When I am not reading or writing',
  body: [
    'I am usually building something: an emulator, a gravity simulation, a second brain. Or I am out on the bike, watching a Formula 1 race at an unreasonable hour, or losing a game of basketball with friends.',
    'The rest of the time goes to games I cannot stop thinking about, bands played far too loud, and series that rearrange my head for weeks.',
  ],
} as const;

// ---------- Switchboard: which channel for what ----------
interface Channel {
  label: string;
  use: string;
}

export const SWITCHBOARD = {
  fr: 'Le standard',
  en: 'Where to reach me',
  intro:
    'Every line on the board connects. Pick the one that fits; if in doubt, Instagram is the line I answer fastest.',
  primary: {
    label: 'Instagram',
    title: 'The quickest way',
    use: 'Say hello, ask anything, send a thought about something you read here. Direct messages are open.',
  },
  channels: [
    { label: 'Instagram', use: 'Say hello, ask anything, send a thought about something you read here. Direct messages are open.' },
    { label: 'Email', use: 'Anything longer or formal: collaborations, permissions, rights.' },
    { label: 'GitHub', use: 'The projects below: code, issues, pull requests.' },
    { label: 'Discord', use: 'Talking games, anime and music in real time.' },
    { label: 'Substack', use: 'Longer letters and updates, delivered by email.' },
    { label: 'X', use: 'Short thoughts and what is new on the site.' },
    { label: 'Bluesky', use: 'The same short thoughts, elsewhere.' },
    { label: 'Mastodon', use: 'The same again, on the fediverse.' },
    { label: 'Goodreads', use: 'What I am reading and what I thought of it.' },
    { label: 'Letterboxd', use: 'Every film I watch, rated and sometimes reviewed.' },
    { label: 'MyAnimeList', use: 'Anime and manga: watching, read, waiting.' },
    { label: 'RSS', use: 'New entries on this site, straight to your reader.' },
  ] satisfies Channel[],
} as const;

// ---------- Workshop ----------
const NOTHEXIL = 'https://github.com/not-hexil';
const HELATELIER = 'https://github.com/hel-atelier';
interface Project {
  name: string;
  kind: string;
  status: string;
  description: string;
  tags: readonly string[];
  href?: string;
}

export const WORKSHOP = {
  fr: "L'atelier",
  en: 'Other projects',
  projects: [
    {
      name: 'Diptych',
      kind: 'Android App | Emulation Frontend',
      status: 'In progress',
      description:
        'An emulation app for Android. I\'m not sure what makes it so different, but it is tailored the way I want my emulator to look. An opinionated app, and a great way to put to practice all the previous rushed Kotlin knowledge and combine it with my newfound curiosity of RUst',
      tags: ['Android', 'Emulation', 'Kotlin'],
      href: `${HELATELIER}/diptych`,
    },
    {
      name: 'Gravity in Space',
      kind: 'NASA Space Apps Challenge',
      status: 'Hackathon',
      description:
        'Built for the NASA Space Apps Challenge. Built in one night with extensive AI Usage while our artist fell sick, this was both a race against time and a completely new experience with the capabilities of AI on a full fledged project.',
      tags: ['NASA Space Apps', 'Simulation', 'NextJS'],
      href: `${NOTHEXIL}/gravity-in-a-bottle`,
    },
    {
      name: 'Escapement',
      kind: 'Wayland Shell Customization',
      status: 'In progress',
      description: 'What initially started as a joke in the Caelestia server, eventually took form as an independent project. Still in its early stage, It\'s more of a learning exercise than anything, to try to ship a working product that communicates with the OS directly, while learning Rust and basic communication protocols',
      tags: ['Shell Environment', 'Rust', 'Learning'],
      href: `${HELATELIER}/escapement`,
    },
    {
      name: 'Cartographier le chaos',
      kind: 'This site',
      status: 'Ongoing',
      description:
        'The archive you are reading: books, essays, literature and interpretations, filed by hand.',
      tags: ['Blog', 'NextJS', 'MDX'],
      href: `${HELATELIER}/cartographier-le-chaos`,
    },
  ] satisfies Project[],
} as const;

// ---------- Cabinet of curiosities ----------
export interface CabinetItem {
  title: string;
  meta?: string; // type, year, creator…
  status?: string; // e.g. Waiting, To finish
  note?: string;
  image?: string; // optional path in public/
  href?: string; // internal path ('/…') or full URL; full URLs open in a new tab
}

export const CABINET = {
  fr: 'Le cabinet',
  en: 'Cabinet of curiosities',
  intro: 'A second hall of fame, for everything that is not a book. Old or new, in no particular order.',
  screen: {
    fr: "L'écran",
    en: 'Films and series on my mind',
    items: [
      {
        title: 'Mr. Robot',
        meta: 'Series · 2015–2019',
        note: 'This inspired little me to push headfirst into the world of Computers, and although my interests are very different, this holds an important place nonetheless, and it is an amazing show in its own right either way',
        image: '/media/contact/mr-robot.webp',
        href: 'https://www.imdb.com/title/tt4158110/',
      },
      {
        title: 'Dark',
        meta: 'Series · 2017–2020',
        note: 'A masterclass of storytelling and suspense, and worth a rewatch every single time.',
        image: '/media/contact/dark.webp',
        href: 'https://www.imdb.com/title/tt5753856/',
      },
      {
        title: 'Avengers: Doomsday',
        meta: 'Film · 2026',
        status: 'Waiting',
        image: '/media/contact/doomsday.webp',
        href: 'https://www.imdb.com/title/tt21357150/',
      },
    ] satisfies CabinetItem[],
  },
  animanga: {
    fr: 'Animanga',
    en: 'Anime and manga',
    items: [
      {
        title: 'Cyberpunk: Edgerunners',
        meta: 'Anime · Netflix',
        note: '',
        image: '/media/contact/edgerunners.webp',
        href: '/',
      },
      {
        title: 'Fool Night',
        meta: 'Manga · Kasumi Yasuda',
        note: '',
        image: '/media/contact/foolsnight.webp',
        href: '/',
      },
      {
        title: 'To Be Hero X',
        meta: 'Anime · 2025',
        note: '',
        image: '/media/contact/tobeherox.webp',
        href: '/',
      },
    ] satisfies CabinetItem[],
  },
  games: {
    fr: 'Les jeux',
    en: 'Video games',
    loved: [
      { title: 'Clair Obscur: Expedition 33', meta: '2025', image: '/media/contact/expedition33.webp', href: 'https://www.expedition33.com' },
      { title: 'Disco Elysium', meta: '2019', image: '/media/contact/discoelysium.webp', href: 'https://discoelysium.com' },
      { title: 'Outer Wilds', meta: '2019', image: '/media/contact/outerwilds.webp', href: 'https://www.mobiusdigitalgames.com/outer-wilds.html' },
      { title: 'Metro', meta: 'Series', image: '/media/contact/metro.webp', href: 'https://www.4a-games.com.mt/our-games' },
      { title: 'Cyberpunk 2077', meta: '2020', image: '/media/contact/cyberpunk.webp', href: 'https://www.cyberpunk.net/pl/en/' },
    ] satisfies CabinetItem[],
    next: [
      { title: '007 First Light', status: 'To finish', image: '/media/contact/007.webp', href: 'https://ioi.dk/007firstlightgame' },
      {
        title: 'Grand Theft Auto VI',
        status: 'To finish',
        image: '/media/contact/gtavi.webp',
        href: 'https://www.rockstargames.com/VI',
      },
      {
        title: 'Phantom Blade Zero',
        status: 'To finish',
        image: '/media/contact/phantomblade.webp',
        href: 'https://pbz.s-game.com/en-US/',
      },
    ] satisfies CabinetItem[],
  },
  music: {
    fr: 'La musique',
    en: 'Bands on repeat',
    items: [
      {
        title: 'Bring Me the Horizon',
        note: 'Favourite record: And The Snakes Start To Sing',
        image: '/media/contact/bmth.webp',
        href: 'https://www.bmthofficial.com',
      },
      {
        title: 'Sleep Token',
        note: 'Favourite record: Ascensionism',
        image: '/media/contact/sleeptoken.webp',
        href: 'https://www.sleep-token.com',
      },
      {
        title: 'Kaaktaal',
        note: 'Favourite record: Abaar Dekha Holey',
        image: '/media/contact/kaaktaal.webp',
        href: 'https://kaaktaal.com',
      },
      {
        title: 'Ren',
        note: 'Favourite record: Inpatient',
        image: '/media/contact/ren.webp',
        href: 'https://renmakesmerch.com',
      },
      {
        title: 'The 1975',
        note: 'Favourite record: About You',
        image: '/media/contact/1975.webp',
        href: 'https://the1975.com',
      },
    ] satisfies CabinetItem[],
  },
} as const;

// ---------- Hall of fame: nine favourites across every medium ----------
interface Exhibit {
  title: string;
  medium: string;
  meta?: string; // creator, year…
  note?: string;
  image?: string;
  href?: string;
}
/*
export const HALL_OF_FAME = {
  fr: 'Le musée',
  en: 'Hall of fame',
  intro:
    'Nine pieces, any medium, hung in no particular order. If the building burned down, these are what I would carry out.',
  exhibits: [
    {
      title: 'Disco Elysium',
      medium: 'Video game',
      meta: '2019',
      note: 'Placeholder: why it is on the wall.',
    },
    { title: 'Dark', medium: 'Series', meta: '2017–2020', note: 'Placeholder note.' },
    { title: 'Favourite book', medium: 'Book', meta: 'Author', note: 'Placeholder note.' },
    { title: 'Cyberpunk: Edgerunners', medium: 'Anime', meta: '2022', note: 'Placeholder note.' },
    { title: 'Sleep Token', medium: 'Music', meta: 'Favourite record', note: 'Placeholder note.' },
    { title: 'Outer Wilds', medium: 'Video game', meta: '2019', note: 'Placeholder note.' },
    { title: 'Mr. Robot', medium: 'Series', meta: '2015–2019', note: 'Placeholder note.' },
    { title: 'Fool Night', medium: 'Manga', meta: 'Kasumi Yasuda', note: 'Placeholder note.' },
    { title: 'A favourite film', medium: 'Film', meta: 'Director · year', note: 'Placeholder note.' },
  ].map((e) => ({ ...e, image: '/media/contact/placeholder.webp', href: '/' })) satisfies Exhibit[],
} as const;
*/
// ---------- Easter eggs ----------
export const TELEGRAPH = {
  fr: 'Le télégraphe',
  en: 'Telegraph',
  hint: 'Tap the key: a short press is a dot, a long press a dash. Pause to end a letter.',
  replies: {
    SOS: 'HELP IS COMING',
    HI: 'HELLO THERE',
    HELLO: 'HI YOURSELF',
    CLC: 'THAT IS ME',
    FMG: 'ALSO ME',
  } as Record<string, string>,
  card: ['H', 'I', 'S', 'O', 'C', 'L'],
} as const;

export const GAUGE = {
  label: 'Boiler pressure',
  vented: 'Pressure released. You click a lot. So do I: that is how most of this site got built.',
} as const;

export interface Achievement {
  id: string;
  title: string;
  description: string;
}

// Unlocked by exploring
export const ACHIEVEMENTS: readonly Achievement[] = [
  { id: 'first-contact', title: 'First contact', description: 'Picked up a line on the switchboard.' },
  { id: 'operator', title: 'Operator', description: 'Got an answer on the telegraph.' },
  { id: 'overpressure', title: 'Overpressure', description: 'Pushed the boiler into the red.' },
  { id: 'collector', title: 'Collector', description: 'Inspected every cartridge on the shelf.' },
  { id: 'konami', title: 'Old habits', description: '↑ ↑ ↓ ↓ ← → ← → B A' },
  { id: 'end', title: 'Completionist reader', description: 'Read the page all the way down.' },
];
