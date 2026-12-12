'use client';

import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTheme } from 'next-themes';

/**
 * Icons are swapped with the `dark:` variant, so this renders correctly before hydration.
 * The wrapping spans matter: Font Awesome's unlayered CSS would override Tailwind's layered `hidden`.
 */
const ThemeSwitch = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      title="Toggle theme"
      aria-label="Toggle theme"
      className="text-muted hover:text-accent grid size-9 place-items-center rounded-md transition-colors"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <span className="dark:hidden">
        <FontAwesomeIcon icon={faMoon} />
      </span>
      <span className="hidden dark:inline">
        <FontAwesomeIcon icon={faSun} />
      </span>
    </button>
  );
};

export default ThemeSwitch;
