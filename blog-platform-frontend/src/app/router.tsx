import { createBrowserRouter, Navigate } from 'react-router-dom';
import UserLayout from '../layouts/UserLayout/UserLayout';
import AuthLayout from '../layouts/AuthLayout/AuthLayout';
import AdminLayout from '../layouts/AdminLayout/AdminLayout';
import ProtectedRoute from '../routes/ProtectedRoute';
import userRoutes from '../routes/UserRoutes';
import authRoutes from '../routes/AuthRoutes';
import adminRoutes from '../routes/AdminRoutes';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <UserLayout />,
    children: userRoutes,
  },
  {
    path: '/',
    element: <AuthLayout />,
    children: authRoutes,
  },
  {
    path: '/admin',
    element: <ProtectedRoute requireAdmin />,
    children: [
      {
        path: '',
        element: <AdminLayout />,
        children: adminRoutes,
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
]);

export default router;
