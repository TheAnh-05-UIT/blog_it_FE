import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../../app/store';

export const DashboardPage: React.FC = () => {
  const { blogs, comments } = useAppStore();
  const navigate = useNavigate();

  const publishedCount = blogs.filter(b => b.status === 'published').length;
  const draftCount = blogs.filter(b => b.status === 'draft').length;
  const pendingCount = blogs.filter(b => b.status === 'pending').length;

  const popularBlogs = [...blogs]
    .sort((a, b) => b.views - a.views)
    .slice(0, 3);

  return (
    <div className="pt-4 px-6 pb-8 flex-1 text-on-surface">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        {/* Stat Card 1 */}
        <div className="glass-card p-6 rounded-xl flex items-center justify-between shadow-sm hover:shadow-md transition-all bg-white dark:bg-surface-container">
          <div>
            <p className="text-label-md text-on-surface-variant mb-1">Tổng bài viết</p>
            <h3 className="text-headline-lg text-on-surface">{blogs.length}</h3>
            <p className="text-label-sm text-primary mt-1">+{publishedCount} đã xuất bản</p>
          </div>
          <div className="bg-primary-container/20 p-3 rounded-xl">
            <span className="material-symbols-outlined text-primary text-3xl">article</span>
          </div>
        </div>

        {/* Stat Card 2 */}
        <div className="glass-card p-6 rounded-xl flex items-center justify-between shadow-sm hover:shadow-md transition-all bg-white dark:bg-surface-container">
          <div>
            <p className="text-label-md text-on-surface-variant mb-1">Tổng lượt xem</p>
            <h3 className="text-headline-lg text-on-surface">
              {blogs.reduce((sum, b) => sum + b.views, 0).toLocaleString()}
            </h3>
            <p className="text-label-sm text-secondary mt-1">+5.4k hôm nay</p>
          </div>
          <div className="bg-secondary-fixed/30 p-3 rounded-xl">
            <span className="material-symbols-outlined text-secondary text-3xl">visibility</span>
          </div>
        </div>

        {/* Stat Card 3 */}
        <div className="glass-card p-6 rounded-xl flex items-center justify-between shadow-sm hover:shadow-md transition-all bg-white dark:bg-surface-container">
          <div>
            <p className="text-label-md text-on-surface-variant mb-1">Bản nháp & Chờ duyệt</p>
            <h3 className="text-headline-lg text-on-surface">{draftCount + pendingCount}</h3>
            <p className="text-label-sm text-tertiary mt-1">{pendingCount} bài viết đang chờ</p>
          </div>
          <div className="bg-tertiary-fixed/30 p-3 rounded-xl">
            <span className="material-symbols-outlined text-tertiary text-3xl">hourglass_empty</span>
          </div>
        </div>

        {/* Stat Card 4 */}
        <div className="glass-card p-6 rounded-xl flex items-center justify-between shadow-sm hover:shadow-md transition-all bg-white dark:bg-surface-container">
          <div>
            <p className="text-label-md text-on-surface-variant mb-1">Bình luận mới</p>
            <h3 className="text-headline-lg text-on-surface">{comments.length}</h3>
            <p className="text-label-sm text-error mt-1">Tất cả bình luận sạch</p>
          </div>
          <div className="bg-error-container/30 p-3 rounded-xl">
            <span className="material-symbols-outlined text-error text-3xl">comment</span>
          </div>
        </div>
      </div>

      {/* Charts & Popular Posts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Charts Area */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Views Chart representation */}
          <div className="glass-card rounded-xl p-8 shadow-sm bg-white dark:bg-surface-container">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-headline-md font-bold text-on-surface">Phân tích lượt xem</h2>
              <select className="bg-surface-container border border-outline-variant rounded-lg text-label-md px-3 py-1.5 outline-none focus:border-primary">
                <option>7 ngày qua</option>
                <option>30 ngày qua</option>
              </select>
            </div>
            <div className="relative h-64 w-full bg-surface-container-low rounded-xl flex items-end justify-around p-4 gap-2 overflow-hidden border border-outline-variant">
              <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                <linearGradient id="chart-gradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#004ac6" stopOpacity="0.2"></stop>
                  <stop offset="100%" stopColor="#004ac6" stopOpacity="0"></stop>
                </linearGradient>
                <path d="M0,180 Q150,120 300,150 T600,100 T900,130 T1200,80 V256 H0 Z" fill="url(#chart-gradient)"></path>
                <path d="M0,180 Q150,120 300,150 T600,100 T900,130 T1200,80" fill="none" stroke="#004ac6" strokeWidth="3"></path>
              </svg>
              <div className="z-10 text-on-surface-variant text-label-sm opacity-60 absolute bottom-3 left-6">T2</div>
              <div className="z-10 text-on-surface-variant text-label-sm opacity-60 absolute bottom-3 left-1/4">T4</div>
              <div className="z-10 text-on-surface-variant text-label-sm opacity-60 absolute bottom-3 left-2/4">T6</div>
              <div className="z-10 text-on-surface-variant text-label-sm opacity-60 absolute bottom-3 left-3/4">CN</div>
            </div>
          </div>

          {/* User growth representation */}
          <div className="glass-card rounded-xl p-8 shadow-sm bg-white dark:bg-surface-container">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-headline-md font-bold text-on-surface">Tăng trưởng người dùng</h2>
              <button
                onClick={() => alert('Đang tải báo cáo về máy...')}
                type="button"
                className="text-primary font-bold text-label-md hover:underline"
              >
                Tải báo cáo
              </button>
            </div>
            <div className="flex gap-4 h-48 items-end justify-between px-4">
              <div className="w-12 bg-primary/20 rounded-t-xl relative group h-[40%] hover:bg-primary/30 transition-all">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-inverse-surface text-inverse-on-surface px-2 py-1 rounded-lg text-label-sm transition-opacity">120</div>
              </div>
              <div className="w-12 bg-primary/40 rounded-t-xl relative group h-[55%] hover:bg-primary/50 transition-all">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-inverse-surface text-inverse-on-surface px-2 py-1 rounded-lg text-label-sm transition-opacity">185</div>
              </div>
              <div className="w-12 bg-primary/60 rounded-t-xl relative group h-[45%] hover:bg-primary/70 transition-all">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-inverse-surface text-inverse-on-surface px-2 py-1 rounded-lg text-label-sm transition-opacity">140</div>
              </div>
              <div className="w-12 bg-primary/80 rounded-t-xl relative group h-[75%] hover:bg-primary/90 transition-all">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-inverse-surface text-inverse-on-surface px-2 py-1 rounded-lg text-label-sm transition-opacity">250</div>
              </div>
              <div className="w-12 bg-primary rounded-t-xl relative group h-[90%] hover:brightness-110 transition-all">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-inverse-surface text-inverse-on-surface px-2 py-1 rounded-lg text-label-sm transition-opacity">312</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Popular Blogs */}
        <div className="space-y-8">
          <div className="glass-card rounded-xl p-6 shadow-sm flex flex-col h-full bg-white dark:bg-surface-container">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-headline-md font-bold text-on-surface">Bài viết xem nhiều</h2>
              <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary">
                more_vert
              </span>
            </div>
            
            <div className="space-y-6 flex-1">
              {popularBlogs.map(blog => (
                <div
                  key={blog.id}
                  onClick={() => navigate(`/blogs/${blog.slug}`)}
                  className="flex gap-4 group cursor-pointer p-2 -mx-2 hover:bg-surface-container rounded-xl transition-all"
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-outline-variant">
                    <img
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      src={blog.thumbnail || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=150'}
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-label-md font-bold text-on-surface line-clamp-2 group-hover:text-primary transition-colors">
                      {blog.title}
                    </h4>
                    <div className="flex items-center gap-3 mt-1 text-on-surface-variant">
                      <span className="flex items-center gap-1 text-label-sm">
                        <span className="material-symbols-outlined text-base">visibility</span> {blog.views}
                      </span>
                      <span className="flex items-center gap-1 text-label-sm">
                        <span className="material-symbols-outlined text-base">chat</span> {blog.commentsCount}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button
              onClick={() => navigate('/admin/posts')}
              type="button"
              className="w-full mt-8 py-2.5 border border-outline-variant rounded-xl text-label-md font-bold hover:bg-surface-container transition-all text-on-surface bg-transparent"
            >
              Xem tất cả bài viết
            </button>
          </div>
        </div>
      </div>

      {/* FAB to create new post */}
      <button
        onClick={() => navigate('/admin/posts/create')}
        type="button"
        className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-on-primary rounded-full shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </div>
  );
};

export default DashboardPage;
