# Catatan Buku

Catatan Buku adalah aplikasi web untuk mengelola daftar buku. Aplikasi mendukung login, melihat buku secara paginasi, menambahkan buku, serta mengubah data buku.

Pada mode development, aplikasi menggunakan [Mock Service Worker (MSW)](https://mswjs.io/) sebagai mock API, sehingga dapat dijalankan tanpa backend.

## Fitur

- Login dengan akun uji
- Melihat daftar buku dengan paginasi
- Menambahkan buku baru
- Mengubah data buku
- Validasi formulir judul, penulis, dan tahun
- Tampilan pesan sukses dan error
- Panel simulasi error khusus mode development

## Teknologi

| Teknologi               | Penggunaan                              |
| ----------------------- | --------------------------------------- |
| React 19                | Library antarmuka                       |
| TypeScript              | Bahasa pengembangan                     |
| Vite 8                  | Development server dan build tool       |
| React Router            | Navigasi berbasis hash                  |
| TanStack Query          | Pengambilan dan sinkronisasi data       |
| Zustand                 | Penyimpanan status autentikasi dan demo |
| Axios                   | HTTP client                             |
| Ant Design dan MUI      | Komponen antarmuka                      |
| React Data Grid         | Tabel daftar buku                       |
| React Hook Form dan Zod | Formulir dan validasi                   |
| Tailwind CSS            | Utility CSS                             |
| MSW                     | Mock API pada mode development          |

## Persyaratan

- Node.js
- npm

## Instalasi

```bash
npm install
```

## Menjalankan Aplikasi

```bash
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Akun Uji

Akun berikut tersedia pada mock login:

| Field    | Nilai            |
| -------- | ---------------- |
| Email    | `uji@contoh.com` |
| Password | `rahasia123`     |

Status login disimpan di Zustand dan bersifat in-memory. Logout atau pemuatan ulang halaman akan mengembalikan status login ke belum login.

## Skrip

| Perintah               | Fungsi                                           |
| ---------------------- | ------------------------------------------------ |
| `npm run dev`          | Menjalankan development server                   |
| `npm run build`        | Mengecek TypeScript dan membuat production build |
| `npm run preview`      | Menampilkan hasil production build secara lokal  |
| `npm run lint`         | Menjalankan ESLint                               |
| `npm run format`       | Memformat semua file dengan Prettier             |
| `npm run format:check` | Memeriksa format file tanpa mengubahnya          |

## Konfigurasi API

HTTP client menggunakan variabel lingkungan `VITE_API_BASE_URL`:

```env
VITE_API_BASE_URL=https://api.contoh.com
```

Jika variabel tersebut tidak diset, base URL default adalah `https://localhost:5173`.

Di mode development, MSW secara otomatis mengintersep endpoint berikut:

| Metode | Endpoint                    | Fungsi               |
| ------ | --------------------------- | -------------------- |
| `POST` | `/auth/login`               | Login                |
| `GET`  | `/books?page=<n>&limit=<n>` | Daftar buku paginasi |
| `GET`  | `/books/:id`                | Detail buku          |
| `POST` | `/books`                    | Menambahkan buku     |
| `PUT`  | `/books/:id`                | Mengubah buku        |

MSW hanya diaktifkan oleh `npm run dev`. Data mock tetap tersimpan di memori selama halaman aplikasi tetap berjalan.

## Panel Simulasi Error

Saat `npm run dev`, panel **Demo mock** tampil di bagian bawah halaman. Panel dapat mengubah respons mock menjadi:

- `Normal`: tidak ada simulasi error
- `400`: respons `isian tidak valid`
- `401`: respons `sesi berakhir`
- `500`: respons `kesalahan server`

Panel ini tidak tampil pada production build.

## Rute Aplikasi

Aplikasi menggunakan hash router.

| Rute               | Keterangan                          |
| ------------------ | ----------------------------------- |
| `#/`               | Dialihkan ke `#/books`              |
| `#/login`          | Halaman login                       |
| `#/books`          | Daftar buku, membutuhkan login      |
| `#/books/new`      | Form tambah buku, membutuhkan login |
| `#/books/:id/edit` | Form ubah buku, membutuhkan login   |

## Struktur Direktori

```text
src/
├── app/
│   ├── layouts/       # Layout utama aplikasi
│   ├── providers/     # Provider TanStack Query
│   ├── router/        # Router dan protected route
│   └── theme/         # Konfigurasi tema Ant Design
├── components/        # Komponen bersama
├── dev/               # Panel simulasi demo
├── features/
│   ├── auth/
│   │   ├── pages/
│   │   │   └── LoginPage.tsx       # Halaman login dan pemanggilan mutation
│   │   ├── store/
│   │   │   └── auth.store.ts       # Token dan aksi set/logout menggunakan Zustand
│   │   └── types/
│   │       └── auth.types.ts       # Tipe payload dan respons login
│   └── books/
│       ├── components/
│       │   └── BookForm.tsx        # Form bersama untuk tambah dan ubah buku
│       ├── hooks/
│       │   ├── useBooks.ts         # Query daftar dan detail buku
│       │   ├── useCreateBook.ts    # Mutation untuk menambahkan buku
│       │   └── useUpdateBook.ts    # Mutation untuk mengubah buku
│       ├── pages/
│       │   ├── BookListPage.tsx    # Daftar buku, paginasi, dan navigasi aksi
│       │   ├── BookCreatePage.tsx  # Halaman tambah buku
│       │   └── BookEditPage.tsx    # Halaman ubah buku
│       ├── schemas/
│       │   └── book.schema.ts      # Validasi Zod untuk data formulir buku
│       ├── services/
│       │   └── book.service.ts     # Request HTTP daftar, detail, tambah, dan ubah
│       └── types/
│           └── book.types.ts       # Tipe data dan payload buku
├── mocks/
│   ├── data/          # Data buku mock
│   ├── demo/          # Mode simulasi error
│   ├── handlers/      # Handler MSW
│   └── scenarios/     # Skenario tambahan
├── services/          # HTTP client dan autentikasi
├── types/             # Tipe response dan paginasi
└── utils/             # Utilitas bersama
```
