# punn.dev

Personal site and blog of Punn Nararatwong. Next.js 16 (App Router), React 19, Tailwind CSS 4,
deployed on Vercel. Every page is statically generated from files in this repository; there is no CMS.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Writing

Posts are markdown files in `content/posts/`. See [content/README.md](content/README.md) for the
frontmatter, images, code blocks, Mermaid diagrams and how to add a markdown plugin.

## Layout

| Path                  | What                                                                   |
| --------------------- | ---------------------------------------------------------------------- |
| `app/(client)`        | Public pages: home, blog list, post, tags, projects                    |
| `app/api/og/[slug]`   | Per-post social card image                                             |
| `app/api/feed`        | RSS (also served at `/feed.xml`)                                       |
| `lib/blog/content.ts` | Reads posts, tags and projects from `content/`                         |
| `lib/blog/render.tsx` | Markdown → React pipeline (unified)                                    |
| `lib/blog/plugins/`   | Built-in markdown plugins: gfm, mermaid, headings, image, links, code  |
| `components/blog/`    | Components the markdown renders into (code block, mermaid, image, ...) |
| `utils/analytics.ts`  | PostHog in cookieless mode; add `data-track` to an element to name it  |
| `app/globals.css`     | Design tokens (light/dark), article typography, code block styles      |
