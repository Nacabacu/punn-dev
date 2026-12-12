import SmartLink from '@/components/blog/smartLink';

import { definePlugin } from '../plugin';

/** Internal links use next/link; external links open in a new tab. */
export const linksPlugin = definePlugin({
  name: 'links',
  components: { a: SmartLink },
});
