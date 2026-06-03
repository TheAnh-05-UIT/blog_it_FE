import { RouteObject } from 'react-router-dom';
import LoginPage from '../pages/auth/Login/LoginPage';
import RegisterPage from '../pages/auth/Register/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPassword/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPassword/ResetPasswordPage';

export const authRoutes: RouteObject[] = [
  {
    path: 'login',
    element: <LoginPage />,
  },
  {
    path: 'register',
    element: <RegisterPage />,
  },
  {
    path: 'forgot-password',
    element: <ForgotPasswordPage />,
  },
  {
    path: 'reset-password',
    element: <ResetPasswordPage />,
  },
];

export default authRoutes;
