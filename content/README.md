# Content

Everything the site shows lives in this folder and is read at build time. There is no CMS.

## Posts

One markdown file per post: `content/posts/<slug>.md`. The file name is the URL: `/blog/<slug>`.

```md
---
title: 'Hello (blog) World!'
ogTitle: 'Hello (blog) World! 👋🏼' # optional, used on the social card image
publishedAt: 2024-06-07T16:43:31.273Z
excerpt: 'Shown in lists, RSS and link previews.' # optional, defaults to the first paragraph
tags: ['Lifestyle', 'Web APIs'] # tag URL is derived: "Web APIs" -> /tag/web-apis
draft: true # optional, drafts only show in `npm run dev`
---

Body in GitHub-flavoured markdown.
```

### Images

Put files in `public/images/blog/<slug>/` and reference them from the root:

```md
![Alt text](/images/blog/my-post/diagram.png 'Optional caption')
```

Local images get their size read at build time and render through `next/image`. An image alone in a
paragraph becomes a `<figure>`; the quoted title becomes its caption.

### Code

Fenced code is highlighted at build time. Add a file name with `title`:

````md
```ts title="worker.ts"
onconnect = (e) => {};
```
````

### Mermaid

````md
```mermaid
sequenceDiagram
  Client->>Server: Request
```
````

## Projects

`content/projects.json` lists every project card, in order, with images under
`public/images/projects/`. `"visibility"` decides the section:

- `"public"`: needs `url` and `githubUrl`; the card links to both. Set `"isThisSite": true` on
  this site's own card: "visiting" it opens a joke dialog instead of reloading the page.
- `"private"`: name, description and image only; the card has no links.

`{theme}` in an image path is replaced with `light` or `dark`, for screenshots taken in both themes,
e.g. `/images/projects/yakuta/card-{theme}.jpg`.

## Adding a markdown feature

Rendering is a small plugin pipeline (`lib/blog`). A plugin can add remark plugins (markdown AST),
rehype plugins (HTML AST) and React components for any element, including custom elements it emits.

```ts
// lib/blog/plugins/callout.ts
export const calloutPlugin = definePlugin({
  name: 'callout',
  remarkPlugins: [remarkCallout], // e.g. turn "> [!NOTE]" into <callout-box type="note">
  components: { 'callout-box': Callout },
});
```

Then register it in `lib/blog/plugins/index.ts`. Order matters: remark plugins run top to bottom,
then rehype plugins top to bottom.
