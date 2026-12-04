'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { domAnimation, LazyMotion, useReducedMotion } from 'framer-motion';
import { useNavigationLayout } from '@/components/layout/useNavigationLayout';
import type { NavGroup } from '@/lib/data/navigation';
import { CornerMenu } from '@/components/layout/Nav-Desktop';
import { CompactNav } from '@/components/layout/Nav-Compact';
import { isEditableTarget } from '@/components/layout/Nav-Shared';

// Root
export function MaterialRadialNav() {
  const layout = useNavigationLayout();
  const reduced = !!useReducedMotion();
  const pathname = usePathname();

  const [activeMenu, setActiveMenu] = useState<NavGroup | null>(null);
  const [focusToken, setFocusToken] = useState(0);

  const inTriggerRef = useRef<HTMLButtonElement>(null);
  const formTriggerRef = useRef<HTMLButtonElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);

  const openGroup = useCallback((group: NavGroup) => {
    setActiveMenu(group);
    setFocusToken((t) => t + 1);
  }, []);
  const close = useCallback(() => setActiveMenu(null), []);

  // Collapse on route change and when switching between desktop/compact layouts.
  // Adjusted during render (store-previous-value pattern) rather than in an effect.
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [prevCompact, setPrevCompact] = useState(layout.isCompact);
  if (pathname !== prevPathname || layout.isCompact !== prevCompact) {
    setPrevPathname(pathname);
    setPrevCompact(layout.isCompact);
    setActiveMenu(null);
  }

  // Global keybinds
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
      const group: NavGroup | null = e.key === '[' ? 'base' : e.key === ']' ? 'index' : null;
      if (!group || isEditableTarget(e.target)) return;
      e.preventDefault();

      const isOpen = layout.isCompact ? activeMenu !== null : activeMenu === group;

      if (isOpen) {
        setActiveMenu(null);
        const trigger = layout.isCompact ? fabRef : group === 'base' ? inTriggerRef : formTriggerRef;
        requestAnimationFrame(() => trigger.current?.focus());
      } else {
        openGroup(layout.isCompact ? 'base' : group);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeMenu, layout.isCompact, openGroup]);

  // Click / tap outside closes.
  useEffect(() => {
    if (!activeMenu) return;
    const onPointerDown = (e: PointerEvent) => {
      if (e.target instanceof Element && !e.target.closest('[data-radial-nav]')) setActiveMenu(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [activeMenu]);

  if (!layout.ready) return null;

  // LazyMotion + `m` components load only the DOM animation features the navbar uses (no layout
  // or drag animations), instead of the full `motion` bundle. `strict` throws if a `motion.*`
  // component slips back in.
  if (layout.isCompact) {
    return (
      <LazyMotion features={domAnimation} strict>
        <CompactNav
          layout={layout}
          activeGroup={activeMenu}
          focusToken={focusToken}
          pathname={pathname}
          reduced={reduced}
          fabRef={fabRef}
          onToggle={() => (activeMenu ? close() : openGroup('base'))}
          onClose={close}
        />
      </LazyMotion>
    );
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <CornerMenu
        group="base"
        side="left"
        open={activeMenu === 'base'}
        focusToken={focusToken}
        pathname={pathname}
        reduced={reduced}
        triggerRef={inTriggerRef}
        onToggle={() => (activeMenu === 'base' ? close() : openGroup('base'))}
        onClose={close}
      />
      <CornerMenu
        group="index"
        side="right"
        open={activeMenu === 'index'}
        focusToken={focusToken}
        pathname={pathname}
        reduced={reduced}
        triggerRef={formTriggerRef}
        onToggle={() => (activeMenu === 'index' ? close() : openGroup('index'))}
        onClose={close}
      />
    </LazyMotion>
  );
}
