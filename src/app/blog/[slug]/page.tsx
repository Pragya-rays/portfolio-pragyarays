import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { CategoryTag } from "@/components/blog";
import { formatDate, getCategory, getPostSlugs, loadPost } from "@/lib/blog";

type Props = { params: Promise<{ slug: string }> };

// Every post is built ahead of time; unknown slugs are a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const loaded = await loadPost((await params).slug);
  if (!loaded) return {};
  return {
    title: `${loaded.post.title} · Pragya`,
    description: loaded.post.excerpt,
  };
}

export default async function PostPage({ params }: Props) {
  const loaded = await loadPost((await params).slug);
  if (!loaded) notFound();

  const { post, Content } = loaded;
  const category = getCategory(post.category);

  return (
    <article className="mx-auto max-w-2xl px-6 py-16 sm:px-10 lg:py-24">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A6A0A2] transition-colors hover:text-[#F5F2F0]"
      >
        <ArrowLeft className="size-3.5" />
        All posts
      </Link>

      <header className="mt-10 border-b border-[#262626] pb-10">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#A6A0A2]">
          <CategoryTag slug={post.category} />
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingMinutes} min read</span>
        </div>
        <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl">
          {post.title}
        </h1>
        <p className="mt-4 text-lg text-[#A6A0A2]">{post.excerpt}</p>
      </header>

      <div className="pb-6">
        <Content />
      </div>

      <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#262626] pt-8 text-sm">
        <Link href="/blog" className="text-[#A6A0A2] transition-colors hover:text-[#F5F2F0]">
          ← Back to all posts
        </Link>
        {category && (
          <Link
            href={`/blog/category/${category.slug}`}
            className="text-[#F5F2F0] underline decoration-[#93032E] underline-offset-8 transition-colors hover:text-[#93032E]"
          >
            More in {category.label} →
          </Link>
        )}
      </footer>
    </article>
  );
}
