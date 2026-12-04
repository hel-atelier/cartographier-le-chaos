'use client';

import { useRef, type ReactNode } from 'react';

export function ExtraDialog({
  card,
  title,
  kind,
  children,
}: {
  card: ReactNode;
  title: string;
  kind: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="bp-extra glass group"
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
      >
        {card}
      </button>
      <dialog
        ref={dialog}
        className="bp-modal"
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="bp-modal__panel glass">
          <header className="bp-modal__head">
            <div className="flex min-w-0 flex-col gap-1">
              <span className="cp-card__genre w-fit">{kind}</span>
              <h3 className="font-gothic text-[clamp(1.8rem,4vw,2.8rem)] leading-none">{title}</h3>
            </div>
            <button type="button" className="bp-modal__close" onClick={() => dialog.current?.close()}>
              Close <span aria-hidden="true">×</span>
            </button>
          </header>
          <div className="bp-prose">{children}</div>
        </div>
      </dialog>
    </>
  );
}
