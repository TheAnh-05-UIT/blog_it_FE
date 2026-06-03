import React, { useState, useMemo } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../../app/store';
import BlogCard from '../../../components/user/BlogCard/BlogCard';
import EmptyState from '../../../components/common/EmptyState/EmptyState';

export const BlogListPage: React.FC = () => {
  const { blogs, categories, tags } = useAppStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Search, Category, Tag state from URL parameters
  const searchQuery = searchParams.get('search') || '';
  const categoryFilter = searchParams.get('category') || 'all';
  const tagFilter = searchParams.get('tag') || 'all';
  const sortOption = searchParams.get('sort') || 'newest';
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const handleSearchChange = (val: string) => {
    setSearchParams(prev => {
      if (val) prev.set('search', val);
      else prev.delete('search');
      prev.delete('tag'); // reset tag when searching
      return prev;
    });
    setCurrentPage(1);
  };

  const handleCategoryChange = (val: string) => {
    setSearchParams(prev => {
      if (val !== 'all') prev.set('category', val);
      else prev.delete('category');
      return prev;
    });
    setCurrentPage(1);
  };

  const handleSortChange = (val: string) => {
    setSearchParams(prev => {
      prev.set('sort', val);
      return prev;
    });
    setCurrentPage(1);
  };

  const handleTagClick = (slug: string) => {
    setSearchParams(prev => {
      if (tagFilter === slug) {
        prev.delete('tag');
      } else {
        prev.set('tag', slug);
        prev.delete('search'); // override search when clicking tag
      }
      return prev;
    });
    setCurrentPage(1);
  };

  // Filtered & Sorted Blogs
  const filteredBlogs = useMemo(() => {
    let result = blogs.filter(b => b.status === 'published');

    // Search query filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        b =>
          b.title.toLowerCase().includes(q) ||
          b.summary.toLowerCase().includes(q) ||
          b.content.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (categoryFilter !== 'all') {
      result = result.filter(b => b.category.slug === categoryFilter);
    }

    // Tag filter
    if (tagFilter !== 'all') {
      result = result.filter(b => b.tags.some(t => t.slug === tagFilter));
    }

    // Sorting
    if (sortOption === 'newest') {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortOption === 'popular') {
      result.sort((a, b) => b.likes - a.likes);
    } else if (sortOption === 'views') {
      result.sort((a, b) => b.views - a.views);
    }

    return result;
  }, [blogs, searchQuery, categoryFilter, tagFilter, sortOption]);

  // Paginated Blogs
  const paginatedBlogs = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredBlogs.slice(start, start + itemsPerPage);
  }, [filteredBlogs, currentPage]);

  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);

  return (
    <div className="flex-1 flex flex-col lg:flex-row text-on-surface">
      {/* Central Content Column */}
      <div className="flex-1 px-4 py-8 md:px-10 max-w-5xl mx-auto w-full">
        
        {/* Filters & Search Section */}
        <section className="mb-12">
          <div className="flex flex-col gap-6">
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-primary text-3xl">
                search
              </span>
              <input
                type="text"
                placeholder="Khám phá kho kiến thức công nghệ..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full bg-surface-container-lowest border-2 border-outline-variant rounded-2xl py-6 pl-16 pr-8 text-headline-md font-headline-md focus:border-primary focus:ring-0 transition-all placeholder:text-on-surface-variant/40 shadow-sm text-on-surface"
              />
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              {/* Category selector */}
              <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant">
                <span className="font-label-md text-label-md text-on-surface-variant">Danh mục:</span>
                <select
                  value={categoryFilter}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="bg-transparent border-none text-primary text-[13px] font-medium focus:ring-0 cursor-pointer p-0 pr-6 outline-none"
                >
                  <option value="all" className="font-normal text-[13px]">Tất cả</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.slug} className="font-normal text-[13px]">
                      {cat.name.replace('Lập trình ', '')}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort selector */}
              <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant">
                <span className="font-label-md text-label-md text-on-surface-variant">Sắp xếp:</span>
                <select
                  value={sortOption}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="bg-transparent border-none text-primary text-[13px] font-medium focus:ring-0 cursor-pointer p-0 pr-6 outline-none"
                >
                  <option value="newest" className="font-normal text-[13px]">Mới nhất</option>
                  <option value="popular" className="font-normal text-[13px]">Phổ biến nhất</option>
                  <option value="views" className="font-normal text-[13px]">Xem nhiều nhất</option>
                </select>
              </div>

              {/* Active Tag indicator */}
              {tagFilter !== 'all' && (
                <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full border border-primary/20">
                  <span className="font-label-md text-label-md">Thẻ: #{tagFilter}</span>
                  <button
                    onClick={() => handleTagClick('all')}
                    type="button"
                    className="material-symbols-outlined text-[16px] hover:text-error"
                  >
                    close
                  </button>
                </div>
              )}
            </div>

            {/* Quick tags cloud */}
            <div className="flex gap-2 flex-wrap">
              {tags.slice(0, 8).map(tag => (
                <span
                  key={tag.id}
                  onClick={() => handleTagClick(tag.slug)}
                  className={`px-3 py-1 rounded-full text-label-sm font-label-sm cursor-pointer transition-colors border ${
                    tagFilter === tag.slug
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-highest text-on-surface-variant border-outline-variant hover:bg-primary-container hover:text-on-primary-container'
                  }`}
                >
                  #{tag.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {paginatedBlogs.length > 0 ? (
            paginatedBlogs.map(blog => (
              <BlogCard key={blog.id} blog={blog} />
            ))
          ) : (
            <div className="col-span-2">
              <EmptyState
                title="Không tìm thấy bài viết nào"
                message="Hãy thử tìm kiếm bằng từ khóa khác hoặc xóa bộ lọc danh mục/thẻ."
              />
            </div>
          )}
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 mb-16">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              type="button"
              className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary transition-colors disabled:opacity-30"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                type="button"
                className={`w-10 h-10 flex items-center justify-center rounded-lg font-label-md text-label-md ${
                  currentPage === page
                    ? 'bg-primary text-on-primary'
                    : 'border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary transition-colors'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              type="button"
              className="w-10 h-10 flex items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary transition-colors disabled:opacity-30"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        )}
      </div>

      {/* Right Sidebar */}
      <aside className="w-full lg:w-80 lg:border-l border-outline-variant p-8 space-y-10 bg-surface-container-low/30">
        {/* Trending Tech */}
        <section>
          <h3 className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-sm">trending_up</span>
            Trending Tech
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-lowest border border-outline-variant hover:bg-surface-container transition-colors group cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary"></span>
                <span className="text-body-md font-body-md text-on-surface group-hover:text-primary transition-colors">
                  TypeScript 5.0
                </span>
              </div>
              <span className="text-label-sm font-label-sm text-on-surface-variant">+12%</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-lowest border border-outline-variant hover:bg-surface-container transition-colors group cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-green-600"></span>
                <span className="text-body-md font-body-md text-on-surface group-hover:text-primary transition-colors">
                  Rust for Web
                </span>
              </div>
              <span className="text-label-sm font-label-sm text-on-surface-variant">+28%</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-lowest border border-outline-variant hover:bg-surface-container transition-colors group cursor-pointer">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                <span className="text-body-md font-body-md text-on-surface group-hover:text-primary transition-colors">
                  Next.js App Router
                </span>
              </div>
              <span className="text-label-sm font-label-sm text-on-surface-variant">+5%</span>
            </div>
          </div>
        </section>

        {/* Suggested Learning Paths */}
        <section>
          <h3 className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest mb-6 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-sm">map</span>
            Lộ trình gợi ý
          </h3>
          <div className="space-y-4">
            <div
              onClick={() => navigate('/roadmaps')}
              className="relative group cursor-pointer rounded-xl overflow-hidden aspect-video border border-outline-variant"
            >
              <img
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-85"
                src="https://images.unsplash.com/photo-1516116211223-4c359a36298a?w=400"
                alt="Frontend Path"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent flex flex-col justify-end p-4">
                <h4 className="text-body-md font-bold text-white">Trở thành Frontend Master</h4>
                <p className="text-label-sm text-white/80">48 bài học • 12 dự án</p>
              </div>
            </div>
            
            <div
              onClick={() => navigate('/roadmaps')}
              className="relative group cursor-pointer rounded-xl overflow-hidden aspect-video border border-outline-variant"
            >
              <img
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-85"
                src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400"
                alt="Backend Path"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent flex flex-col justify-end p-4">
                <h4 className="text-body-md font-bold text-white">Fullstack Web với Node.js</h4>
                <p className="text-label-sm text-white/80">65 bài học • 8 dự án</p>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Subscription */}
        <section className="bg-primary/5 rounded-2xl p-6 border border-primary/20">
          <h4 className="text-headline-md font-headline-md text-primary mb-2">Gia nhập cộng đồng</h4>
          <p className="text-body-md text-on-surface-variant mb-4">
            Nhận những bài viết mới nhất và tài liệu độc quyền qua email.
          </p>
          <div className="space-y-3">
            <input
              type="email"
              placeholder="Email của bạn"
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg py-2.5 px-4 text-body-md focus:ring-2 focus:ring-primary focus:outline-none text-on-surface"
            />
            <button
              onClick={() => alert('Cảm ơn bạn đã tham gia cộng đồng TechBlog!')}
              type="button"
              className="w-full bg-primary text-on-primary py-2.5 rounded-lg font-label-md text-label-md hover:shadow-lg transition-all"
            >
              Tham gia ngay
            </button>
          </div>
        </section>
      </aside>
    </div>
  );
};

export default BlogListPage;
