import type { PostHog } from 'posthog-js';

import { POSTHOG } from '@/const';

const TRACK_PREFIX = 'track';

/**
 * Sends a named event when an element with `data-track="event_name"` is clicked. Other `data-track-*`
 * attributes become its properties: `data-track-platform="GitHub"` is sent as `platform: 'GitHub'`.
 * Attributes work from server components, so a tracked link needs no client code of its own.
 */
const trackNamedClicks = (posthog: PostHog) => {
  document.addEventListener(
    'click',
    ({ target }) => {
      const element =
        target instanceof Element && target.closest<HTMLElement | SVGElement>('[data-track]');
      if (!element) return;

      const { track: event, ...data } = element.dataset;
      if (!event) return;

      const properties = Object.fromEntries(
        Object.entries(data)
          .filter(([key]) => key.startsWith(TRACK_PREFIX))
          .map(([key, value]) => [key.slice(TRACK_PREFIX.length).toLowerCase(), value]),
      );
      posthog.capture(event, properties);
    },
    // Capture phase: runs before a handler that stops propagation or removes the element.
    { capture: true },
  );
};

/**
 * PostHog in cookieless mode: nothing is stored on the visitor's device, so no consent popup.
 * Never call `identify()` or send personal data in an event; that would undo it.
 * Page views, scroll depth, time on page and unnamed clicks are captured automatically.
 */
export const startAnalytics = async () => {
  const { default: posthog } = await import('posthog-js');

  posthog.init(POSTHOG.token, {
    api_host: POSTHOG.host,
    defaults: '2026-08-30',
    cookieless_mode: 'always',
    person_profiles: 'never',
    disable_session_recording: true,
  });
  trackNamedClicks(posthog);
};
