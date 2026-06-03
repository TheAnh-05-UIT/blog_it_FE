import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import UserSidebar from '../../components/user/Sidebar/Sidebar';
import UserFooter from '../../components/user/Footer/Footer';
import { useAppStore } from '../../app/store';

export const UserLayout: React.FC = () => {
  const { currentUser } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/blogs?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('header-search-input')?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Detect active tab from query string
  const searchParams = new URLSearchParams(location.search);
  const currentFilter = searchParams.get('filter');
  const isLatestActive = location.pathname === '/blogs' && (!currentFilter || currentFilter === 'latest');
  const isTrendingActive = location.pathname === '/blogs' && currentFilter === 'trending';

  const tabClass = (isActive: boolean) =>
    `relative text-body-lg font-semibold pb-1 transition-all leading-none ${
      isActive
        ? 'text-primary after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full'
        : 'text-on-surface-variant hover:text-primary'
    }`;

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col font-body-md">
      <UserSidebar />

      <div className="pl-64 flex flex-col min-h-screen flex-1 min-w-0">
        <header className="fixed top-0 right-0 left-64 h-16 flex justify-between items-center px-8 z-40 bg-background/80 backdrop-blur-md border-b border-outline-variant">
          <div className="flex items-center gap-8">
            <nav className="flex gap-6 items-center">
              <button
                type="button"
                onClick={() => navigate('/blogs?filter=latest')}
                className={tabClass(isLatestActive)}
              >
                Mới nhất
              </button>
              <button
                type="button"
                onClick={() => navigate('/blogs?filter=trending')}
                className={tabClass(isTrendingActive)}
              >
                Xu hướng
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <form onSubmit={handleSearchSubmit} className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary">
                search
              </span>
              <input
                id="header-search-input"
                type="text"
                placeholder="Tìm kiếm bài viết (Ctrl + K)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-surface-container-low border border-outline-variant text-on-surface rounded-full py-2 pl-10 pr-4 w-64 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </form>
            <button
              onClick={() => navigate(currentUser ? '/admin/dashboard' : '/login')}
              type="button"
              className="text-on-surface-variant hover:text-primary transition-all p-1"
            >
              <span className="material-symbols-outlined text-[28px]">account_circle</span>
            </button>
          </div>
        </header>

        <main className="pt-16 flex-1 flex flex-col min-w-0">
          <Outlet />
        </main>

        <UserFooter />
      </div>
    </div>
  );
};

export default UserLayout;

