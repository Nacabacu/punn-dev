'use client';

import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useTheme } from 'next-themes';

/**
 * Icons and labels are swapped with the `dark:` variant, so this renders correctly before hydration
 * and the accessible name always says which theme the button switches to.
 * The wrapping spans matter: Font Awesome's unlayered CSS would override Tailwind's layered `hidden`.
 */
const ThemeSwitch = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      title="Switch theme"
      className="text-muted hover:text-accent grid size-11 place-items-center rounded-md transition-colors sm:size-9"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <span className="dark:hidden">
        <FontAwesomeIcon icon={faMoon} />
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="hidden dark:inline">
        <FontAwesomeIcon icon={faSun} />
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  );
};

export default ThemeSwitch;
