import Link from 'next/link';

import { AUTHOR, FEED_URL, TAG_URL } from '@/const';

import BackToTop from './backToTop';
import Container from './container';

const Footer = () => (
  <footer className="mt-20">
    <Container className="border-border text-muted flex flex-col gap-3 border-t py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
      <span>
        © {new Date().getFullYear()} {AUTHOR.name}
      </span>
      <nav className="flex gap-5">
        <Link href={TAG_URL} className="hover:text-fg transition-colors">
          Tags
        </Link>
        <a href={FEED_URL} className="hover:text-fg transition-colors">
          RSS
        </a>
        <a href={AUTHOR.github} className="hover:text-fg transition-colors">
          GitHub
        </a>
      </nav>
    </Container>
    <BackToTop />
  </footer>
);

export default Footer;
