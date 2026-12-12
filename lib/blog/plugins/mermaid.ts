import type { Code, Root, RootContent } from 'mdast';
import type { Node } from 'unist';
import { visit } from 'unist-util-visit';

import MermaidDiagram from '@/components/blog/mermaidDiagram';

import { definePlugin } from '../plugin';

const MERMAID_ELEMENT = 'mermaid-diagram';

/** Plain text of an mdast node (text and inline code), e.g. a heading's words. */
const textOf = (node: Node): string =>
  'value' in node && typeof node.value === 'string'
    ? node.value
    : 'children' in node && Array.isArray(node.children)
      ? (node.children as Node[]).map(textOf).join('')
      : '';

/**
 * Replaces ```mermaid fences with a custom node that becomes <mermaid-diagram chart="..." label="...">.
 * The label is the fence's `title="..."` meta, else the nearest heading above it, so screen readers
 * hear what the diagram is about. The node is swapped out rather than re-tagged because
 * remark-rehype always wraps `code` in <pre>.
 */
const remarkMermaid = () => (tree: Root) => {
  let lastHeading = '';
  visit(tree, (node, index, parent) => {
    if (node.type === 'heading') {
      lastHeading = textOf(node);
      return;
    }
    if (node.type !== 'code' || !parent || index === undefined) return;
    const code = node as Code;
    if (code.lang !== 'mermaid') return;
    const title = code.meta?.match(/title=(?:"([^"]*)"|'([^']*)')/);
    const label = title?.[1] ?? title?.[2] ?? lastHeading;
    parent.children[index] = {
      type: 'mermaid',
      data: { hName: MERMAID_ELEMENT, hProperties: { chart: code.value, label }, hChildren: [] },
    } as unknown as RootContent;
  });
};

export const mermaidPlugin = definePlugin({
  name: 'mermaid',
  remarkPlugins: [remarkMermaid],
  components: { [MERMAID_ELEMENT]: MermaidDiagram },
});
