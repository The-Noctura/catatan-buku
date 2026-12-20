import { App, Card, Typography } from 'antd';
import { useNavigate } from 'react-router';
import { BookForm } from '../components/BookForm';
import { useCreateBook } from '../hooks/useCreateBook';
import { ErrorAlert } from '../../../components/ErrorAlert';

export function BookCreatePage() {
  const navigate = useNavigate();
  const { message } = App.useApp();
  const mutation = useCreateBook();

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <Typography.Title level={3} style={{ marginTop: 0 }}>
          Tambah Buku
        </Typography.Title>

        <ErrorAlert error={mutation.error} />

        <BookForm
          submitLabel="Simpan"
          isSubmitting={mutation.isPending}
          onSubmit={(values) =>
            mutation.mutate(values, {
              onSuccess: () => {
                void message.success('Buku berhasil ditambahkan');
                navigate('/books');
              },
            })
          }
        />
      </Card>
    </div>
  );
}
