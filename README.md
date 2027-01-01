# Pragya's Portfolio

Personal portfolio and blog of Pragya, a Computer Science student and full-stack developer.

**Live site:** https://portfolio-pragyarays.vercel.app

## Pages

- **Home** (`/`) – intro and photo collage
- **Blog** (`/blog`) – posts sorted by date, with technical, personal and world categories
- **Books** (`/books`) – books I have read and recommend
- **Contact** (`/contact`) – ways to hire me, work together or send a DM

## Built with

- [Next.js](https://nextjs.org) and React
- TypeScript
- Tailwind CSS and shadcn/ui
- MDX for blog posts

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Write a blog post

Add a file to `content/blog`. The file name becomes the link, so `my-first-post.mdx` lives at `/blog/my-first-post`. Start it with:

```mdx
export const metadata = {
  title: "My first post",
  date: "2026-12-29",
  category: "tech", // tech, personal or world
  excerpt: "One line shown in the list.",
};
```

Then write normal Markdown underneath.

## Add a book

Add an entry to the list in `src/data/books.ts`. Only the title and author are required; the cover is found from the ISBN.

## Project structure

- `src/app` – pages and routes
- `src/components` – UI components
- `src/data` – site details, homepage, books and contact page content
- `src/lib` – blog loading and helpers
- `content/blog` – blog posts in MDX
