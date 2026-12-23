import { api } from '../../../services/http/axiosInstance';
import type { IResponseEntity } from '../../../types/api.types';
import type { Book, BookPayLoad } from '../types/book.types';

export async function getBooks(page: number, limit: number): Promise<IResponseEntity<Book[]>> {
  const response = await api.get<IResponseEntity<Book[]>>('/books', {
    params: { page, limit },
  });
  return response.data;
}

export async function getBook(id: number): Promise<IResponseEntity<Book>> {
  const response = await api.get<IResponseEntity<Book>>(`/books/${id}`);
  return response.data;
}

export async function createBook(payload: BookPayLoad): Promise<IResponseEntity<Book>> {
  const response = await api.post<IResponseEntity<Book>>('/books', payload);
  return response.data;
}

export async function updateBook(id: number, payload: BookPayLoad): Promise<IResponseEntity<Book>> {
  const response = await api.put<IResponseEntity<Book>>(`/books/${id}`, payload);
  return response.data;
}
