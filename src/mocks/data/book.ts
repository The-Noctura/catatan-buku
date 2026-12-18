import type { Book } from '../../features/books/types/book.types';

export const books: Book[] = [
  { id: 1, title: 'Laskar Pelangi', author: 'Andrea Hirata', year: 2005 },
  { id: 2, title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', year: 1980 },
  { id: 3, title: 'Negeri 5 Menara', author: 'Ahmad Fuadi', year: 2009 },

  ...Array.from({ length: 20 }, (_, index) => ({
    id: index + 4,
    title: `Buku contoh ${index + 1}`,
    author: `Penulis ${index + 1}`,
    year: 2000 + index,
  })),
];
