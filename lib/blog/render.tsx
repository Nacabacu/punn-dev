import type { Root } from 'hast';
import { toJsxRuntime, type Components } from 'hast-util-to-jsx-runtime';
import type { ReactNode } from 'react';
import { Fragment, jsx, jsxs } from 'react/jsx-runtime';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';

import type { MarkdownPlugin } from './plugin';
import { defaultPlugins } from './plugins';

const buildPipeline = (plugins: MarkdownPlugin[]) => {
  const processor = unified().use(remarkParse);
  plugins.forEach((plugin) => processor.use(plugin.remarkPlugins ?? []));
  processor.use(remarkRehype);
  plugins.forEach((plugin) => processor.use(plugin.rehypePlugins ?? []));

  const components = Object.assign({}, ...plugins.map((plugin) => plugin.components ?? {}));
  return { processor, components: components as Partial<Components> };
};

const pipelines = new WeakMap<MarkdownPlugin[], ReturnType<typeof buildPipeline>>();

const getPipeline = (plugins: MarkdownPlugin[]) => {
  let pipeline = pipelines.get(plugins);
  if (!pipeline) {
    pipeline = buildPipeline(plugins);
    pipelines.set(plugins, pipeline);
  }
  return pipeline;
};

/** Render a markdown string to React elements (server-side). */
export const renderMarkdown = async (
  markdown: string,
  plugins: MarkdownPlugin[] = defaultPlugins,
): Promise<ReactNode> => {
  const { processor, components } = getPipeline(plugins);
  const tree = (await processor.run(processor.parse(markdown))) as Root;
  return toJsxRuntime(tree, { Fragment, jsx, jsxs, components });
};
