import { Button, Card, Form, Input, Typography, Alert } from 'antd';
import type { LoginPayload } from '../types/auth.types';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import type { IResponseEntity } from '../../../types/api.types';
import { login } from '../../../services/auth.service';
import { useAuthStore } from '../store/auth.store';
import { Navigate } from 'react-router';

export function LoginPage() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const setToken = useAuthStore((state) => state.setToken);

  const mutation = useMutation({
    mutationFn: login, // function yang mengirim request
    onSuccess: (hasil) => {
      if (hasil.data) setToken(hasil.data.accessToken); // simpan token
    },
  });

  // pesanError = isi message dari response yang gagal
  let pesanError: string | undefined;
  if (axios.isAxiosError<IResponseEntity<never>>(mutation.error)) {
    const message = mutation.error.response?.data?.message;
    // message bisa array, jadi digabung dengan koma
    pesanError = Array.isArray(message) ? message.join(', ') : message;
  }

  {
    mutation.isError && (
      <Alert className="mb-4" type="error" title={pesanError ?? 'Terjadi kesalahan'} />
    );
  }

  if (accessToken) return <Navigate to="/books" replace />;

  return (
    <div className="mx-auto max-w-sm">
      <Card>
        <Typography.Title level={3}>Masuk</Typography.Title>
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
