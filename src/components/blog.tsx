import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { categories, formatDate, getCategory, type Post } from "@/lib/blog";
import { cn } from "@/lib/utils";

/** Page header plus the category tabs. `active` is a category slug, or undefined for "All". */
export function BlogHeader({ active }: { active?: string }) {
  const category = active ? getCategory(active) : undefined;

  return (
    <header>
      <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#A6A0A2]">
        01 / Blog{category ? ` / ${category.short}` : ""}
      </p>

      <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
        {category ? category.label : "Blog"}
      </h1>

      <p className="mt-4 max-w-xl text-lg text-[#A6A0A2]">
        {category
          ? category.description
          : "Notes on tech, life, and what's happening in the world around me."}
      </p>

      <nav aria-label="Blog categories" className="mt-10 flex flex-wrap gap-2">
        <Tab href="/blog" active={!active}>
          All
        </Tab>
        {categories.map((c) => (
          <Tab key={c.slug} href={`/blog/category/${c.slug}`} active={active === c.slug}>
            {c.label}
          </Tab>
        ))}
      </nav>
    </header>
  );
}

function Tab({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        active
          ? "border-[#93032E] bg-[#93032E] text-white"
          : "border-[#2e2e2e] text-[#A6A0A2] hover:border-[#F5F2F0]/50 hover:text-[#F5F2F0]",
      )}
    >
      {children}
    </Link>
  );
}

/** Small category label used on cards and posts. */
export function CategoryTag({ slug }: { slug: string }) {
  const category = getCategory(slug);
  if (!category) return null;
  return (
    <Link
      href={`/blog/category/${category.slug}`}
      className="relative z-10 rounded-full border border-[#93032E]/60 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[#F5F2F0] transition-colors hover:bg-[#93032E]"
    >
      {category.short}
    </Link>
  );
}

export function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return (
      <p className="mt-12 rounded-2xl border border-dashed border-[#2e2e2e] px-6 py-12 text-center text-[#A6A0A2]">
        Nothing here yet. Check back soon.
      </p>
    );
  }

  return (
    <ul className="mt-12 divide-y divide-[#262626] border-y border-[#262626]">
      {posts.map((post) => (
        <li key={post.slug} className="group relative py-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#A6A0A2]">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min read</span>
            <CategoryTag slug={post.category} />
          </div>

          <h2 className="mt-3 flex items-start justify-between gap-6 text-2xl font-semibold tracking-tight text-[#F5F2F0]">
            {/* The ::after makes the whole row clickable */}
            <Link
              href={`/blog/${post.slug}`}
              className="after:absolute after:inset-0 group-hover:text-white"
            >
              {post.title}
            </Link>
            <ArrowUpRight className="mt-1 size-5 shrink-0 text-[#A6A0A2] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#93032E]" />
          </h2>

          <p className="mt-2 max-w-2xl leading-7 text-[#A6A0A2]">{post.excerpt}</p>
        </li>
      ))}
    </ul>
  );
}
