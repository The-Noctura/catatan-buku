import { Button, Spin, Typography } from 'antd';
import { DataGrid, type Column } from 'react-data-grid';
import 'react-data-grid/lib/styles.css';
import { Link, useNavigate } from 'react-router';
import { useBooks } from '../hooks/useBooks';
import type { Book } from '../types/book.types';
import { useState } from 'react';
import { ErrorAlert } from '../../../components/ErrorAlert';

const columns: readonly Column<Book>[] = [
  { key: 'id', name: 'ID', width: 70 },
  { key: 'title', name: 'Judul' },
  { key: 'author', name: 'Penulis' },
  { key: 'year', name: 'Tahun', width: 90 },
  {
    key: 'actions',
    name: 'Aksi',
    width: 80,
    renderCell: ({ row }) => (
      <Link to={`/books/${row.id}/edit`} className="font-medium text-[#0071e3]">
        Ubah
      </Link>
    ),
  },
];

const LIMIT = 10;

export function BookListPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const { data, isPending, error, isPlaceholderData } = useBooks(page, LIMIT);
  const meta = data?.meta;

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
      <ErrorAlert error={error} />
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
      {meta && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <Button
            disabled={meta.page <= 1 || isPlaceholderData}
            onClick={() => setPage((current) => current - 1)}
          >
            Sebelumnya
          </Button>

          <Typography.Text type="secondary">
            Halaman {meta.page} dari {meta.totalPages}
          </Typography.Text>

          <Button
            disabled={meta.page >= meta.totalPages || isPlaceholderData}
            onClick={() => setPage((current) => current + 1)}
          >
            Berikutnya
          </Button>
        </div>
      )}
    </div>
  );
}
