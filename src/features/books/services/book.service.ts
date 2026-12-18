import { api } from '../../../services/http/axiosInstance';
import type { IResponseEntity } from '../../../types/api.types';
import type { Book } from '../types/book.types';

export async function getBooks(page: number, limit: number): Promise<IResponseEntity<Book[]>> {
  const response = await api.get<IResponseEntity<Book[]>>('/books', {
    params: { page, limit },
  });
  return response.data;
}
