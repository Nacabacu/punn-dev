import GithubSlugger from 'github-slugger';
import type { Heading, Root } from 'mdast';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import type { Node } from 'unist';
import { visit } from 'unist-util-visit';

export interface OutlineItem {
  id: string;
  text: string;
  depth: 2 | 3;
}

const textOf = (node: Node): string =>
  'value' in node && typeof node.value === 'string'
    ? node.value
    : 'children' in node && Array.isArray(node.children)
      ? (node.children as Node[]).map(textOf).join('')
      : '';

/**
 * The post's sections for an "On this page" list. Mirrors the render pipeline: the top heading
 * level becomes h2 (see `headings` plugin) and ids come from github-slugger, as rehype-slug makes them.
 */
export const getOutline = (markdown: string): OutlineItem[] => {
  const tree = unified().use(remarkParse).parse(markdown) as Root;
  const headings: Heading[] = [];
  visit(tree, 'heading', (node: Heading) => {
    headings.push(node);
  });
  if (headings.length === 0) return [];

  const top = Math.min(...headings.map((heading) => heading.depth));
  const slugger = new GithubSlugger();
  return headings
    .map((heading) => {
      const text = textOf(heading).trim();
      return { id: slugger.slug(text), text, depth: Math.max(2, heading.depth - top + 2) };
    })
    .filter((item): item is OutlineItem => item.depth === 2 || item.depth === 3);
};
