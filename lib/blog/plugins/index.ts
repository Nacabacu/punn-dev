import type { MarkdownPlugin } from '../plugin';
import { codePlugin } from './code';
import { gfmPlugin } from './gfm';
import { headingsPlugin } from './headings';
import { imagePlugin } from './image';
import { linksPlugin } from './links';
import { mermaidPlugin } from './mermaid';

/**
 * Order matters: remark plugins run top to bottom, then rehype plugins top to bottom.
 * `mermaid` must come before `code` so diagrams are not syntax-highlighted.
 */
export const defaultPlugins: MarkdownPlugin[] = [
  gfmPlugin,
  mermaidPlugin,
  headingsPlugin,
  imagePlugin,
  linksPlugin,
  codePlugin,
];

export { codePlugin, gfmPlugin, headingsPlugin, imagePlugin, linksPlugin, mermaidPlugin };
