/**
 * Same rules Sanity used for tag slugs, so existing `/tag/<slug>` URLs keep working:
 * "OAuth 2.0" -> "oauth-2-0", "Web APIs" -> "web-apis", "Next.js" -> "next-js".
 */
export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
