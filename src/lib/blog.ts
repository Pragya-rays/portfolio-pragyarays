import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";

// ── Categories ────────────────────────────────────────────────
// The `slug` is what you write as `category` in a post, and it's
// also the URL: /blog/category/<slug>.

export const categories = [
  {
    slug: "tech",
    label: "What's happening (technical)",
    short: "Tech",
    description: "What I'm building, learning and noticing in tech.",
  },
  {
    slug: "personal",
    label: "Personal",
    short: "Personal",
    description: "Life, lessons and the things I think about.",
  },
  {
    slug: "world",
    label: "What's happening in the world around",
    short: "World",
    description: "Media, news and the world beyond my screen.",
  },
] as const;

export type Category = (typeof categories)[number];
export type CategorySlug = Category["slug"];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

// ── Posts ─────────────────────────────────────────────────────
// Each post is one file in content/blog/<slug>.mdx that starts with:
//
//   export const metadata = {
//     title: "...",
//     date: "2026-12-20",
//     category: "tech",        // tech | personal | world
//     excerpt: "One line shown in the list.",
//   };

export type PostMeta = {
  title: string;
  date: string;
  category: CategorySlug;
  excerpt: string;
};

export type Post = PostMeta & {
  slug: string;
  readingMinutes: number;
};

const POSTS_DIR = path.join(process.cwd(), "content", "blog");

export function getPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

function readingMinutes(slug: string): number {
  const text = fs.readFileSync(path.join(POSTS_DIR, `${slug}.mdx`), "utf8");
  const words = text.replace(/export const metadata[\s\S]*?};/, "").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export async function loadPost(
  slug: string,
): Promise<{ post: Post; Content: ComponentType } | null> {
  if (!getPostSlugs().includes(slug)) return null;

  const mod = await import(`../../content/blog/${slug}.mdx`);
  const meta = mod.metadata as PostMeta | undefined;

  if (!meta?.title || !meta.date || !getCategory(meta.category)) {
    throw new Error(
      `content/blog/${slug}.mdx needs "export const metadata = { title, date, category, excerpt }" ` +
        `with category one of: ${categories.map((c) => c.slug).join(", ")}`,
    );
  }

  return {
    post: { ...meta, slug, readingMinutes: readingMinutes(slug) },
    Content: mod.default,
  };
}

/** All posts, newest first. */
export async function getAllPosts(): Promise<Post[]> {
  const loaded = await Promise.all(getPostSlugs().map(loadPost));
  return loaded
    .filter((entry) => entry !== null)
    .map((entry) => entry.post)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
