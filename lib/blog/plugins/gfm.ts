import remarkGfm from 'remark-gfm';

import { definePlugin } from '../plugin';

/** Tables, strikethrough, task lists and autolinks. */
export const gfmPlugin = definePlugin({
  name: 'gfm',
  remarkPlugins: [remarkGfm],
});
