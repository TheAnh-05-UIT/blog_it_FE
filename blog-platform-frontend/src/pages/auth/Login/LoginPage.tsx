import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../../app/store';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAppStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      const success = login(email);
      if (success) {
        if (email.toLowerCase() === 'quan.nguyen@techflow.vn') {
          navigate('/admin/dashboard');
        } else {
          navigate('/');
        }
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-headline-md font-bold text-on-surface">Đăng nhập</h2>
        <p className="text-body-sm text-on-surface-variant mt-1">Đăng nhập bằng tài khoản của bạn</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block font-label-md text-label-md text-on-surface mb-2">Địa chỉ Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@domain.com"
            required
            className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40 text-on-surface"
          />
          <p className="text-[11px] text-on-surface-variant/70 italic mt-1">Gợi ý admin: quan.nguyen@techflow.vn</p>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="font-label-md text-label-md text-on-surface">Mật khẩu</label>
            <Link to="/forgot-password" className="text-label-sm text-primary hover:underline">
              Quên mật khẩu?
            </Link>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40 text-on-surface"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-sm"
      >
        Đăng nhập
      </button>

      <p className="text-center text-body-sm text-on-surface-variant mt-4">
        Chưa có tài khoản?{' '}
        <Link to="/register" className="text-primary hover:underline font-semibold">
          Đăng ký ngay
        </Link>
      </p>
    </form>
  );
};

export default LoginPage;
