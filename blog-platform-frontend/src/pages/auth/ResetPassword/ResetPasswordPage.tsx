import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const ResetPasswordPage: React.FC = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password && password === confirmPassword) {
      alert('Đã thiết lập lại mật khẩu mới thành công!');
      navigate('/login');
    } else {
      alert('Mật khẩu nhập lại không khớp.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-headline-md font-bold text-on-surface">Đặt lại mật khẩu</h2>
        <p className="text-body-sm text-on-surface-variant mt-1">Nhập mật khẩu mới cho tài khoản của bạn</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block font-label-md text-label-md text-on-surface mb-2">Mật khẩu mới</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40 text-on-surface"
          />
        </div>

        <div>
          <label className="block font-label-md text-label-md text-on-surface mb-2">Nhập lại mật khẩu mới</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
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
        Đặt lại mật khẩu
      </button>

      <p className="text-center text-body-sm text-on-surface-variant mt-4">
        Quay lại{' '}
        <Link to="/login" className="text-primary hover:underline font-semibold">
          Đăng nhập
        </Link>
      </p>
    </form>
  );
};

export default ResetPasswordPage;
