import rehypeSlug from 'rehype-slug';

import Heading, { type HeadingProps } from '@/components/blog/heading';

import { definePlugin } from '../plugin';

type Props = Omit<HeadingProps, 'as'>;

/** Adds ids to headings and renders them with a hover "#" anchor link. */
export const headingsPlugin = definePlugin({
  name: 'headings',
  rehypePlugins: [rehypeSlug],
  components: {
    h2: (props: Props) => <Heading as="h2" {...props} />,
    h3: (props: Props) => <Heading as="h3" {...props} />,
    h4: (props: Props) => <Heading as="h4" {...props} />,
  },
});
