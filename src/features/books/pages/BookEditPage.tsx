import { Alert, App, Card, Spin, Typography } from 'antd';
import { useNavigate, useParams } from 'react-router';
import { ErrorAlert } from '../../../components/ErrorAlert';
import { BookForm } from '../components/BookForm';
import { useBook } from '../hooks/useBooks';
import { useUpdateBook } from '../hooks/useUpdateBook';

export function BookEditPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const bookId = Number(id);
  const { message } = App.useApp();
  const { data, isPending, error } = useBook(bookId);
  const mutation = useUpdateBook();

  const book = data?.data;

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <Typography.Title level={3} style={{ marginTop: 0 }}>
          Ubah Buku
        </Typography.Title>

        {!Number.isInteger(bookId) && <Alert type="error" title="Alamat buku tidak valid" />}
        {Number.isInteger(bookId) && isPending && <Spin />}
        {/* Dua sumber error: gagal mengambil buku, dan gagal menyimpan perubahan */}
        {/* Error pengambilan hanya ditampilkan kalau bukunya belum ada, supaya pesan tidak ganda */}
        <ErrorAlert error={book ? null : error} />
        <ErrorAlert error={mutation.error} />

        {/* Form baru dibuat setelah buku tiba, supaya nilai awalnya sudah benar saat form muncul */}
        {book && (
          <BookForm
            submitLabel="Simpan Perubahan"
            defaultValues={{ title: book.title, author: book.author, year: book.year }}
            isSubmitting={mutation.isPending}
            // values sudah lolos Zod, bentuknya sama dengan BookPayload
            onSubmit={(values) =>
              mutation.mutate(
                { id: book.id, payload: values },
                {
                  onSuccess: () => {
                    void message.success('Perubahan berhasil disimpan');
                    navigate('/books');
                  },
                },
              )
            }
          />
        )}
      </Card>
    </div>
  );
}
