/** First focusable element on every page: jumps keyboard users past the header to `#content`. */
const SkipLink = () => (
  <a
    href="#content"
    className="bg-surface text-fg border-border sr-only rounded-md border px-4 py-2 text-sm font-medium focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
  >
    Skip to content
  </a>
);

export default SkipLink;
