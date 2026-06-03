import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../../app/store';

export const RegisterPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAppStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && password) {
      login(email);
      navigate('/');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-headline-md font-bold text-on-surface">Đăng ký tài khoản</h2>
        <p className="text-body-sm text-on-surface-variant mt-1">Đăng ký thành viên mới</p>
      </div>

      <div>
        <label className="block font-label-md text-label-md text-on-surface mb-1">Họ và Tên</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nguyễn Văn A"
          required
          className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-2.5 text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40 text-on-surface"
        />
      </div>

      <div>
        <label className="block font-label-md text-label-md text-on-surface mb-1">Địa chỉ Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="example@domain.com"
          required
          className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-2.5 text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40 text-on-surface"
        />
      </div>

      <div>
        <label className="block font-label-md text-label-md text-on-surface mb-1">Mật khẩu</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          required
          className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-2.5 text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40 text-on-surface"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-sm mt-2"
      >
        Đăng ký
      </button>

      <p className="text-center text-body-sm text-on-surface-variant mt-4">
        Đã có tài khoản?{' '}
        <Link to="/login" className="text-primary hover:underline font-semibold">
          Đăng nhập
        </Link>
      </p>
    </form>
  );
};

export default RegisterPage;
