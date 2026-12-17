import type { Book } from '../../features/books/types/book.types'

// books = array berisi object Book, untuk pengganti database
// Book[] artinya daftar yang isinya harus berbentuk book
export const books: Book[] = [
  { id: 1, title: 'Laskar Pelangi', author: 'Andrea Hirata', year: 2005 },
  { id: 2, title: 'Bumi Manusia', author: 'Pramoedya Anantaa Toer', year: 1980 },
  { id: 3, title: 'Negeri 5 Menara', author: 'Ahmad Fuadi', year: 2009 },
  { id: 4, title: 'Cantik Itu Luka', author: 'Eka Kurniawan', year: 2002 },
  { id: 5, title: 'Ronggeng Dukuh Paruk', author: 'Ahmad Tohari', year: 1982 },
]
