import { Alert, App, Card, Spin, Typography } from 'antd';
import { useParams } from 'react-router';
import { getErrorMessage } from '../../../services/http/getErrorMessage';
import { BookForm } from '../components/BookForm';
import { useBook } from '../hooks/useBooks';
import type { BookPayLoad } from '../types/book.types';

export function BookEditPage() {
  const { id } = useParams();
  const bookId = Number(id);
  const { message } = App.useApp();
  const { data, isPending, isError, error } = useBook(bookId);

  const book = data?.data;

  return (
    <div className="mx-auto max-w-md">
      <Card>
        <Typography.Title level={3} style={{ marginTop: 0 }}>
          Ubah Buku
        </Typography.Title>

        {!Number.isInteger(bookId) && <Alert type="error" title="Alamat buku tidak valid" />}
        {Number.isInteger(bookId) && isPending && <Spin />}
        {isError && <Alert type="error" title={getErrorMessage(error)} />}

        {book && (
          <BookForm
            submitLabel="Simpan Perubahan"
            defaultValues={{ title: book.title, author: book.author, year: book.year }}
            onSubmit={(values) => {
              const payload: BookPayLoad = values;
              console.log('Payload update siap:', payload);
              void message.info('Payload siap, pengiriman dibuat di M17');
            }}
          />
        )}
      </Card>
    </div>
  );
}
