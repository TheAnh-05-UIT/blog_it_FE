import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../../../hooks/useTheme';
import { useAppStore } from '../../../app/store';

export const AdminSidebar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { currentUser, logout } = useAppStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const adminNavItems = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { to: '/admin/posts', label: 'Bài viết', icon: 'article' },
    { to: '/admin/categories', label: 'Danh mục', icon: 'category' },
    { to: '/admin/tags', label: 'Thẻ', icon: 'sell' },
    { to: '/admin/comments', label: 'Bình luận', icon: 'comment' },
    { to: '/admin/media', label: 'Thư viện Media', icon: 'image' },
    { to: '/admin/users', label: 'Người dùng', icon: 'group' },
    { to: '/admin/analytics', label: 'Thống kê', icon: 'analytics' },
    { to: '/admin/settings', label: 'Cài đặt', icon: 'settings' },
  ];

  return (
    <aside className="fixed top-0 left-0 h-full flex flex-col p-4 z-50 bg-surface-container border-r border-outline-variant w-64 text-on-surface">
      <div className="flex flex-col gap-1 mb-8 px-2">
        <Link to="/">
          <span className="text-headline-md font-bold text-primary">TechBlog Admin</span>
        </Link>
        <span className="text-label-sm text-on-surface-variant">IT Tutorial Platform</span>
      </div>

      <nav className="flex-1 flex flex-col gap-1 overflow-y-auto custom-scrollbar pr-1">
        {adminNavItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'text-primary font-bold bg-secondary-fixed shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'
              }`
            }
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="text-label-md">{item.label}</span>
          </NavLink>
        ))}

        <div className="h-px bg-outline-variant my-2 mx-2"></div>

        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-secondary hover:bg-secondary-fixed/20 transition-all duration-200"
        >
          <span className="material-symbols-outlined">public</span>
          <span className="text-label-md">Xem Trang Chủ</span>
        </Link>
      </nav>

      <div className="mt-auto pt-4 flex flex-col gap-1 border-t border-outline-variant">
        <button
          onClick={toggleTheme}
          type="button"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-colors text-left"
        >
          <span className="material-symbols-outlined">
            {theme === 'light' ? 'dark_mode' : 'light_mode'}
          </span>
          <span className="text-label-md">
            {theme === 'light' ? 'Chế độ tối' : 'Chế độ sáng'}
          </span>
        </button>

        <button
          onClick={handleLogout}
          type="button"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-error hover:bg-error-container/20 transition-colors text-left"
        >
          <span className="material-symbols-outlined">logout</span>
          <span className="text-label-md">Đăng xuất</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
