import { DataGrid, type Column } from 'react-data-grid';
import type { Book } from '../types/book.types';
import { useBooks } from '../hooks/useBooks';
import { Alert, Spin, Button, Typography } from 'antd';
import { useNavigate } from 'react-router';

const columns: readonly Column<Book>[] = [
  { key: 'id', name: 'ID', width: 70 },
  { key: 'title', name: 'Judul' },
  { key: 'author', name: 'Penulis' },
  { key: 'year', name: 'Tahun', width: 90 },
];

export function BookListPage() {
  const navigate = useNavigate();
  const { data, isPending, isError } = useBooks(1, 10);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        <Typography.Title level={3} style={{ margin: 0 }}>
          Daftar Buku
        </Typography.Title>
        <Button type="primary" onClick={() => navigate('/books/new')}>
          Tambah Buku
        </Button>
      </div>

      {isPending && <Spin />}
      {isError && <Alert type="error" title="Gagal memuat daftar buku" />}
      {data && (
        <DataGrid
          className="rdg-light"
          columns={columns}
          rows={data.data ?? []}
          getRowKey={(book) => book.id}
        />
      )}
    </div>
  );
}
