import type { Metadata } from 'next';

import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import NotFoundTemplate from '@/components/notFoundTemplate';
import SkipLink from '@/components/skipLink';

export const metadata: Metadata = { title: 'Page not found' };

/** Unknown URLs render here, outside the (client) layout, so this page brings its own chrome. */
const NotFound = () => (
  <div className="flex min-h-dvh flex-col">
    <SkipLink />
    <Navbar />
    <main id="content" className="flex grow flex-col">
      <NotFoundTemplate />
    </main>
    <Footer />
  </div>
);

export default NotFound;
