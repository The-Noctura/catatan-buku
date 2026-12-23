import { delay, http, HttpResponse } from 'msw';
import type { IResponseEntity } from '../../types/api.types';
import type { Book, BookPayLoad } from '../../features/books/types/book.types';
import { forcedErrorResponse } from '../demo/forcedError';
import { books } from '../data/book';

export const booksHandlers = [
  // http.get = aturaan untuk mengambil daftar buku
  // daftar buku per halaman
  http.get('*/books', async ({ request }) => {
    await delay(600);

    const gagalDemo = forcedErrorResponse();
    if (gagalDemo) return gagalDemo;

    // searchParams = isi alamat setelah tanda ?, misalnya ?page=2&limit=10
    const params = new URL(request.url).searchParams;
    const page = Math.max(1, Number(params.get('page')) || 1);
    const limit = Math.max(1, Number(params.get('limit')) || 10);

    const awal = (page - 1) * limit;
    const isiHalaman = books.slice(awal, awal + limit);

    const response: IResponseEntity<Book[]> = {
      code: 200,
      status: true,
      message: 'Berhasil',
      data: isiHalaman,
      meta: {
        totalPages: Math.ceil(books.length / limit),
        totalData: books.length,
        totalDataPerPage: isiHalaman.length,
        page,
        limit,
      },
    };
    return HttpResponse.json(response);
  }),

  // detail satu buku
  http.get('*/books/:id', async ({ params }) => {
    await delay(300);

    const gagalDemo = forcedErrorResponse();
    if (gagalDemo) return gagalDemo;

    // params.id = teks dari alamat diubah ke angka agar bisa dibandingkan
    const id = Number(params.id);

    // find = ambil buku pertama yang id-nya sama
    // item = sebutan untuk tiap buku yang sedang diperiksa
    const book = books.find((item) => item.id === id);

    // !book =  bukunya tidak ketemu
    if (!book) {
      const gagal: IResponseEntity<never> = {
        code: 400,
        status: false,
        message: 'Buku tidak ditemukan',
      };
      return HttpResponse.json(gagal, { status: 404 });
    }

    const response: IResponseEntity<Book> = {
      code: 200,
      status: true,
      message: 'Berhasil',
      data: book,
    };
    return HttpResponse.json(response);
  }),

  // Tambah Buku
  http.post<never, BookPayLoad>('*/books', async ({ request }) => {
    await delay(1000);

    const gagalDemo = forcedErrorResponse();
    if (gagalDemo) return gagalDemo;

    const body = await request.json();

    const bukuBaru: Book = { ...body, id: books.length + 1 };
    books.push(bukuBaru);

    const response: IResponseEntity<Book> = {
      code: 201,
      status: true,
      message: 'Buku berhasil ditambahkan',
      data: bukuBaru,
    };
    return HttpResponse.json(response, { status: 201 });
  }),

  // Ubah buku
  http.put<{ id: string }, BookPayLoad>('*/books/:id', async ({ request, params }) => {
    await delay(1000);

    const gagalDemo = forcedErrorResponse();
    if (gagalDemo) return gagalDemo;

    const id = Number(params.id);
    const index = books.findIndex((item) => item.id === id);

    // -1 = buku tidak ketemu
    if (index === -1) {
      const gagal: IResponseEntity<never> = {
        code: 404,
        status: false,
        message: 'Buku tidak ditemukan',
      };
      return HttpResponse.json(gagal, { status: 404 });
    }

    const body = await request.json();
    // id ditulis terakhir supaya tidak tertimpa isi body
    books[index] = { ...body, id };

    const response: IResponseEntity<Book> = {
      code: 200,
      status: true,
      message: 'Buku berhasil diubah',
      data: books[index],
    };
    return HttpResponse.json(response);
  }),
];
