import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getBooks, getBook } from '../services/book.service';

export function useBooks(page: number, limit: number) {
  return useQuery({
    queryKey: ['books', { page, limit }],
    queryFn: () => getBooks(page, limit),
    placeholderData: keepPreviousData,
  });
}

export function useBook(id: number) {
  return useQuery({
    queryKey: ['books', 'detail', id],
    queryFn: () => getBook(id),
    enabled: Number.isInteger(id),
    retry: false,
  });
}
