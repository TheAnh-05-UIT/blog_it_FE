import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../../../hooks/useTheme';
import { useAppStore } from '../../../app/store';

export const UserSidebar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { currentUser, logout } = useAppStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { to: '/', label: 'Trang chủ', icon: 'home' },
    { to: '/blogs', label: 'Bài hướng dẫn', icon: 'article' },
    { to: '/categories', label: 'Danh mục', icon: 'category' },
    { to: '/tags', label: 'Thẻ', icon: 'sell' },
    { to: '/projects', label: 'Dự án', icon: 'account_tree' },
    { to: '/interview', label: 'Chuẩn bị phỏng vấn', icon: 'quiz' },
    { to: '/roadmaps', label: 'Lộ trình học', icon: 'map' },
  ];

  return (
    <aside className="fixed top-0 left-0 h-full flex flex-col p-4 z-50 bg-surface-container-lowest border-r border-outline-variant w-64 text-on-surface">
      <div className="mb-8 px-2">
        <Link to="/">
          <h1 className="text-headline-md font-headline-md font-extrabold text-primary">TechBlog</h1>
        </Link>
        <p className="text-label-sm text-on-surface-variant">IT Tutorial Platform</p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'text-primary font-bold border-r-2 border-primary bg-surface-container'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
              }`
            }
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="font-label-md text-label-md">{item.label}</span>
          </NavLink>
        ))}

        <div className="pt-4 mt-4 border-t border-outline-variant">
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'text-primary font-bold border-r-2 border-primary bg-surface-container'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
              }`
            }
          >
            <span className="material-symbols-outlined">info</span>
            <span className="font-label-md text-label-md">Giới thiệu</span>
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'text-primary font-bold border-r-2 border-primary bg-surface-container'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
              }`
            }
          >
            <span className="material-symbols-outlined">mail</span>
            <span className="font-label-md text-label-md">Liên hệ</span>
          </NavLink>

          {currentUser?.role === 'admin' && (
            <Link
              to="/admin/dashboard"
              className="flex items-center gap-3 px-3 py-2.5 mt-2 rounded-lg text-secondary font-bold hover:bg-secondary-fixed/30 transition-all duration-200"
            >
              <span className="material-symbols-outlined">dashboard</span>
              <span className="font-label-md text-label-md">Quản trị Admin</span>
            </Link>
          )}
        </div>
      </nav>

      <div className="mt-auto space-y-4">
        <button className="w-full bg-primary text-on-primary font-label-md py-3 rounded-xl hover:opacity-90 transition-opacity">
          Đăng ký bản tin
        </button>

        <div className="flex flex-col gap-1 border-t border-outline-variant pt-2">
          <button
            onClick={toggleTheme}
            type="button"
            className="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors duration-200 rounded-lg w-full text-left"
          >
            <span className="material-symbols-outlined">
              {theme === 'light' ? 'dark_mode' : 'light_mode'}
            </span>
            <span className="font-label-md text-label-md">
              {theme === 'light' ? 'Chế độ tối' : 'Chế độ sáng'}
            </span>
          </button>

          {currentUser ? (
            <button
              onClick={handleLogout}
              type="button"
              className="flex items-center gap-3 px-3 py-2 text-error hover:bg-error-container/20 transition-colors duration-200 rounded-lg w-full text-left"
            >
              <span className="material-symbols-outlined">logout</span>
              <span className="font-label-md text-label-md">Đăng xuất</span>
            </button>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-3 px-3 py-2 text-primary hover:bg-primary-container/10 transition-colors duration-200 rounded-lg w-full"
            >
              <span className="material-symbols-outlined">login</span>
              <span className="font-label-md text-label-md">Đăng nhập</span>
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
};
export default UserSidebar;
