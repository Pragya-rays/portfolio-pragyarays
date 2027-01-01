// The books shown on /books, in this order.
//
// To add one, copy this into the list below:
//
//   {
//     title: "Book title",
//     author: "Author name",
//     year: 2020,
//     isbn: "9780000000000",
//     note: "One line on why you recommend it.",
//   },
//
// Only `title` and `author` are required. The cover is found from the ISBN
// (the 13-digit number above the barcode). If the wrong cover shows up, or
// none does, put an image in /public/images/books and set `cover` to its
// path, e.g. "/images/books/my-book.jpg".

export type Book = {
  title: string;
  author: string;
  /** Year it was first published */
  year?: number;
  isbn?: string;
  /** Your own cover image, used instead of the ISBN one */
  cover?: string;
  /** Why you recommend it */
  note?: string;
  /** Makes the card clickable, e.g. a Goodreads page */
  href?: string;
};

export const books: Book[] = [];
