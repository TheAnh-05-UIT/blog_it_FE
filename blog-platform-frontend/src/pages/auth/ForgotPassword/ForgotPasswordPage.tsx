import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSent(true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-headline-md font-bold text-on-surface">Quên mật khẩu</h2>
        <p className="text-body-sm text-on-surface-variant mt-1">Khôi phục quyền truy cập tài khoản</p>
      </div>

      {isSent ? (
        <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl text-center space-y-4">
          <span className="material-symbols-outlined text-[48px] text-primary">mark_email_read</span>
          <p className="text-body-md text-on-surface-variant">
            Đã gửi liên kết đặt lại mật khẩu đến email <strong>{email}</strong>. Vui lòng kiểm tra hộp thư của bạn.
          </p>
          <Link
            to="/login"
            className="inline-block bg-primary text-on-primary font-label-md px-6 py-2.5 rounded-lg hover:brightness-110"
          >
            Quay lại đăng nhập
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-2">Địa chỉ Email đăng ký</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@domain.com"
              required
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40 text-on-surface"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-sm"
          >
            Gửi liên kết khôi phục
          </button>

          <p className="text-center text-body-sm text-on-surface-variant mt-4">
            Quay lại{' '}
            <Link to="/login" className="text-primary hover:underline font-semibold">
              Đăng nhập
            </Link>
          </p>
        </form>
      )}
    </div>
  );
};

export default ForgotPasswordPage;
