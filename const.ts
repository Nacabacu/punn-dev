export const HOME_URL = '/';
export const BLOG_URL = '/blog';
export const BLOGS_URL = '/blogs';
export const TAG_URL = '/tag';
export const PROJECTS_URL = '/projects';
export const FEED_URL = '/feed.xml';
export const WEBSITE_URL =
  process.env.NODE_ENV === 'development' ? 'http://localhost:3000' : 'https://punn.dev';
export const DEFAULT_OG_IMAGE = `${WEBSITE_URL}/api/og`;

/** Public values: the token can only send events, and it ships in the browser bundle. */
export const POSTHOG = {
  token: 'phc_BeN3svjNNe3cbTLJxXXfjPKM7YbX9HvErvGB3S9exwC3',
  host: 'https://eu.i.posthog.com',
};

export const AUTHOR = {
  name: 'Punn Nararatwong',
  role: 'a full stack developer',
  bio: 'I write about web development and the tools I use, plus whatever else interests me at the moment.',
  github: 'https://github.com/Nacabacu',
  instagram: 'https://www.instagram.com/p.nacabacu',
  linkedin: 'https://th.linkedin.com/in/punn-nararatwong-4a7b5814a',
  email: 'punn.nara@gmail.com',
};
