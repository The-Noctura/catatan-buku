import { createHashRouter, Navigate } from 'react-router';
import { AppLayout } from '../layouts/AppLayout';
import { LoginPage } from '../../features/auth/pages/LoginPage';
import { ProtectedRoute } from './ProtectedRoute';
import { BookListPage } from '../../features/books/pages/BookListPage';

export const router = createHashRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/books" replace /> },
      { path: 'login', element: <LoginPage /> },
      {
        element: <ProtectedRoute />,
        children: [{ path: 'books', element: <BookListPage /> }],
      },
    ],
  },
]);
