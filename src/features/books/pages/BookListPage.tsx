import { DataGrid, type Column } from 'react-data-grid';
import type { Book } from '../types/book.types';
import { useBooks } from '../hooks/useBooks';
import { Alert, Spin } from 'antd';

const columns: readonly Column<Book>[] = [
  { key: 'id', name: 'ID', width: 70 },
  { key: 'title', name: 'Judul' },
  { key: 'author', name: 'Penulis' },
  { key: 'year', name: 'Tahun', width: 90 },
];

export function BookListPage() {
  const { data, isPending, isError } = useBooks(1, 10);

  if (isPending) return <Spin />;
  if (isError) return <Alert type="error" title="Gagal memuat daftar buku" />;

  return (
    <DataGrid
      className="rdg-light"
      columns={columns}
      rows={data.data ?? []}
      getRowKey={(book) => book.id}
    />
  );
}
