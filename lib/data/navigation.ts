import { Compass, Feather, Home, Library, Mail, Newspaper, User, type LucideIcon } from 'lucide-react';
import { CATEGORIES, type Category } from '@/lib/data/meta';

export type NavGroup = 'base' | 'index';

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  group: NavGroup;
}

const CATEGORY_NAV: Record<Category, { label: string; icon: LucideIcon }> = {
  books: { label: 'Books', icon: Library },
  articles: { label: 'Articles', icon: Newspaper },
  literature: { label: 'Literature', icon: Feather },
  interpretations: { label: 'Interpretation', icon: Compass },
};

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/', icon: Home, group: 'base' },
  { label: 'About', href: '/about', icon: User, group: 'base' },
  { label: 'Contact', href: '/contact', icon: Mail, group: 'base' },
  ...CATEGORIES.map((category): NavItem => ({
    ...CATEGORY_NAV[category],
    href: `/${category}`,
    group: 'index',
  })),
];

export const GROUP_ITEMS: Record<NavGroup, readonly NavItem[]> = {
  base: NAV_ITEMS.filter((item) => item.group === 'base'),
  index: NAV_ITEMS.filter((item) => item.group === 'index'),
};

export const GROUP_LABEL: Record<NavGroup, string> = { base: 'BASE', index: 'INDEX' };

export const GROUP_HOTKEY: Record<NavGroup, string> = { base: '[', index: ']' };

export const GROUP_FIRST_INDEX: Record<NavGroup, number> = {
  base: 0,
  index: GROUP_ITEMS.base.length,
};
