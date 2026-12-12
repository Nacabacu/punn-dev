import type { Code, Root, RootContent } from 'mdast';
import { visit } from 'unist-util-visit';

import MermaidDiagram from '@/components/blog/mermaidDiagram';

import { definePlugin } from '../plugin';

const MERMAID_ELEMENT = 'mermaid-diagram';

/**
 * Replaces ```mermaid fences with a custom node that becomes <mermaid-diagram chart="...">.
 * The node is swapped out rather than re-tagged because remark-rehype always wraps `code` in <pre>.
 */
const remarkMermaid = () => (tree: Root) => {
  visit(tree, 'code', (node: Code, index, parent) => {
    if (node.lang !== 'mermaid' || !parent || index === undefined) return;
    parent.children[index] = {
      type: 'mermaid',
      data: { hName: MERMAID_ELEMENT, hProperties: { chart: node.value }, hChildren: [] },
    } as unknown as RootContent;
  });
};

export const mermaidPlugin = definePlugin({
  name: 'mermaid',
  remarkPlugins: [remarkMermaid],
  components: { [MERMAID_ELEMENT]: MermaidDiagram },
});
