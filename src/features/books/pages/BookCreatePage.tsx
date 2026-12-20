import { Card, Typography } from 'antd';
import { BookForm } from '../components/BookForm';
import type { BookPayLoad } from '../types/book.types';

export function BookCreatePage() {
  return (
    <div className="mx-auto max-w-md">
      <Card>
        <Typography.Title level={3} style={{ marginTop: 0 }}>
          Tambah Buku
        </Typography.Title>

        <BookForm
          submitLabel="Simpan"
          onSubmit={(values) => {
            const payload: BookPayLoad = values;
            console.log('Payload siap:', payload);
          }}
        />
      </Card>
    </div>
  );
}
