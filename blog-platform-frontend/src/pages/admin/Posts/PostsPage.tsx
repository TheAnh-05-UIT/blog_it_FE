import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../../app/store';
import { formatDate } from '../../../utils/formatDate';

export const PostsPage: React.FC = () => {
  const { blogs, categories, deleteBlog } = useAppStore();
  const navigate = useNavigate();

  // Filter & Search states
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Filter blogs
  const filteredBlogs = useMemo(() => {
    let result = [...blogs];

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        b =>
          b.title.toLowerCase().includes(q) ||
          b.id.toLowerCase().includes(q)
      );
    }

    if (categoryFilter !== 'all') {
      result = result.filter(b => b.category.slug === categoryFilter);
    }

    if (statusFilter !== 'all') {
      result = result.filter(b => b.status === statusFilter);
    }

    return result;
  }, [blogs, searchTerm, categoryFilter, statusFilter]);

  // Paginated blogs
  const paginatedBlogs = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredBlogs.slice(start, start + itemsPerPage);
  }, [filteredBlogs, currentPage]);

  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(paginatedBlogs.map(b => b.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedIds(prev => [...prev, id]);
    } else {
      setSelectedIds(prev => prev.filter(x => x !== id));
    }
  };

  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) return;
    if (window.confirm(`Bạn có chắc muốn xóa ${selectedIds.length} bài viết đã chọn?`)) {
      selectedIds.forEach(id => deleteBlog(id));
      setSelectedIds([]);
      setCurrentPage(1);
    }
  };

  const handleDeleteRow = (id: string) => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      deleteBlog(id);
      setSelectedIds(prev => prev.filter(x => x !== id));
      setCurrentPage(1);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'published':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-700 text-label-sm border border-green-200">
            <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
            Đã xuất bản
          </span>
        );
      case 'draft':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-label-sm border border-blue-200">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
            Bản nháp
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-label-sm border border-orange-200">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-600"></span>
            Đang chờ duyệt
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="pt-4 px-6 pb-8 flex-1 flex flex-col gap-6 max-w-[1280px] mx-auto w-full text-on-surface">
      {/* Header Actions & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="flex flex-wrap items-center gap-4">
          
          {/* Category Filter */}
          <div className="flex flex-col gap-2">
            <label className="text-label-sm text-on-surface-variant ml-1 uppercase tracking-wider">Danh mục</label>
            <select
              value={categoryFilter}
              onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 text-label-md min-w-[180px] focus:ring-2 focus:ring-primary outline-none"
            >
              <option value="all">Tất cả danh mục</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.slug}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex flex-col gap-2">
            <label className="text-label-sm text-on-surface-variant ml-1 uppercase tracking-wider">Trạng thái</label>
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 text-label-md min-w-[150px] focus:ring-2 focus:ring-primary outline-none"
            >
              <option value="all">Mọi trạng thái</option>
              <option value="published">Đã xuất bản</option>
              <option value="draft">Bản nháp</option>
              <option value="pending">Đang chờ duyệt</option>
            </select>
          </div>
        </div>

        {/* Create Post Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/admin/posts/create')}
            type="button"
            className="flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-lg text-label-md hover:shadow-lg transition-all active:scale-95 shadow-md shadow-primary/20"
          >
            <span className="material-symbols-outlined">add</span>
            Tạo bài viết mới
          </button>
        </div>
      </div>

      {/* Stats Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-surface-container-lowest p-6 rounded-xl border border-outline-variant flex flex-col gap-1 shadow-sm">
          <span className="text-on-surface-variant text-label-sm uppercase tracking-widest">Tổng bài viết</span>
          <div className="flex items-end justify-between">
            <span className="text-display-lg text-primary">{blogs.length}</span>
            <span className="text-green-600 font-bold text-label-sm flex items-center mb-2">
              <span className="material-symbols-outlined text-sm">trending_up</span> +12%
            </span>
          </div>
        </div>
        <div className="bg-white dark:bg-surface-container-lowest p-6 rounded-xl border border-outline-variant flex flex-col gap-1 shadow-sm">
          <span className="text-on-surface-variant text-label-sm uppercase tracking-widest">Lượt xem</span>
          <div className="flex items-end justify-between">
            <span className="text-display-lg text-secondary">
              {blogs.reduce((sum, b) => sum + b.views, 0)}
            </span>
            <span className="text-green-600 font-bold text-label-sm flex items-center mb-2">
              <span className="material-symbols-outlined text-sm">trending_up</span> +5.2%
            </span>
          </div>
        </div>
        <div className="bg-white dark:bg-surface-container-lowest p-6 rounded-xl border border-outline-variant flex flex-col gap-1 shadow-sm">
          <span className="text-on-surface-variant text-label-sm uppercase tracking-widest">Đang chờ duyệt</span>
          <div className="flex items-end justify-between">
            <span className="text-display-lg text-tertiary">
              {blogs.filter(b => b.status === 'pending').length}
            </span>
            <span className="text-on-surface-variant text-label-sm mb-2">Yêu cầu</span>
          </div>
        </div>
        <div className="bg-white dark:bg-surface-container-lowest p-6 rounded-xl border border-outline-variant flex flex-col gap-1 shadow-sm">
          <span className="text-on-surface-variant text-label-sm uppercase tracking-widest">Tỷ lệ hoàn thành</span>
          <div className="flex items-end justify-between">
            <span className="text-display-lg text-on-surface">94%</span>
            <div className="w-24 h-2 bg-surface-container rounded-full mb-3 overflow-hidden">
              <div className="bg-primary h-full w-[94%]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Table Section */}
      <div className="bg-white dark:bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden flex flex-col shadow-xl">
        {/* Bulk Actions Bar */}
        <div className="bg-surface-container-low px-6 py-4 border-b border-outline-variant flex justify-between items-center">
          <div className="flex items-center gap-4">
            <input
              type="checkbox"
              id="selectAll"
              checked={paginatedBlogs.length > 0 && selectedIds.length === paginatedBlogs.length}
              onChange={handleSelectAll}
              className="rounded border-outline-variant bg-white text-primary focus:ring-primary w-5 h-5 cursor-pointer"
            />
            <span className="text-label-md text-on-surface-variant" id="selectionStatus">
              Đã chọn {selectedIds.length} bài viết
            </span>
            {selectedIds.length > 0 && (
              <>
                <div className="h-6 w-px bg-outline-variant"></div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDeleteSelected}
                    type="button"
                    className="p-2 text-on-surface-variant hover:text-error transition-colors hover:bg-error-container/20 rounded-lg"
                    title="Xóa đã chọn"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                  <button
                    onClick={() => alert('Thay đổi danh mục hàng loạt...')}
                    type="button"
                    className="p-2 text-on-surface-variant hover:text-primary transition-colors hover:bg-primary-container/20 rounded-lg"
                    title="Thay đổi danh mục"
                  >
                    <span className="material-symbols-outlined">folder_shared</span>
                  </button>
                </div>
              </>
            )}
          </div>
          <div className="text-on-surface-variant text-label-sm">
            Hiển thị {(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredBlogs.length)} trên tổng số {filteredBlogs.length}
          </div>
        </div>

        {/* Responsive Table Wrapper */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-surface-container/30 border-b border-outline-variant">
                <th className="px-4 py-2 w-12 text-center">
                  {/* Empty for checkboxes */}
                </th>
                <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">Bài viết</th>
                <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-32 text-center">Trạng thái</th>
                <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-24 text-center">Lượt xem</th>
                <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-24 text-center">Bình luận</th>
                <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-32">Ngày tạo</th>
                <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-20 text-center">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {paginatedBlogs.length > 0 ? (
                paginatedBlogs.map(blog => {
                  const isChecked = selectedIds.includes(blog.id);
                  
                  return (
                    <tr key={blog.id} className={`hover:bg-surface-container-low transition-colors group ${isChecked ? 'bg-primary/5' : ''}`}>
                      <td className="px-4 py-3 align-middle text-center">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={(e) => handleSelectRow(blog.id, e.target.checked)}
                          className="rounded border-outline-variant bg-white text-primary focus:ring-primary w-5 h-5 cursor-pointer"
                        />
                      </td>
                      <td className="px-4 py-3 align-middle">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-12 rounded bg-surface-container-high border border-outline-variant flex-shrink-0 overflow-hidden">
                            <img src={blog.thumbnail || 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=150'} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-label-md text-on-surface line-clamp-1 mb-1 group-hover:text-primary transition-colors cursor-pointer" onClick={() => navigate(`/blogs/${blog.slug}`)}>
                              {blog.title}
                            </h4>
                            <div className="flex items-center gap-2 text-[11px] text-on-surface-variant">
                              <span className="bg-surface-container px-2 py-0.5 rounded uppercase">{blog.category.name}</span>
                              <span>•</span>
                              <span>{blog.author.fullName}</span>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 align-middle text-center">
                        <span className={`inline-flex items-center justify-center px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          blog.status === 'published' ? 'bg-secondary-container/20 text-secondary' :
                          blog.status === 'pending' ? 'bg-tertiary-container/20 text-tertiary' :
                          'bg-surface-container-high text-on-surface-variant'
                        }`}>
                          {blog.status === 'published' ? 'Đã xuất bản' : blog.status === 'pending' ? 'Chờ duyệt' : 'Bản nháp'}
                        </span>
                      </td>
                      <td className="px-4 py-3 align-middle text-center font-mono text-[11px] text-on-surface-variant">{blog.views.toLocaleString()}</td>
                      <td className="px-4 py-3 align-middle text-center font-mono text-[11px] text-on-surface-variant">{blog.commentsCount}</td>
                      <td className="px-4 py-3 align-middle text-[11px] text-outline whitespace-nowrap">{formatDate(blog.publishedAt || blog.createdAt)}</td>
                      <td className="px-4 py-3 align-middle text-center">
                        <div className="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => navigate(`/blogs/${blog.slug}`)}
                            type="button"
                            className="p-1.5 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-primary"
                            title="Xem chi tiết"
                          >
                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                          </button>
                          <button
                            onClick={() => navigate(`/admin/posts/edit/${blog.id}`)}
                            type="button"
                            className="p-1.5 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-primary"
                            title="Sửa"
                          >
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                          </button>
                          <button
                            onClick={() => handleDeleteRow(blog.id)}
                            type="button"
                            className="p-1.5 hover:bg-surface-container rounded-lg text-on-surface-variant hover:text-error"
                            title="Xóa"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="text-center py-8">
                    Không tìm thấy bài viết nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="bg-surface-container-low px-6 py-6 border-t border-outline-variant flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-label-sm text-on-surface-variant">Hiển thị mỗi trang:</span>
              <select className="bg-white border border-outline-variant rounded-md text-label-sm px-2 py-1 outline-none text-on-surface">
                <option>{itemsPerPage}</option>
              </select>
            </div>
            
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                type="button"
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container transition-colors text-on-surface-variant disabled:opacity-30"
              >
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  type="button"
                  className={`w-10 h-10 flex items-center justify-center rounded-lg text-label-md ${
                    currentPage === page ? 'bg-primary text-on-primary font-bold' : 'hover:bg-surface-container text-on-surface-variant'
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                type="button"
                className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface-container transition-colors text-on-surface-variant disabled:opacity-30"
              >
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PostsPage;
