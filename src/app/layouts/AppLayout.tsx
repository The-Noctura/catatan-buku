import { Typography } from 'antd';
import { Outlet } from 'react-router';
import { DemoPanel } from '../../dev/DemoPanel';

export function AppLayout() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-black/5 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-3xl px-4 py-3.5">
          <Typography.Text strong style={{ fontSize: 17, letterSpacing: '-0.01em' }}>
            Catatan Buku
          </Typography.Text>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8 md:py-12">
        <Outlet />
      </main>

      {import.meta.env.DEV && <DemoPanel />}
    </div>
  );
}
