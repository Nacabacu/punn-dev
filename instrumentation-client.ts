import { WEBSITE_URL } from '@/const';
import { startAnalytics } from '@/utils/analytics';

// Only the live site counts: not development, preview deployments or local production builds.
if (
  process.env.NODE_ENV === 'production' &&
  window.location.hostname === new URL(WEBSITE_URL).hostname
) {
  startAnalytics().catch((error) => console.error('Analytics failed to start', error));
}
