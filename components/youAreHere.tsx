'use client';

import clsx from 'clsx';
import type { ReactNode } from 'react';

const DIALOG_ID = 'you-are-here';

const open = () => (document.getElementById(DIALOG_ID) as HTMLDialogElement | null)?.showModal();

/** Stands in for a link to this site on its own card: clicking it opens the dialog instead. */
export const YouAreHereTrigger = ({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) => (
  <button
    type="button"
    onClick={open}
    title={label}
    className={clsx('cursor-pointer', className)}
    data-track="easter_egg_opened"
  >
    {children}
  </button>
);

/** A little joke for visitors who try to "visit" the site they are already on. */
export const YouAreHereDialog = () => (
  <dialog
    id={DIALOG_ID}
    role="alertdialog"
    aria-labelledby={`${DIALOG_ID}-title`}
    aria-describedby={`${DIALOG_ID}-body`}
    onClick={(event) => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    }}
    className="border-border bg-surface text-fg m-auto w-[min(22rem,calc(100vw-2.5rem))] rounded-xl border p-6 text-center shadow-2xl backdrop:bg-black/60"
  >
    <p className="text-4xl" aria-hidden>
      👀
    </p>
    <h2 id={`${DIALOG_ID}-title`} className="mt-3 text-lg font-semibold">
      Why are you still clicking on it?
    </h2>
    <p id={`${DIALOG_ID}-body`} className="text-muted mt-2 text-sm">
      You&apos;re here now!!
    </p>
    <form method="dialog" className="mt-6">
      <button
        autoFocus
        className="bg-accent text-accent-fg w-full cursor-pointer rounded-md px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
      >
        Oh, right
      </button>
    </form>
  </dialog>
);
