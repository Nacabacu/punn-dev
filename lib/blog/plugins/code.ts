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

/**
 * Theme colours that fall short of WCAG AA (4.5:1), or clash with the page, swapped per theme:
 * - github-light: the white background becomes a tint of the page surface; comments darken to stay AA on it.
 * - one-dark-pro: comments (3.7:1) and red tokens (4.4:1) lighten to pass AA on #282c34.
 */
const CODE_COLOR_REPLACEMENTS = {
  'github-light': { '#fff': '#f4f7f7', '#ffffff': '#f4f7f7', '#6a737d': '#57606a' },
  'one-dark-pro': { '#7f848e': '#9da3ae', '#e06c75': '#ec8a92' },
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
        colorReplacements: CODE_COLOR_REPLACEMENTS,
        fallbackLanguage: 'text',
        parseMetaString,
        transformers: [metaAttributes],
      },
    ],
  ],
  components: { pre: CodeBlock },
});
