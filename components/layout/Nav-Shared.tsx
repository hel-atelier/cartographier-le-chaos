'use client';

import Link from 'next/link';
import { AnimatePresence, m } from 'framer-motion';
import { X, type LucideIcon } from 'lucide-react';
import type { NavItem } from '@/lib/data/navigation';

// Tokens
export const SURFACE = 'glass text-ink';

export const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ' +
  'focus-visible:ring-offset-2 focus-visible:ring-offset-bg';

export const ACTIVE = 'bg-primary-container text-on-primary-container';

export const STATE_LAYER =
  'pointer-events-none absolute inset-0 rounded-[inherit] transition-colors ' + 'group-hover:bg-ink/[0.08]';

export const AMBIENT = 'bg-gold/[0.08]';

// Shared node size (desktop corner nodes and compact dial items)
export const NODE_W = 56;
export const NODE_H = 48;

// helpers
export const rad = (deg: number) => (deg * Math.PI) / 180;
export const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

export const isActive = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

export function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]') !== null
  );
}

export function cycleFocus(list: (HTMLElement | null)[], direction: 1 | -1) {
  const items = list.filter((el): el is HTMLElement => el !== null);
  if (items.length === 0) return;
  const idx = items.findIndex((el) => el === document.activeElement);
  const next =
    idx === -1 ? (direction === 1 ? 0 : items.length - 1) : (idx + direction + items.length) % items.length;
  items[next].focus({ preventScroll: true });
}

export function arrowDirection(key: string): 1 | -1 | 0 {
  if (key === 'ArrowRight' || key === 'ArrowDown') return 1;
  if (key === 'ArrowLeft' || key === 'ArrowUp') return -1;
  return 0;
}

// Shared Functions
export function IconSwap({ open, reduced, Closed }: { open: boolean; reduced: boolean; Closed: LucideIcon }) {
  return (
    <span className="relative flex h-6 w-6 items-center justify-center">
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={open ? 'close' : 'open'}
          className="flex"
          initial={reduced ? { opacity: 0 } : { opacity: 0, rotate: -90 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, rotate: 90 }}
          transition={{ duration: reduced ? 0.1 : 0.14 }}
        >
          {open ? (
            <X aria-hidden size={24} strokeWidth={1.75} />
          ) : (
            <Closed aria-hidden size={24} strokeWidth={1.75} />
          )}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

interface NavLinkProps {
  item: NavItem;
  active: boolean;
  linkRef: (el: HTMLAnchorElement | null) => void;
  onNavigate: () => void;
  onFocus?: () => void;
}

export function NavLink({ item, active, linkRef, onNavigate, onFocus }: NavLinkProps) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      ref={linkRef}
      aria-current={active ? 'page' : undefined}
      onClick={onNavigate}
      onFocus={onFocus}
      className={`group flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-medium leading-none whitespace-nowrap ${FOCUS}`}
    >
      <span
        className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${
          active ? ACTIVE : 'group-hover:bg-ink/[0.08]'
        }`}
      >
        <Icon aria-hidden size={24} strokeWidth={1.75} />
      </span>
      <span>{item.label}</span>
    </Link>
  );
}
