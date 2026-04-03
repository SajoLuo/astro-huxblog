# Astro HuxBlog

A clean, modern blog theme for [Astro](https://astro.build/), inspired by the classic [HuxBlog](https://github.com/Huxpro/huxpro.github.io) design. Rebuilt from scratch with Astro 6 and Tailwind CSS v4.

## Features

- **Static Generation** — Zero client-side JavaScript by default, blazing fast
- **Responsive** — Looks great on mobile, tablet, and 4K displays
- **Table of Contents** — Auto-generated side catalog with scroll spy
- **Tag System** — Tag cloud page with posts grouped by tag
- **Comments** — Giscus integration (GitHub Discussions)
- **RSS Feed** — Built-in RSS via `@astrojs/rss`
- **Anchor Links** — Hover over headings to get shareable links
- **Inter Font** — Optimized for crisp rendering on all screens
- **Dark Header** — Full-width hero headers with background images
- **Pagination** — Configurable page size
- **SEO** — Meta tags, canonical URLs, semantic HTML

## Quick Start

```bash
# Clone the repo
git clone https://github.com/SajoLuo/astro-huxblog.git my-blog
cd my-blog

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open `http://localhost:4321` to see your blog.

## Customization

### Site Config

Edit `src/config.ts` to set your blog title, description, social links, avatar, and friends list.

### Adding Posts

Create a `.md` file in `src/content/posts/`:

```yaml
---
title: "My Post Title"
subtitle: "Optional subtitle"
date: 2024-01-01
author: Your Name
headerImg: "https://example.com/image.jpg"  # optional
catalog: true    # optional, enables table of contents
tags:
  - tag1
  - tag2
---

Your markdown content here...
```

### Comments

1. Install [Giscus](https://github.com/apps/giscus) on your repo
2. Get your config at [giscus.app](https://giscus.app)
3. Update `src/components/Giscus.astro` with your repo-id and category-id

### Styling

- Global styles: `src/styles/global.css`
- Theme colors: Edit the `@theme` block in `global.css`
- Components: Individual `.astro` files in `src/components/`

## Deployment

### Cloudflare Pages (Recommended)

1. Push to GitHub
2. Connect to [Cloudflare Pages](https://pages.cloudflare.com/)
3. Build command: `npm run build`
4. Output directory: `dist`

### Other Platforms

Works with any static hosting: Vercel, Netlify, GitHub Pages, etc.

```bash
npm run build    # outputs to dist/
npm run preview  # preview locally
```

## Project Structure

```
src/
├── components/        # Nav, Header, Footer, Sidebar, Giscus, etc.
├── content/posts/     # Markdown blog posts
├── layouts/           # BaseLayout, PageLayout, PostLayout
├── pages/             # Routes: index, about, tags, posts, RSS, 404
├── styles/global.css  # Tailwind + prose styles
├── config.ts          # Site configuration
└── content.config.ts  # Content collection schema
```

## Tech Stack

- [Astro 6](https://astro.build/) — Static site generator
- [Tailwind CSS v4](https://tailwindcss.com/) — Utility-first CSS
- [Inter](https://rsms.me/inter/) — UI font optimized for screens
- [Lora](https://fonts.google.com/specimen/Lora) — Serif font for post metadata
- [Giscus](https://giscus.app/) — Comments via GitHub Discussions
- [rehype-autolink-headings](https://github.com/rehypejs/rehype-autolink-headings) — Anchor links on headings

## Credits

- Original design by [Huxpro](https://github.com/Huxpro/huxpro.github.io)
- Built with [Astro](https://astro.build/)
- Created by [Sajo Luo](https://github.com/SajoLuo)

## License

[MIT](./LICENSE)
