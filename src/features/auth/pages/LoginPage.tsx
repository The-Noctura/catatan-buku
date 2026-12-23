import { Button, Card, Form, Input, Typography } from 'antd';
import type { LoginPayload } from '../types/auth.types';
import { useMutation } from '@tanstack/react-query';
import { login } from '../../../services/auth.service';
import { useAuthStore } from '../store/auth.store';
import { Navigate } from 'react-router';
import { ErrorAlert } from '../../../components/ErrorAlert';

export function LoginPage() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const setToken = useAuthStore((state) => state.setToken);

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (hasil) => {
      if (hasil.data) setToken(hasil.data.accessToken);
    },
  });

  if (accessToken) return <Navigate to="/books" replace />;

  return (
    <div className="mx-auto max-w-sm">
      <Card>
        <Typography.Title level={3}>Masuk</Typography.Title>

        {/* Pesan error dari server, dibaca dan ditampilkan oleh komponen bersama */}
        <ErrorAlert error={mutation.error} />

        <Form<LoginPayload> layout="vertical" onFinish={(values) => mutation.mutate(values)}>
          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, type: 'email', message: 'Isi email yang valid' }]}
          >
            <Input autoComplete="email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Password wajib diisi' }]}
          >
            <Input.Password autoComplete="current-password" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block loading={mutation.isPending}>
            Masuk
          </Button>
        </Form>
      </Card>
    </div>
  );
}
