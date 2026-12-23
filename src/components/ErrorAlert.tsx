import { Alert } from 'antd';
import { getErrorMessages } from '../services/http/ErrorMessages';

export function ErrorAlert({ error }: { error: unknown }) {
  // Tidak ada error, tidak ada yang digambar
  if (!error) return null;

  const messages = getErrorMessages(error);

  return (
    // Jarak diatur di div biasa, karena margin pada komponen Ant Design bisa tertimpa
    <div className="mb-4">
      <Alert
        type="error"
        showIcon
        // Satu pesan tampil sebagai teks, beberapa pesan tampil sebagai daftar
        title={
          messages.length === 1 ? (
            messages[0]
          ) : (
            <ul className="list-disc pl-4">
              {messages.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          )
        }
      />
    </div>
  );
}
