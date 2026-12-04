'use client';

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type RefObject,
} from 'react';
import {
  AnimatePresence,
  m,
  useScroll,
  useTransform,
  type MotionValue,
  type Transition,
} from 'framer-motion';
import { Menu } from 'lucide-react';
import {
  GROUP_FIRST_INDEX,
  GROUP_ITEMS,
  NAV_ITEMS,
  type NavGroup,
  type NavItem,
} from '@/lib/data/navigation';
import type { NavigationLayout } from '@/components/layout/useNavigationLayout';
import {
  ACTIVE,
  AMBIENT,
  FOCUS,
  IconSwap,
  NavLink,
  NODE_H,
  NODE_W,
  STATE_LAYER,
  SURFACE,
  arrowDirection,
  clamp,
  cycleFocus,
  isActive,
  rad,
} from '@/components/layout/Nav-Shared';

// Compact semi-circle
const FAB = 56;
const FAB_INSET = 24;
const ARC_STEP = 32; // degrees between items
const FULL_VISIBLE = 4;
const FIRST_SLOT_ANGLE = 90 - 1.5 * ARC_STEP; // 42deg: leftmost full slot at rest
const MAX_WINDOW = NAV_ITEMS.length - FULL_VISIBLE; // 3 -> 4 snap stops
const MAX_ROT = MAX_WINDOW * ARC_STEP; // 96deg
const SNAP_PX = 120; // scroll px per window step
const ITEM_RADIUS_RATIO = 0.8;
const EDGE_MASK = 'linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)';

const SHAPES = [
  { w: 28, h: 28, round: 'rounded-full', left: 0.18, top: 0.58, px: -30, rot: 20 },
  { w: 36, h: 36, round: 'rounded-xl', left: 0.76, top: 0.32, px: 24, rot: -35 },
  { w: 64, h: 22, round: 'rounded-full', left: 0.58, top: 0.64, px: -40, rot: 15 },
  { w: 20, h: 20, round: 'rounded-full', left: 0.34, top: 0.14, px: 18, rot: 0 },
  { w: 44, h: 44, round: 'rounded-2xl', left: 0.06, top: 0.2, px: 36, rot: -25 },
  { w: 52, h: 18, round: 'rounded-full', left: 0.84, top: 0.72, px: -28, rot: 30 },
] as const;

const windowFor = (i: number) => clamp(i - 1, 0, MAX_WINDOW); // Dial window/leftmost full slot index that centeres item i where possible

// Compact Semi Circle
function AmbientShape({
  shape,
  rot,
  radius,
  reduced,
}: {
  shape: (typeof SHAPES)[number];
  rot: MotionValue<number>;
  radius: number;
  reduced: boolean;
}) {
  const x = useTransform(rot, [0, MAX_ROT], [0, shape.px]);
  const rotate = useTransform(rot, [0, MAX_ROT], [0, shape.rot]);
  return (
    <m.span
      aria-hidden
      className={`pointer-events-none absolute ${shape.round} ${AMBIENT}`}
      style={{
        width: shape.w,
        height: shape.h,
        left: shape.left * radius * 2,
        top: shape.top * radius,
        ...(reduced ? {} : { x, rotate }),
      }}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0.12 : 0.5, delay: reduced ? 0 : 0.15 }}
    />
  );
}

function GroupTick({ rot, radius }: { rot: MotionValue<number>; radius: number }) {
  const rho = radius * ITEM_RADIUS_RATIO;
  const phi = useTransform(rot, (r) => FIRST_SLOT_ANGLE + (GROUP_ITEMS.base.length - 0.5) * ARC_STEP - r);
  const x = useTransform(phi, (p) => radius - rho * Math.cos(rad(p)));
  const y = useTransform(phi, (p) => radius - rho * Math.sin(rad(p)));
  const rotate = useTransform(phi, (p) => p - 90);
  return (
    <m.span
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 bg-gold/40"
      style={{ x, y, rotate, width: 1, height: 44, marginLeft: -0.5, marginTop: -22 }}
    />
  );
}

interface DialItemProps {
  item: NavItem;
  index: number;
  active: boolean;
  rot: MotionValue<number>;
  radius: number;
  linkRef: (el: HTMLAnchorElement | null) => void;
  onNavigate: () => void;
  onFocus: () => void;
}

function DialItem({ item, index, active, rot, radius, linkRef, onNavigate, onFocus }: DialItemProps) {
  const rho = radius * ITEM_RADIUS_RATIO;
  // 0deg = left end of the arc, 90deg = top centre, 180deg = right end.
  const theta = useTransform(rot, (r) => FIRST_SLOT_ANGLE + index * ARC_STEP - r);
  const x = useTransform(theta, (t) => radius - rho * Math.cos(rad(t)));
  const y = useTransform(theta, (t) => radius - rho * Math.sin(rad(t)));
  const opacity = useTransform(theta, (t) => (t < -14 || t > 194 ? 0 : 1));

  return (
    <m.div
      className="absolute left-0 top-0"
      style={{
        x,
        y,
        opacity,
        width: NODE_W,
        height: NODE_H,
        marginLeft: -NODE_W / 2,
        marginTop: -NODE_H / 2,
      }}
    >
      <NavLink item={item} active={active} linkRef={linkRef} onNavigate={onNavigate} onFocus={onFocus} />
    </m.div>
  );
}

interface RotaryDialProps {
  id: string;
  activeGroup: NavGroup;
  focusToken: number;
  pathname: string;
  reduced: boolean;
  radius: number;
  onClose: () => void;
  onEscape: () => void;
}

function RotaryDial({
  id,
  activeGroup,
  focusToken,
  pathname,
  reduced,
  radius,
  onClose,
  onEscape,
}: RotaryDialProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const windowRef = useRef(0);
  const settleRef = useRef(0);

  const { scrollX } = useScroll({ container: trackRef });
  const rot = useTransform(scrollX, [0, MAX_WINDOW * SNAP_PX], [0, MAX_ROT], { clamp: true });

  const scrollToWindow = useCallback(
    (w: number) => {
      const next = clamp(w, 0, MAX_WINDOW);
      windowRef.current = next;
      trackRef.current?.scrollTo({
        left: next * SNAP_PX,
        behavior: reduced ? 'auto' : 'smooth',
      });
    },
    [reduced],
  );

  // Hotkey / open: rotate to the group's window and focus its first item.
  useEffect(() => {
    const idx = GROUP_FIRST_INDEX[activeGroup];
    scrollToWindow(windowFor(idx));
    linkRefs.current[idx]?.focus({ preventScroll: true });
  }, [activeGroup, focusToken, scrollToWindow]);
  useEffect(() => () => window.clearTimeout(settleRef.current), []);

  // Tab / arrow focus on an edge or masked item rotates it into the centre slots.
  const handleItemFocus = (i: number) => {
    const w = windowRef.current;
    if (i >= w + 1 && i <= w + 2) return;
    const target = clamp(i < w + 1 ? i - 1 : i - 2, 0, MAX_WINDOW);
    if (target !== w) scrollToWindow(target);
  };

  const handleKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onEscape();
      return;
    }
    const dir = arrowDirection(e.key);
    if (dir === 0) return;
    e.preventDefault();
    cycleFocus(linkRefs.current, dir);
  };

  return (
    <m.nav
      id={id}
      aria-label="Primary navigation"
      onKeyDown={handleKeyDown}
      className="absolute left-0 top-0 [&_a:focus]:ring-2 [&_a:focus]:ring-primary [&_a:focus]:ring-offset-2 [&_a:focus]:ring-offset-bg"
      style={{ width: radius * 2, height: radius }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.15, delay: reduced ? 0 : 0.12 } }}
      exit={{ opacity: 0, transition: { duration: 0.1 } }}
    >
      <div
        ref={trackRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          window.clearTimeout(settleRef.current);
          settleRef.current = window.setTimeout(() => {
            windowRef.current = clamp(Math.round(el.scrollLeft / SNAP_PX), 0, MAX_WINDOW);
          }, 150);
        }}
        onWheel={(e) => {
          if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) trackRef.current?.scrollBy({ left: e.deltaY });
        }}
        className="absolute inset-0 snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="relative h-full" style={{ width: radius * 2 + MAX_WINDOW * SNAP_PX }}>
          {Array.from({ length: MAX_WINDOW + 1 }, (_, k) => (
            <span
              key={k}
              aria-hidden
              className={`absolute top-0 h-px w-px snap-start ${reduced ? 'snap-always' : ''}`}
              style={{ left: k * SNAP_PX }}
            />
          ))}

          {/* Sticky layer: stays put while the track scrolls underneath; items are descendants of the
              scroller so swipes that start on an item still scroll. overflow-clip (not hidden) so focus
              can never scroll this box. */}
          <div
            className="sticky left-0 h-full overflow-clip"
            style={{ width: radius * 2, maskImage: EDGE_MASK, WebkitMaskImage: EDGE_MASK }}
          >
            {SHAPES.map((shape, i) => (
              <AmbientShape key={i} shape={shape} rot={rot} radius={radius} reduced={reduced} />
            ))}
            <GroupTick rot={rot} radius={radius} />
            {NAV_ITEMS.map((item, i) => (
              <DialItem
                key={item.href}
                item={item}
                index={i}
                active={isActive(pathname, item.href)}
                rot={rot}
                radius={radius}
                linkRef={(el) => {
                  linkRefs.current[i] = el;
                }}
                onNavigate={onClose}
                onFocus={() => handleItemFocus(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </m.nav>
  );
}

interface CompactNavProps {
  layout: NavigationLayout;
  activeGroup: NavGroup | null;
  focusToken: number;
  pathname: string;
  reduced: boolean;
  fabRef: RefObject<HTMLButtonElement | null>;
  onToggle: () => void;
  onClose: () => void;
}

export function CompactNav({
  layout,
  activeGroup,
  focusToken,
  pathname,
  reduced,
  fabRef,
  onToggle,
  onClose,
}: CompactNavProps) {
  const open = activeGroup !== null;
  const R = layout.dialRadius;
  const vw = layout.viewportWidth;
  const dialId = useId();

  const fabLeft = vw - FAB_INSET - FAB;
  const dockDx = vw / 2 - FAB / 2 - fabLeft;

  const variants = {
    closed: {
      width: FAB,
      height: FAB,
      x: fabLeft,
      y: -FAB_INSET,
      borderTopLeftRadius: FAB / 2,
      borderTopRightRadius: FAB / 2,
      borderBottomLeftRadius: FAB / 2,
      borderBottomRightRadius: FAB / 2,
    },
    open: {
      width: R * 2,
      height: R,
      x: vw / 2 - R,
      y: 0,
      borderTopLeftRadius: R,
      borderTopRightRadius: R,
      borderBottomLeftRadius: 0,
      borderBottomRightRadius: 0,
    },
  };

  const morph: Transition = reduced
    ? { duration: 0 }
    : { type: 'spring', stiffness: 380, damping: 32, x: { type: 'spring', stiffness: 240, damping: 30 } };

  return (
    <>
      <m.div
        data-radial-nav
        className={`fixed bottom-0 left-0 z-40 overflow-clip border ${SURFACE}`}
        variants={variants}
        initial={false}
        animate={open ? 'open' : 'closed'}
        transition={morph}
        style={{ pointerEvents: open ? 'auto' : 'none' }}
      >
        <AnimatePresence>
          {activeGroup && (
            <RotaryDial
              key={R} // remount on radius change; item transforms close over it
              id={dialId}
              activeGroup={activeGroup}
              focusToken={focusToken}
              pathname={pathname}
              reduced={reduced}
              radius={R}
              onClose={onClose}
              onEscape={() => {
                onClose();
                fabRef.current?.focus();
              }}
            />
          )}
        </AnimatePresence>
      </m.div>

      <m.button
        ref={fabRef}
        type="button"
        data-radial-nav
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        aria-controls={open ? dialId : undefined}
        onClick={onToggle}
        onKeyDown={(e) => {
          if (!open) return;
          if (e.key === 'Escape') {
            e.preventDefault();
            onClose();
            return;
          }
          const dir = arrowDirection(e.key);
          if (dir === 0) return;
          e.preventDefault();
          const links = document.getElementById(dialId)?.querySelectorAll<HTMLElement>('a');
          if (links?.length) links[dir === 1 ? 0 : links.length - 1].focus({ preventScroll: true });
        }}
        className={`group fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full transition-colors ${
          open ? ACTIVE : 'text-ink'
        } ${FOCUS}`}
        style={{ width: FAB, height: FAB }}
        initial={false}
        animate={
          reduced
            ? { x: open ? dockDx : 0, y: open ? 12 : 0 }
            : open
              ? { x: dockDx, y: [null, -36, 12] }
              : { x: 0, y: [null, -36, 0] }
        }
        transition={
          reduced
            ? { duration: 0 }
            : { x: { type: 'spring', stiffness: 240, damping: 30 }, y: { duration: 0.5, ease: 'easeInOut' } }
        }
      >
        <span aria-hidden className={STATE_LAYER} />
        <span className="relative">
          <IconSwap open={open} reduced={reduced} Closed={Menu} />
        </span>
      </m.button>
    </>
  );
}
