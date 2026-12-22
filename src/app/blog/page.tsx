import type { Metadata } from "next";

import { BlogHeader, PostList } from "@/components/blog";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog · Pragya",
  description: "Writings on tech, life, and what's happening around the world.",
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:px-10 lg:py-24">
      <BlogHeader />
      <PostList posts={posts} />
    </div>
  );
}
