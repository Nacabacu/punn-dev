import type { Metadata } from 'next';

import Footer from '@/components/footer';
import Navbar from '@/components/navbar';
import NotFoundTemplate from '@/components/notFoundTemplate';
import SkipLink from '@/components/skipLink';
import { BLOGS_URL, HOME_URL } from '@/const';

export const metadata: Metadata = { title: 'Page not found' };

const NotFound = () => (
  <div className="flex min-h-dvh flex-col">
    <SkipLink />
    <Navbar />
    <main id="content" className="flex grow flex-col">
      <NotFoundTemplate
        message="This page doesn't exist."
        links={[
          { url: BLOGS_URL, label: 'Browse all posts' },
          { url: HOME_URL, label: 'Back home' },
        ]}
      />
    </main>
    <Footer />
  </div>
);

export default NotFound;
