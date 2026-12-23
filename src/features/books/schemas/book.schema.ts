import { z } from 'zod';

export const bookSchema = z.object({
  title: z.string().trim().min(1, 'Judul tidak boleh kosong'),
  author: z.string().trim().min(1, 'Penulis tidak boleh kosong'),
  year: z.number({ error: 'Tahun harus berupa angka' }),
});

export type BookFormValues = z.infer<typeof bookSchema>;
