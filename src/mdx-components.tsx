import type { MDXComponents } from "mdx/types";
import Link from "next/link";

// How Markdown in blog posts (content/blog/*.mdx) is styled.
const components = {
  h1: (props) => (
    <h2 className="mt-12 text-3xl font-bold tracking-tight text-[#F5F2F0]" {...props} />
  ),
  h2: (props) => (
    <h2 className="mt-12 text-2xl font-semibold tracking-tight text-[#F5F2F0]" {...props} />
  ),
  h3: (props) => (
    <h3 className="mt-8 text-xl font-semibold text-[#F5F2F0]" {...props} />
  ),
  p: (props) => <p className="mt-5 leading-8 text-[#C9C4C6]" {...props} />,
  a: ({ href = "", ...props }) =>
    href.startsWith("/") ? (
      <Link
        href={href}
        className="text-[#F5F2F0] underline decoration-[#93032E] underline-offset-4 hover:text-[#93032E]"
        {...props}
      />
    ) : (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="text-[#F5F2F0] underline decoration-[#93032E] underline-offset-4 hover:text-[#93032E]"
        {...props}
      />
    ),
  ul: (props) => (
    <ul className="mt-5 list-disc space-y-2 pl-6 leading-8 text-[#C9C4C6] marker:text-[#93032E]" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-5 list-decimal space-y-2 pl-6 leading-8 text-[#C9C4C6] marker:text-[#A6A0A2]" {...props} />
  ),
  strong: (props) => <strong className="font-semibold text-[#F5F2F0]" {...props} />,
  blockquote: (props) => (
    <blockquote className="mt-6 border-l-2 border-[#93032E] pl-5 italic text-[#A6A0A2]" {...props} />
  ),
  hr: () => <hr className="my-10 border-[#2a2a2a]" />,
  code: (props) => (
    <code className="rounded bg-[#222] px-1.5 py-0.5 font-mono text-[0.9em] text-[#F5F2F0]" {...props} />
  ),
  pre: (props) => (
    <pre
      className="mt-6 overflow-x-auto rounded-xl border border-[#2a2a2a] bg-[#101010] p-4 text-sm leading-6 [&>code]:bg-transparent [&>code]:p-0"
      {...props}
    />
  ),
  img: ({ alt = "", ...props }) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img alt={alt} className="mt-6 w-full rounded-xl" {...props} />
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
