import rehypeShiki from '@shikijs/rehype';
import type { ShikiTransformer } from 'shiki';

import CodeBlock from '@/components/blog/codeBlock';

import { definePlugin } from '../plugin';

/** Parses fence meta such as ```ts title="worker.ts" into { title: 'worker.ts' }. */
const parseMetaString = (meta: string) =>
  Object.fromEntries(
    [...meta.matchAll(/(\w+)=(?:"([^"]*)"|'([^']*)'|(\S+))/g)].map(([, key, a, b, c]) => [
      key,
      a ?? b ?? c,
    ]),
  );

const metaAttributes: ShikiTransformer = {
  name: 'meta-attributes',
  pre(node) {
    const title = this.options.meta?.title;
    if (typeof title === 'string') node.properties['data-title'] = title;
    node.properties['data-language'] = this.options.lang;
  },
};

/** Build-time syntax highlighting with light/dark themes; no highlighter shipped to the browser. */
export const codePlugin = definePlugin({
  name: 'code',
  rehypePlugins: [
    [
      rehypeShiki,
      {
        themes: { light: 'github-light', dark: 'one-dark-pro' },
        defaultColor: false,
        fallbackLanguage: 'text',
        parseMetaString,
        transformers: [metaAttributes],
      },
    ],
  ],
  components: { pre: CodeBlock },
});
