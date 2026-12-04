'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

export function ChapterPicker({
  chapters,
  current,
}: {
  chapters: readonly { url: string; label: string }[];
  current: string;
}) {
  const router = useRouter();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const currentIndex = Math.max(
    0,
    chapters.findIndex((c) => c.url === current),
  );
  const [picked, setPicked] = useState(currentIndex);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(currentIndex);

  // Reset when the page is hidden or the chapter changes.
  useEffect(
    () => () => {
      setOpen(false);
      setPicked(currentIndex);
      setActive(currentIndex);
    },
    [currentIndex],
  );

  // Close on a click outside.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  // Focus the list when it opens and keep the active chapter in view.
  useEffect(() => {
    if (!open) return;
    list.current?.focus({ preventScroll: true });
    list.current?.querySelector<HTMLElement>(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const show = (at = picked) => {
    setActive(at);
    setOpen(true);
  };

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) button.current?.focus();
  };

  const choose = (i: number) => {
    setPicked(i);
    close();
    if (chapters[i].url !== current) router.push(chapters[i].url);
  };

  const onButtonKey = (e: KeyboardEvent) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
      e.preventDefault();
      show();
    }
  };

  const onListKey = (e: KeyboardEvent) => {
    const last = chapters.length - 1;
    const move = (i: number) => {
      e.preventDefault();
      setActive(Math.min(last, Math.max(0, i)));
    };
    switch (e.key) {
      case 'ArrowDown':
        return move(active + 1);
      case 'ArrowUp':
        return move(active - 1);
      case 'Home':
        return move(0);
      case 'End':
        return move(last);
      case 'PageDown':
        return move(active + 8);
      case 'PageUp':
        return move(active - 8);
      case 'Enter':
      case ' ':
        e.preventDefault();
        return choose(active);
      case 'Escape':
        e.preventDefault();
        return close();
      case 'Tab':
        return close(false);
      default:
        if (e.key.length === 1 && /\S/.test(e.key)) {
          const k = e.key.toLowerCase();
          const order = [...chapters.keys()].map((n) => (active + 1 + n) % chapters.length);
          const title = (n: number) => (chapters[n].label.split('· ').pop() ?? '').toLowerCase();
          const hit = order.find((n) => title(n).startsWith(k));
          if (hit !== undefined) move(hit);
        }
    }
  };

  return (
    <div className="rd-picker" ref={root} data-open={open || undefined}>
      <span id={`${id}-label`} className="rd-picker__label">
        Jump to chapter
      </span>
      <div className="rd-picker__field">
        <button
          ref={button}
          type="button"
          className="rd-picker__button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-labelledby={`${id}-label ${id}-value`}
          onClick={() => (open ? close() : show())}
          onKeyDown={onButtonKey}
        >
          <span id={`${id}-value`} className="rd-picker__value">
            {chapters[picked]?.label}
          </span>
          <span className="rd-picker__chevron" aria-hidden="true" />
        </button>
        <ul
          ref={list}
          id={`${id}-list`}
          role="listbox"
          tabIndex={-1}
          hidden={!open}
          aria-labelledby={`${id}-label`}
          aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
          className="rd-picker__list"
          onKeyDown={onListKey}
        >
          {chapters.map((c, i) => (
            <li
              key={c.url}
              id={`${id}-opt-${i}`}
              data-i={i}
              role="option"
              aria-selected={i === picked}
              data-active={i === active || undefined}
              className="rd-picker__option"
              onPointerMove={() => setActive(i)}
              onClick={() => choose(i)}
            >
              {c.label}
              {c.url === current ? <span className="rd-picker__here">Reading</span> : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
