import { createHashRouter } from 'react-router';
import { AppLayout } from '../layouts/AppLayout';
import { LoginPage } from '../../features/auth/pages/LoginPage';

// router = daftar alamat dan tampilannya
// createHashRouter = alamatnya memakai tanda #, misalnya /#/
export const router = createHashRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <p>Area Konten</p> }, // index = halaman untuk alamat /
      { path: 'login', element: <LoginPage /> },
    ],
  },
]);
