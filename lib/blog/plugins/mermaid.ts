import type { Code, Root } from 'mdast';
import { visit } from 'unist-util-visit';

import MermaidDiagram from '@/components/blog/mermaidDiagram';

import { definePlugin } from '../plugin';

const MERMAID_ELEMENT = 'mermaid-diagram';

/** Turns ```mermaid fences into a <mermaid-diagram chart="..."> element before code highlighting sees them. */
const remarkMermaid = () => (tree: Root) => {
  visit(tree, 'code', (node: Code) => {
    if (node.lang !== 'mermaid') return;
    node.data = {
      ...node.data,
      hName: MERMAID_ELEMENT,
      hProperties: { chart: node.value },
      hChildren: [],
    };
  });
};

export const mermaidPlugin = definePlugin({
  name: 'mermaid',
  remarkPlugins: [remarkMermaid],
  components: { [MERMAID_ELEMENT]: MermaidDiagram },
});
