import { Typography } from 'antd';
import { Outlet } from 'react-router';

// AppLayout = kerangka aplikasi: header dan area konten
export function AppLayout() {
  return (
    // min-h-screen = tinggi minimal satu layar
    <div className="min-h-screen bg-neutral-50">
      <header className="border-b border-neutral-200 bg-white">
        {/* max-w-3xl = batas lebar, mx-auto = di tengah, px/py = jarak dalam */}
        <div className="mx-auto max-w-3xl px-4 py-4">
          <Typography.Text strong>Catatan Buku</Typography.Text>
        </div>
      </header>

      {/* md:py-10 = jarak lebih lega di layar sedang ke atas (mobile-first) */}
      <main className="mx-auto max-w-3xl px-4 py-6 md:py-10">
        {/* Card = kotak dari Ant Design, isinya masih placeholder */}
        <Outlet />
      </main>
    </div>
  );
}
