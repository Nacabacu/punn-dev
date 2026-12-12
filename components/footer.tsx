'use client';

import { faHashtag, faUpLong } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { TAG_URL } from '@/const';
import { useScrolled } from '@/utils/useScrolled';

import IconWrapper from './iconWrapper';

const SHOW_BACK_TO_TOP_AFTER = 300;

const Footer = () => {
  const scrolled = useScrolled(SHOW_BACK_TO_TOP_AFTER);

  return (
    <footer className="relative flex w-full justify-center py-8">
      {scrolled && (
        <button
          type="button"
          className="hover:text-primary dark:hover:text-primaryDark absolute right-10 cursor-pointer items-center space-x-2 leading-8 transition-colors"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <span className="hidden text-lg sm:inline">Back to top</span>
          <FontAwesomeIcon icon={faUpLong} />
        </button>
      )}
      <span className="leading-8">
        <IconWrapper url={TAG_URL} className="h-8 w-8" icon={faHashtag} title="Tags" />
      </span>
    </footer>
  );
};

export default Footer;
