import { createHashRouter, Navigate } from 'react-router';
import { AppLayout } from '../layouts/AppLayout';
import { LoginPage } from '../../features/auth/pages/LoginPage';
import { ProtectedRoute } from './ProtectedRoute';
import { BookListPage } from '../../features/books/pages/BookListPage';
import { BookCreatePage } from '../../features/books/pages/BookCreatePage';
import { BookEditPage } from '../../features/books/pages/BookEditPage';

export const router = createHashRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/books" replace /> },
      { path: 'login', element: <LoginPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: 'books', element: <BookListPage /> },
          { path: 'books/new', element: <BookCreatePage /> },
          { path: 'books/:id/edit', element: <BookEditPage /> },
        ],
      },
    ],
  },
]);
