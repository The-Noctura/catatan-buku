import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateBook } from '../services/book.service';
import type { BookPayLoad } from '../types/book.types';

interface UpdateBookVariables {
  id: number;
  payload: BookPayLoad;
}

export function useUpdateBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: UpdateBookVariables) => updateBook(id, payload),
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ['books'] });
    },
  });
}
