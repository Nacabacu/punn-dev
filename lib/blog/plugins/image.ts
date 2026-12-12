import fs from 'node:fs';
import path from 'node:path';

import type { Element, ElementContent, Root } from 'hast';
import { imageSize } from 'image-size';
import { visit } from 'unist-util-visit';

import BlogImage from '@/components/blog/blogImage';

import { definePlugin } from '../plugin';

const PUBLIC_DIR = path.join(process.cwd(), 'public');

const isBlank = (node: ElementContent) => node.type === 'text' && !node.value.trim();

/** Reads intrinsic size for images under /public so next/image can avoid layout shift. */
const resolveSize = (src: string) => {
  if (!src.startsWith('/')) return undefined;
  const file = path.join(PUBLIC_DIR, decodeURIComponent(src));
  if (!file.startsWith(PUBLIC_DIR) || !fs.existsSync(file)) return undefined;
  try {
    const { width, height } = imageSize(fs.readFileSync(file));
    return width && height ? { width, height } : undefined;
  } catch {
    return undefined;
  }
};

/**
 * - adds width/height to local images
 * - a paragraph holding only an image becomes <figure>, with the markdown title as <figcaption>:
 *   ![Alt text](/images/blog/my-post/diagram.png "Caption")
 */
const rehypeImages = () => (tree: Root) => {
  visit(tree, 'element', (node: Element) => {
    if (node.tagName !== 'img') return;
    const size = resolveSize(String(node.properties.src ?? ''));
    if (size) Object.assign(node.properties, size);
  });

  visit(tree, 'element', (node: Element, index, parent) => {
    if (node.tagName !== 'p' || !parent || index === undefined) return;
    const children = node.children.filter((child) => !isBlank(child));
    const [img] = children;
    if (children.length !== 1 || img.type !== 'element' || img.tagName !== 'img') return;

    const caption = img.properties.title ? String(img.properties.title) : undefined;
    delete img.properties.title;
    const figure: Element = {
      type: 'element',
      tagName: 'figure',
      properties: {},
      children: caption
        ? [
            img,
            {
              type: 'element',
              tagName: 'figcaption',
              properties: {},
              children: [{ type: 'text', value: caption }],
            },
          ]
        : [img],
    };
    parent.children[index] = figure;
  });
};

export const imagePlugin = definePlugin({
  name: 'image',
  rehypePlugins: [rehypeImages],
  components: { img: BlogImage },
});
