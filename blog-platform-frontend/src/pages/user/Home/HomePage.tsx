import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppStore } from '../../../app/store';
import BlogCard from '../../../components/user/BlogCard/BlogCard';

export const HomePage: React.FC = () => {
  const { blogs, categories, tags } = useAppStore();
  const navigate = useNavigate();

  // Filter published blogs
  const publishedBlogs = blogs.filter(b => b.status === 'published');
  
  // Featured blogs (take first 2)
  const featuredBlogs = publishedBlogs.slice(0, 2);
  
  // Latest blogs
  const latestBlogs = publishedBlogs.slice(2);

  // Recently updated (dummy links)
  const recentlyUpdated = [
    { title: 'Cấu hình Nginx cho Single Page Application', time: '2 giờ trước' },
    { title: 'So sánh hiệu năng giữa Bun và Node.js', time: '5 giờ trước' },
    { title: 'Tạo Extension Chrome đầu tiên của bạn', time: 'Hôm qua' },
  ];

  return (
    <div className="flex-1 flex flex-col lg:flex-row text-on-surface">
      {/* Center Content Area */}
      <div className="flex-1 max-w-[1000px] mx-auto px-8 py-10">
        
        {/* Hero Banner */}
        <section className="relative rounded-xl overflow-hidden mb-12 h-[400px] flex items-end shadow-md group">
          <img
            alt="Hero Banner"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/20 to-transparent"></div>
          <div className="relative p-10 max-w-2xl">
            <span className="inline-block px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm mb-4">
              KHÓA HỌC MỚI
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-background mb-4">
              Mastering Next.js 14 & App Router
            </h2>
            <p className="text-on-surface-variant text-body-lg mb-6">
              Xây dựng ứng dụng web hiệu năng cao với các tính năng mới nhất từ React Server Components và Server Actions.
            </p>
            <button
              onClick={() => navigate('/roadmaps')}
              type="button"
              className="bg-primary text-on-primary font-label-md px-8 py-3 rounded-lg hover:brightness-110 transition-all"
            >
              Bắt đầu học ngay
            </button>
          </div>
        </section>

        {/* Featured Tutorials */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-headline-md text-headline-md text-on-surface">Hướng dẫn nổi bật</h3>
            <Link to="/blogs" className="text-primary hover:underline font-label-md">
              Xem tất cả
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredBlogs.map(blog => (
              <div
                key={blog.id}
                onClick={() => navigate(`/blogs/${blog.slug}`)}
                className="cursor-pointer"
              >
                <BlogCard blog={blog} />
              </div>
            ))}
          </div>
        </section>

        {/* Popular Categories */}
        <section className="mb-12">
          <h3 className="font-headline-md text-headline-md text-on-surface mb-6">Danh mục phổ biến</h3>
          <div className="flex flex-wrap gap-3">
            {categories.map(cat => (
              <Link
                key={cat.id}
                to={`/categories/${cat.slug}`}
                className="px-4 py-2 bg-surface-container text-on-surface rounded-full font-label-sm text-label-sm hover:bg-primary hover:text-on-primary transition-colors border border-outline-variant"
              >
                #{cat.name.replace('Lập trình ', '')}
              </Link>
            ))}
          </div>
        </section>

        {/* Latest Articles */}
        <section>
          <h3 className="font-headline-md text-headline-md text-on-surface mb-6">Bài viết mới nhất</h3>
          <div className="space-y-8">
            {latestBlogs.length > 0 ? (
              latestBlogs.map(blog => (
                <BlogCard key={blog.id} blog={blog} horizontal />
              ))
            ) : (
              <p className="text-on-surface-variant italic">Không có bài viết mới nào.</p>
            )}
          </div>
        </section>
      </div>

      {/* Right Sidebar */}
      <aside className="w-80 px-8 py-10 border-l border-outline-variant hidden lg:block h-screen sticky top-0 overflow-y-auto bg-surface-container-lowest">
        
        {/* Search Bar */}
        <div className="mb-10">
          <h5 className="font-headline-md text-headline-md text-[18px] text-on-surface mb-4">Tìm kiếm</h5>
          <div className="relative">
            <input
              type="text"
              placeholder="Nhập từ khóa..."
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const input = e.currentTarget.value;
                  if (input.trim()) {
                    navigate(`/blogs?search=${encodeURIComponent(input.trim())}`);
                  }
                }
              }}
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-3 pl-4 pr-10 focus:ring-2 focus:ring-primary focus:outline-none text-on-surface"
            />
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
              search
            </span>
          </div>
        </div>

        {/* Recently Updated */}
        <div className="mb-10">
          <h5 className="font-headline-md text-headline-md text-[18px] text-on-surface mb-4">Cập nhật gần đây</h5>
          <div className="space-y-4">
            {recentlyUpdated.map((item, idx) => (
              <Link key={idx} to="/blogs" className="group block">
                <p className="text-on-surface-variant text-label-sm mb-1">{item.time}</p>
                <h6 className="text-on-surface font-label-md group-hover:text-primary transition-colors">
                  {item.title}
                </h6>
              </Link>
            ))}
          </div>
        </div>

        {/* Trending Tags */}
        <div className="mb-10">
          <h5 className="font-headline-md text-headline-md text-[18px] text-on-surface mb-4">Trending Tags</h5>
          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 8).map(tag => (
              <Link
                key={tag.id}
                to={`/tags/${tag.slug}`}
                className="px-3 py-1 bg-surface-container rounded font-label-sm text-label-sm border border-outline-variant cursor-pointer hover:border-primary text-on-surface"
              >
                #{tag.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="bg-primary-container p-6 rounded-xl text-on-primary-container">
          <h5 className="font-headline-md text-headline-md text-[18px] mb-2">Đăng ký nhận tin</h5>
          <p className="text-label-md opacity-80 mb-4">
            Nhận bài viết hướng dẫn mới nhất trực tiếp vào hộp thư của bạn.
          </p>
          <form onSubmit={(e) => { e.preventDefault(); alert('Đăng ký bản tin thành công!'); }} className="space-y-3">
            <input
              type="email"
              placeholder="Email của bạn"
              required
              className="w-full bg-white/10 border border-white/20 rounded-lg py-2 px-4 placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 text-white"
            />
            <button
              type="submit"
              className="w-full bg-white text-primary-container font-label-md py-2 rounded-lg hover:bg-opacity-90 transition-all"
            >
              Đăng ký
            </button>
          </form>
        </div>
      </aside>
    </div>
  );
};

export default HomePage;
