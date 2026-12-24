import Link from 'next/link';

import { AUTHOR, FEED_URL, TAG_URL } from '@/const';

import BackToTop from './backToTop';
import Container from './container';

const LINK = 'hover:text-fg -my-2 inline-block py-2 transition-colors';

const Footer = () => (
  <footer className="mt-20">
    <Container>
      <nav
        aria-label="Footer"
        className="border-border text-muted flex gap-6 border-t py-8 text-sm"
      >
        <Link href={TAG_URL} className={LINK}>
          Tags
        </Link>
        <a href={FEED_URL} className={LINK} data-track="rss_clicked">
          RSS
        </a>
        <a
          href={AUTHOR.github}
          className={LINK}
          data-track="social_link_clicked"
          data-track-platform="GitHub"
          data-track-location="footer"
        >
          GitHub
        </a>
      </nav>
    </Container>
    <BackToTop />
  </footer>
);

export default Footer;
