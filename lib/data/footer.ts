import {
  siBluesky,
  siDiscord,
  siGithub,
  siGoodreads,
  siInstagram,
  siLetterboxd,
  siMastodon,
  siRss,
  siSubstack,
  siX,
  siMyanimelist,
} from 'simple-icons';
import { BASE_PATH } from '@/lib/data/meta';
import { FEED_PATH } from '@/lib/rss';

interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SocialLink extends FooterLinkItem {
  icon: { path: string; hex: string } | null;
  encodedHref?: string;
}

const icon = (si: { path: string; hex: string }) => ({ path: si.path, hex: si.hex });

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/not-hexil', external: true, icon: icon(siGithub) },
  { label: 'X', href: 'https://x.com/les_espardes', external: true, icon: icon(siX) },
  {
    label: 'Instagram',
    href: 'https://instagram.com/cartographier_le_chaos',
    external: true,
    icon: icon(siInstagram),
  },
  {
    label: 'Bluesky',
    href: 'https://bsky.app/profile/les-espardes.bsky.social',
    external: true,
    icon: icon(siBluesky),
  },
  { label: 'Mastodon', href: 'https://defcon.social/@les_espardes', external: true, icon: icon(siMastodon) },
  {
    label: 'Discord',
    href: 'https://discord.com/users/814031801634652191',
    external: true,
    icon: icon(siDiscord),
  },
  { label: 'Substack', href: 'https://substack.com/@les_espardes', external: true, icon: icon(siSubstack) },
  { label: 'Goodreads', href: 'https://goodreads.com/505helix', external: true, icon: icon(siGoodreads) },
  { label: 'Letterboxd', href: 'https://boxd.it/oNJXx', external: true, icon: icon(siLetterboxd) },
  {
    label: 'MyAnimeList',
    href: 'https://myanimelist.net/profile/les_espardes',
    external: true,
    icon: icon(siMyanimelist),
  },
  { label: 'RSS', href: `${BASE_PATH}${FEED_PATH}`, icon: icon(siRss) },
  {
    label: 'Email',
    href: '#',
    encodedHref:
      'bWFpbHRvOmhlbGl4cHJvZHVjdGlvbnM1OTI5QGdtYWlsLmNvbT9zdWJqZWN0PWNhcnRvZ3JhcGhpZXJfbGVfY2hhb3M=',
    icon: null,
  },
];
