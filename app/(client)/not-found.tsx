import type { Metadata } from 'next';

import NotFoundTemplate from '@/components/notFoundTemplate';

export const metadata: Metadata = { title: 'Page not found' };

/** notFound() inside the site (a missing post or tag) renders here; the (client) layout supplies the chrome. */
const NotFound = () => <NotFoundTemplate />;

export default NotFound;
