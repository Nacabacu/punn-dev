'use client';

import { faArrowUp } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import clsx from 'clsx';

import { useScrolled } from '@/utils/useScrolled';

const SHOW_AFTER_PX = 400;

const BackToTop = () => {
  const scrolled = useScrolled(SHOW_AFTER_PX);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
      tabIndex={scrolled ? 0 : -1}
      className={clsx(
        'border-border bg-surface text-muted hover:text-accent fixed right-5 bottom-5 z-40 grid size-11 place-items-center rounded-full border shadow-sm transition-all',
        scrolled ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
      )}
    >
      <FontAwesomeIcon icon={faArrowUp} />
    </button>
  );
};

export default BackToTop;
