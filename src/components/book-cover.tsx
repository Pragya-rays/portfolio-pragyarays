"use client";

import Image from "next/image";
import { useState } from "react";

import type { Book } from "@/data/books";

function coverUrl({ cover, isbn }: Book): string | undefined {
  if (cover) return cover;
  if (!isbn) return undefined;
  // default=false returns a 404 instead of a blank image when there's no cover
  return `https://covers.openlibrary.org/b/isbn/${isbn.replace(/[^0-9Xx]/g, "")}-L.jpg?default=false`;
}

/** The book's cover, or its title and author on a plain cover if there's no image. */
export function BookCover({ book }: { book: Book }) {
  const [failed, setFailed] = useState(false);
  const src = coverUrl(book);

  return (
    <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-[#2e2e2e] bg-[#1b1b1b] transition-colors group-hover:border-[#93032E]">
      {src && !failed ? (
        <Image
          // Catches images that failed before React attached onError
          ref={(img) => {
            if (img?.complete && img.naturalWidth === 0) setFailed(true);
          }}
          src={src}
          alt=""
          fill
          unoptimized
          onError={() => setFailed(true)}
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full flex-col justify-between border-l-4 border-[#93032E] p-4"
        >
          <span className="line-clamp-5 text-lg font-semibold leading-tight tracking-tight break-words">
            {book.title}
          </span>
          <span className="line-clamp-2 font-mono text-[11px] uppercase tracking-wider text-[#A6A0A2]">
            {book.author}
          </span>
        </div>
      )}
    </div>
  );
}
