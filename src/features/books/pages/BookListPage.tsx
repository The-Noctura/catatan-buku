import { Alert, Button, Spin, Typography } from 'antd';
import { DataGrid, type Column } from 'react-data-grid';
import 'react-data-grid/lib/styles.css';
import { useNavigate } from 'react-router';
import { useBooks } from '../hooks/useBooks';
import type { Book } from '../types/book.types';
import { useState } from 'react';

const columns: readonly Column<Book>[] = [
  { key: 'id', name: 'ID', width: 70 },
  { key: 'title', name: 'Judul' },
  { key: 'author', name: 'Penulis' },
  { key: 'year', name: 'Tahun', width: 90 },
];

const LIMIT = 10;

export function BookListPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const { data, isPending, isError } = useBooks(page, LIMIT);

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

      <Button onClick={() => setPage(2)}>Uji: halaman 2</Button>

      {isPending && <Spin />}
      {isError && <Alert type="error" title="Gagal memuat daftar buku" />}
      {data && (
        <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
          <DataGrid
            className="rdg-light grid-minimal"
            columns={columns}
            rows={data.data ?? []}
            getRowKey={(book) => book.id}
            rowHeight={48}
            headerRowHeight={44}
            style={{ blockSize: ((data.data?.length ?? 0) + 1) * 48 }}
          />
        </div>
      )}
    </div>
  );
}
