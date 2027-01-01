import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { BookCover } from "@/components/book-cover";
import { books, type Book } from "@/data/books";

export const metadata: Metadata = {
  title: "Books · Pragya",
  description: "Books Pragya has read and recommends.",
};

export default function BooksPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16 sm:px-10 lg:py-24">
      <header>
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-[#A6A0A2]">
          Bookshelf
        </p>
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Books</h1>
        <p className="mt-4 max-w-xl text-lg text-pretty text-[#A6A0A2]">
          Books I&apos;ve read so far and would recommend.
        </p>
      </header>

      {books.length === 0 ? (
        <p className="mt-12 rounded-2xl border border-dashed border-[#2e2e2e] px-6 py-12 text-center text-[#A6A0A2]">
          Nothing here yet. Check back soon.
        </p>
      ) : (
        <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 border-t border-[#262626] pt-12 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-12">
          {books.map((book) => (
            <li key={`${book.title}-${book.author}`} className="group relative min-w-0">
              <BookCard book={book} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function BookCard({ book }: { book: Book }) {
  return (
    <>
      <BookCover book={book} />

      <h2 className="mt-4 flex items-start justify-between gap-2 font-semibold leading-snug tracking-tight">
        {book.href ? (
          <>
            {/* The ::after makes the whole card clickable */}
            <a
              href={book.href}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-0 break-words after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-[#F5F2F0]"
            >
              {book.title}
            </a>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0 text-[#A6A0A2] transition-colors group-hover:text-[#F5F2F0]"
            />
          </>
        ) : (
          <span className="min-w-0 break-words">{book.title}</span>
        )}
      </h2>

      <p className="mt-1 text-sm text-[#A6A0A2]">{book.author}</p>
      {book.year && <p className="mt-1 font-mono text-xs text-[#A6A0A2]">{book.year}</p>}
      {book.note && (
        <p className="mt-3 text-sm leading-6 text-pretty text-[#F5F2F0]">{book.note}</p>
      )}
    </>
  );
}
