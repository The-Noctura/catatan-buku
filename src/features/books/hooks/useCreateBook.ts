import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createBook } from '../services/book.service';

export function useCreateBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBook,
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
}
