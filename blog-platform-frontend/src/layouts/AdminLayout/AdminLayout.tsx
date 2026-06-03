import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import AdminSidebar from '../../components/admin/Sidebar/Sidebar';
import { useAppStore } from '../../app/store';

export const AdminLayout: React.FC = () => {
  const { currentUser } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/admin/posts?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('/admin/dashboard')) return 'Tổng quan hệ thống';
    if (path.includes('/admin/posts/create')) return 'Tạo bài viết mới';
    if (path.includes('/admin/posts/edit')) return 'Chỉnh sửa bài viết';
    if (path.includes('/admin/posts')) return 'Quản lý bài viết';
    if (path.includes('/admin/categories')) return 'Quản lý danh mục';
    if (path.includes('/admin/tags')) return 'Quản lý thẻ';
    if (path.includes('/admin/comments')) return 'Quản lý bình luận';
    if (path.includes('/admin/media')) return 'Thư viện Media';
    if (path.includes('/admin/users')) return 'Quản lý người dùng';
    if (path.includes('/admin/analytics')) return 'Báo cáo thống kê';
    if (path.includes('/admin/settings')) return 'Cài đặt hệ thống';
    return 'Admin Panel';
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('admin-search-input')?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-background text-on-surface flex font-body-md">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <div className="flex-1 ml-64 flex flex-col relative min-h-screen min-w-0">
        {/* TopAppBar */}
        <header className="fixed top-0 right-0 left-64 h-16 flex justify-between items-center px-8 z-40 bg-surface-container-lowest/80 backdrop-blur-md border-b border-outline-variant">
          <div className="flex items-center gap-8">
            <h1 className="text-headline-md font-bold text-on-surface">{getPageTitle()}</h1>
          </div>
          <div className="flex items-center gap-6">
            <form onSubmit={handleSearchSubmit} className="relative group hidden md:flex items-center">
              <input
                id="admin-search-input"
                type="text"
                placeholder="Tìm kiếm nội dung..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-surface-container-high px-4 py-1.5 pl-10 rounded-xl border border-outline-variant focus:ring-2 focus:ring-primary focus:outline-none text-body-md w-64 transition-all text-on-surface"
              />
              <span className="material-symbols-outlined absolute left-3 text-on-surface-variant group-focus-within:text-primary">
                search
              </span>
              <span className="absolute right-3 font-code-sm text-label-sm text-on-surface-variant/40 bg-surface-container-highest px-1.5 py-0.5 rounded">
                ⌘K
              </span>
            </form>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/admin/settings')}
                className="text-on-surface-variant hover:text-primary transition-all flex items-center"
              >
                {currentUser?.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.fullName}
                    className="w-8 h-8 rounded-full object-cover border border-outline-variant"
                  />
                ) : (
                  <span className="material-symbols-outlined text-3xl">account_circle</span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="pt-16 flex-1 flex flex-col min-w-0">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="w-full py-8 mt-auto flex flex-col items-center gap-4 border-t border-outline-variant bg-surface-container-low">
          <div className="flex gap-8">
            <Link to="#" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">
              Quyền riêng tư
            </Link>
            <Link to="#" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">
              Điều khoản
            </Link>
            <Link to="#" className="text-label-sm text-on-surface-variant hover:text-primary transition-colors">
              Sitemap
            </Link>
          </div>
          <div className="text-on-surface-variant text-label-sm opacity-60">
            © 2024 TechBlog. Nền tảng hướng dẫn CNTT hiện đại.
          </div>
        </footer>
      </div>
    </div>
  );
};

import { Link } from 'react-router-dom';
export default AdminLayout;
