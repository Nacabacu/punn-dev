'use client';

import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { useTheme } from 'next-themes';

import IconWrapper from './iconWrapper';

/** Icons are swapped with the `dark:` variant, so this renders correctly before hydration. */
const ThemeSwitch = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle dark mode"
      className="text-primary dark:text-primaryDark mr-6 flex items-center sm:mr-8"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <IconWrapper icon={faMoon} className="h-8 w-8 text-2xl dark:hidden" />
      <IconWrapper icon={faSun} className="hidden h-8 w-8 text-2xl dark:flex" />
    </button>
  );
};

export default ThemeSwitch;
