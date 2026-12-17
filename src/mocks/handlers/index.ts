import { authHandlers } from './auth.handlers'
import { booksHandlers } from './book.handlers'

// handlers = gabungan semua aturan mock
// ... = mengeluarkan isi array supaya keduanya jadi satu daftar
export const handlers = [...authHandlers, ...booksHandlers]
