import type { ComponentType } from 'react';
import type { PluggableList } from 'unified';

/**
 * A markdown plugin bundles everything one feature needs:
 * - `remarkPlugins` transform the markdown AST (mdast), e.g. turn ```mermaid fences into a custom node
 * - `rehypePlugins` transform the HTML AST (hast), e.g. syntax highlighting
 * - `components` render hast elements (including custom ones a plugin emits) with React components
 *
 * Plugins run in the order they are registered in `lib/blog/plugins/index.ts`.
 * To add a feature (callouts, embeds, math, ...), write a plugin and add it to that list.
 */
export interface MarkdownPlugin {
  name: string;
  remarkPlugins?: PluggableList;
  rehypePlugins?: PluggableList;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  components?: Record<string, ComponentType<any>>;
}

export const definePlugin = (plugin: MarkdownPlugin): MarkdownPlugin => plugin;
