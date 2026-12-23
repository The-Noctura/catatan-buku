import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { QueryProvider } from './app/providers/QueryProvider.tsx';
import { RouterProvider } from 'react-router';
import { router } from './app/router/router';
import { App as AntApp, ConfigProvider } from 'antd';
import { theme } from './app/theme/theme';

// Menyalakan mock API
// async/await = tunggu sampai selesai baru lanjut
async function enableMocking() {
  // DEV bernilai true hanya saat npm run dev
  if (!import.meta.env.DEV) return;

  // try/catch = kalau gagal, aplikasi tetap jalan dan errornya dicatat
  try {
    const { worker } = await import('./mocks/browser');
    // bypass = request tanpa handler dibiarkan lewat
    await worker.start({ onUnhandledFrame: 'bypass' });
  } catch (error) {
    console.log('MSW gagal menyala:', error);
  }
}

// then = jalankan ini setelah enablemocking selesai
enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      {/* queryprovider membungkus app agar semua halaman bisa memakai tanstack query */}
      <ConfigProvider theme={theme}>
        <AntApp>
          <QueryProvider>
            <RouterProvider router={router} />
          </QueryProvider>
        </AntApp>
      </ConfigProvider>
    </StrictMode>,
  );
});
