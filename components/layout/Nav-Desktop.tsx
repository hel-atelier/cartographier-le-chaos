'use client';

import { useEffect, useId, useRef, type KeyboardEvent as ReactKeyboardEvent, type RefObject } from 'react';
import { AnimatePresence, m, type Transition } from 'framer-motion';
import { Menu } from 'lucide-react';
import { GROUP_HOTKEY, GROUP_ITEMS, GROUP_LABEL, type NavGroup } from '@/lib/data/navigation';
import {
  FOCUS,
  IconSwap,
  NavLink,
  NODE_H,
  NODE_W,
  STATE_LAYER,
  SURFACE,
  arrowDirection,
  cycleFocus,
  isActive,
  rad,
} from '@/components/layout/Nav-Shared';

// Desktop quarter circles
const TRIGGER = 80;
const DESKTOP_SURFACE = 260;
const DESKTOP_NODE_R = 200;
const STAGGER = 0.03;
const SPRING: Transition = { type: 'spring', stiffness: 380, damping: 30 };

// Desktop Quarter Circle
interface CornerMenuProps {
  group: NavGroup;
  side: 'left' | 'right';
  open: boolean;
  focusToken: number;
  pathname: string;
  reduced: boolean;
  triggerRef: RefObject<HTMLButtonElement | null>;
  onToggle: () => void;
  onClose: () => void;
}

export function CornerMenu({
  group,
  side,
  open,
  focusToken,
  pathname,
  reduced,
  triggerRef,
  onToggle,
  onClose,
}: CornerMenuProps) {
  const items = GROUP_ITEMS[group];
  const isLeft = side === 'left';
  const menuId = useId();
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // Moves focus to the first item when toggling hotkey
  useEffect(() => {
    if (open) linkRefs.current[0]?.focus({ preventScroll: true });
  }, [open, focusToken]);

  const handleKeyDown = (e: ReactKeyboardEvent) => {
    if (!open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      triggerRef.current?.focus();
      return;
    }
    const dir = arrowDirection(e.key);
    if (dir === 0) return;
    e.preventDefault();
    cycleFocus(linkRefs.current.slice(0, items.length), dir);
  };

  return (
    <>
      {/* One always-mounted surface: width, height and radius animate together, so it is a true quarter circle every frame. */}
      <m.div
        aria-hidden
        data-radial-nav
        className={`pointer-events-none fixed top-0 z-40 ${
          isLeft ? 'left-0 border-b border-r' : 'right-0 border-b border-l'
        } ${SURFACE}`}
        initial={false}
        animate={{
          width: open ? DESKTOP_SURFACE : TRIGGER,
          height: open ? DESKTOP_SURFACE : TRIGGER,
          [isLeft ? 'borderBottomRightRadius' : 'borderBottomLeftRadius']: open ? DESKTOP_SURFACE : TRIGGER,
        }}
        transition={reduced ? { duration: 0.12 } : SPRING}
      />

      <AnimatePresence>
        {open && (
          <m.nav
            key="nodes"
            id={menuId}
            aria-label={`${GROUP_LABEL[group]} navigation`}
            data-radial-nav
            onKeyDown={handleKeyDown}
            className={`pointer-events-none fixed top-0 z-40 ${isLeft ? 'left-0' : 'right-0'}`}
            style={{ width: DESKTOP_SURFACE, height: DESKTOP_SURFACE }}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
          >
            <ul className="absolute inset-0 m-0 list-none p-0">
              {items.map((item, i) => {
                const t = items.length === 1 ? 0.5 : i / (items.length - 1);
                const angle = isLeft ? 15 + 60 * t : 165 - 60 * t;
                const originX = isLeft ? 0 : DESKTOP_SURFACE;
                const cx = originX + DESKTOP_NODE_R * Math.cos(rad(angle));
                const cy = DESKTOP_NODE_R * Math.sin(rad(angle));
                return (
                  <m.li
                    key={item.href}
                    className="pointer-events-auto absolute"
                    style={{ left: cx - NODE_W / 2, top: cy - NODE_H / 2, width: NODE_W, height: NODE_H }}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, x: originX - cx, y: -cy }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    transition={reduced ? { duration: 0.12 } : { ...SPRING, delay: 0.05 + i * STAGGER }}
                  >
                    <NavLink
                      item={item}
                      active={isActive(pathname, item.href)}
                      linkRef={(el) => {
                        linkRefs.current[i] = el;
                      }}
                      onNavigate={onClose}
                    />
                  </m.li>
                );
              })}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>

      <button
        ref={triggerRef}
        type="button"
        data-radial-nav
        aria-label={`${GROUP_LABEL[group]} menu`}
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        aria-keyshortcuts={GROUP_HOTKEY[group]}
        onClick={onToggle}
        onKeyDown={handleKeyDown}
        className={`group fixed top-0 z-50 flex flex-col gap-1 p-3 ${
          isLeft ? 'left-0 items-start rounded-br-[80px]' : 'right-0 items-end rounded-bl-[80px]'
        } ${FOCUS}`}
        style={{ width: TRIGGER, height: TRIGGER }}
      >
        <span aria-hidden className={STATE_LAYER} />
        <span className={`relative flex items-center gap-1 ${isLeft ? '' : 'flex-row-reverse'}`}>
          <IconSwap open={open} reduced={reduced} Closed={Menu} />
          <kbd
            className={`rounded border border-gold/40 px-1 font-pixel text-gold text-[10px] leading-4 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 ${
              open ? 'hidden' : ''
            }`}
          >
            {GROUP_HOTKEY[group]}
          </kbd>
        </span>
        <span className="relative text-[10px] font-semibold tracking-[0.14em]">{GROUP_LABEL[group]}</span>
      </button>
    </>
  );
}
