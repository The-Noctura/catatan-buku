import { Button, Card, Form, Input, Typography } from 'antd';
import type { LoginPayload } from '../types/auth.types';

export function LoginPage() {
  // kirim = dijalankan setelah semua isian lolos pemeriksaan
  // values = isi form, bentuknya LoginPayload
  const kirim = (values: LoginPayload) => {
    console.log('Form terkirim untuk', values.email); // password jangan dicetak
  };

  return (
    <Card className="mx-auto max-w-sm">
      <Typography.Title level={3}>Masuk</Typography.Title>

      <Form<LoginPayload> layout="vertical" onFinish={kirim}>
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

        <Button type="primary" htmlType="submit" block>
          Masuk
        </Button>
      </Form>
    </Card>
  );
}
