import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogHeader, PostList } from "@/components/blog";
import { categories, getAllPosts, getCategory } from "@/lib/blog";

type Props = { params: Promise<{ category: string }> };

// Only the three categories exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  return {
    title: category ? `${category.label} · Blog · Pragya` : "Blog · Pragya",
    description: category?.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  if (!getCategory(slug)) notFound();

  const posts = (await getAllPosts()).filter((post) => post.category === slug);

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:px-10 lg:py-24">
      <BlogHeader active={slug} />
      <PostList posts={posts} />
    </div>
  );
}
