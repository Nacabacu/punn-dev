import type { Heading as MdHeading, Root } from 'mdast';
import rehypeSlug from 'rehype-slug';
import { visit } from 'unist-util-visit';

import Heading, { type HeadingProps } from '@/components/blog/heading';

import { definePlugin } from '../plugin';

type Props = Omit<HeadingProps, 'as'>;

/**
 * Posts are written starting at ### (and ####). The page title is the only h1, so the post's
 * top heading level is shifted to h2 and the rest follow, keeping the outline gap-free without
 * editing the markdown files.
 */
const remarkNormalizeHeadings = () => (tree: Root) => {
  let top = 6;
  visit(tree, 'heading', (node: MdHeading) => {
    top = Math.min(top, node.depth);
  });
  const shift = top - 2;
  if (shift <= 0) return;
  visit(tree, 'heading', (node: MdHeading) => {
    node.depth = Math.max(2, node.depth - shift) as MdHeading['depth'];
  });
};

/** Normalizes heading levels, adds ids, and renders headings with a "#" anchor link. */
export const headingsPlugin = definePlugin({
  name: 'headings',
  remarkPlugins: [remarkNormalizeHeadings],
  rehypePlugins: [rehypeSlug],
  components: {
    h2: (props: Props) => <Heading as="h2" {...props} />,
    h3: (props: Props) => <Heading as="h3" {...props} />,
    h4: (props: Props) => <Heading as="h4" {...props} />,
  },
});
