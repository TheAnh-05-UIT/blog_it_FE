import React, { useState } from 'react';
import { useAppStore } from '../../../app/store';

export const CategoriesPage: React.FC = () => {
  const { categories, addCategory, deleteCategory } = useAppStore();

  // Form State
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('javascript');

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    // Simple auto-slug
    setSlug(val.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && slug) {
      addCategory(name, slug, description, icon);
      setName('');
      setSlug('');
      setDescription('');
      setIcon('javascript');
      alert('Lưu danh mục thành công!');
    } else {
      alert('Vui lòng nhập Tên danh mục và Đường dẫn.');
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa danh mục này?')) {
      deleteCategory(id);
    }
  };

  return (
    <section className="p-4 flex flex-col lg:flex-row gap-6 flex-1 bg-surface-bright text-on-surface min-w-0">
      {/* Add New Category Form (Asymmetric Bento Left) */}
      <div className="w-full lg:w-80 lg:max-w-[360px] flex-shrink-0">
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 sticky top-24 shadow-sm">
          <h3 className="text-headline-md font-headline-md mb-6 text-on-surface">Thêm danh mục mới</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-2">Tên danh mục</label>
              <input
                type="text"
                value={name}
                onChange={handleNameChange}
                placeholder="Ví dụ: Lập trình Python"
                className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40 text-on-surface"
                required
              />
            </div>
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-2">Đường dẫn (Slug)</label>
              <div className="flex items-center bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-primary transition-all">
                <span className="text-on-surface-variant/60 text-[11px] mr-1 whitespace-nowrap">techblog.vn/</span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="lap-trinh-python"
                  className="flex-1 bg-transparent border-none p-0 text-body-md focus:ring-0 outline-none placeholder:text-on-surface-variant/40 text-on-surface"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-2">Mô tả</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mô tả ngắn gọn về kiến thức trong danh mục này..."
                rows={4}
                className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40 resize-none text-on-surface"
              />
            </div>
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-2">Biểu tượng (Icon)</label>
              <select
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-3 py-2 text-body-md focus:ring-2 focus:ring-primary outline-none text-on-surface"
              >
                <option value="javascript">JavaScript (JS)</option>
                <option value="deployed_code">Spring Boot (Deployed Code)</option>
                <option value="terminal">Linux Terminal</option>
                <option value="database">Database</option>
                <option value="smart_toy">AI / Smart Toy</option>
              </select>
            </div>
            <button
              className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg hover:brightness-110 active:scale-95 transition-all flex justify-center items-center gap-2 shadow-sm"
              type="submit"
            >
              <span className="material-symbols-outlined text-[20px]">add</span>
              Lưu danh mục
            </button>
          </form>
        </div>
      </div>

      {/* Categories List (Bento Main Canvas) */}
      <div className="flex-1 space-y-6 min-w-0">
        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-surface-container-lowest p-4 rounded-xl border border-outline-variant shadow-sm">
          <div className="relative w-full md:w-96">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
              search
            </span>
            <input
              className="w-full bg-surface-container border border-outline-variant rounded-lg pl-10 pr-4 py-2 text-body-md focus:ring-2 focus:ring-primary outline-none transition-all text-on-surface"
              placeholder="Tìm kiếm danh mục..."
              type="text"
              disabled
            />
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[560px] table-fixed">
            <colgroup>
              <col className="w-auto" />
              <col style={{width: '160px'}} />
              <col style={{width: '80px'}} />
              <col style={{width: '96px'}} />
            </colgroup>
            <thead>
              <tr className="bg-surface-container-high/50 border-b border-outline-variant">
                <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                  Tên danh mục
                </th>
                <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-[140px]">
                  Slug
                </th>
                <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider text-center whitespace-nowrap w-20">
                  Bài viết
                </th>
                <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider text-right whitespace-nowrap w-24">
                  Thao tác
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {categories.map(cat => (
                <tr key={cat.id} className="group hover:bg-surface-container/50 transition-colors">
                  <td className="px-4 py-3 align-middle">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                        <span className="material-symbols-outlined text-[18px]">
                          {cat.icon || 'folder'}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-label-md text-label-md text-on-surface truncate">{cat.name}</p>
                        <p className="text-[11px] text-on-surface-variant truncate">
                          {cat.description || 'Chưa có mô tả.'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="text-[11px] font-medium text-secondary truncate block">
                      {cat.slug}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle text-center">
                    <span className="bg-surface-container-high px-2.5 py-1 rounded-full text-[11px] font-medium border border-outline-variant text-on-surface">
                      {cat.postCount || 0}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle text-right">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => alert('Chi tiết chỉnh sửa...')}
                        className="p-1.5 hover:bg-secondary/10 text-secondary rounded-lg transition-colors"
                        title="Chỉnh sửa"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
                        className="p-1.5 hover:bg-error/10 text-error rounded-lg transition-colors"
                        title="Xóa"
                        type="button"
                      >
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default CategoriesPage;
