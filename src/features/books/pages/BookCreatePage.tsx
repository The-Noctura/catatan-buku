import { Alert, App, Card, Typography } from 'antd';
import { useNavigate } from 'react-router';
import { getErrorMessage } from '../../../services/http/getErrorMessage';
import { BookForm } from '../components/BookForm';
import { useCreateBook } from '../hooks/useCreateBook';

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

        {mutation.isError && (
          <Alert className="mb-4" type="error" title={getErrorMessage(mutation.error)} />
        )}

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
