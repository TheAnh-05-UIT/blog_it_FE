import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '../../../app/store';
import { slugify } from '../../../utils/slugify';

export const CreatePostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { blogs, categories, tags: availableTags, addBlog, updateBlog, currentUser } = useAppStore();
  const navigate = useNavigate();

  const isEditMode = !!id;

  // Form State
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [content, setContent] = useState('');
  const [summary, setSummary] = useState('');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState('');
  const [postTags, setPostTags] = useState<string[]>([]);
  const [newTagInput, setNewTagInput] = useState('');
  const [status, setStatus] = useState<'published' | 'draft' | 'pending'>('draft');
  const [thumbnail, setThumbnail] = useState('');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');

  // Load existing post in Edit Mode
  useEffect(() => {
    if (isEditMode) {
      const existing = blogs.find(b => b.id === id);
      if (existing) {
        setTitle(existing.title);
        setSlug(existing.slug);
        setContent(existing.content);
        setSummary(existing.summary);
        setSelectedCategorySlug(existing.category.slug);
        setPostTags(existing.tags.map(t => t.name));
        setStatus(existing.status);
        setThumbnail(existing.thumbnail || '');
        setSeoTitle(existing.seoTitle || '');
        setSeoDescription(existing.seoDescription || '');
      } else {
        alert('Không tìm thấy bài viết cần chỉnh sửa.');
        navigate('/admin/posts');
      }
    } else {
      // Set defaults for create mode
      if (categories.length > 0) {
        setSelectedCategorySlug(categories[0].slug);
      }
    }
  }, [id, isEditMode, blogs]);

  // Auto-slugify title
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (!isEditMode) {
      setSlug(slugify(val));
    }
  };

  const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const val = newTagInput.trim().toLowerCase().replace(/#/g, '');
      if (val && !postTags.includes(val)) {
        setPostTags(prev => [...prev, val]);
        setNewTagInput('');
      }
    }
  };

  const handleRemoveTag = (tagName: string) => {
    setPostTags(prev => prev.filter(t => t !== tagName));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !slug || !content) {
      alert('Vui lòng nhập đầy đủ Tiêu đề, Đường dẫn và Nội dung.');
      return;
    }

    const cat = categories.find(c => c.slug === selectedCategorySlug) || categories[0];
    const tagsList = postTags.map(name => {
      const found = availableTags.find(t => t.name === name);
      return found || { id: 'tag-' + Math.floor(Math.random() * 10000), name, slug: slugify(name) };
    });

    const postData = {
      title,
      slug,
      content,
      summary: summary || title,
      thumbnail: thumbnail || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600',
      category: cat,
      tags: tagsList,
      author: currentUser || {
        id: 'usr-admin',
        username: 'admin',
        fullName: 'Administrator',
        email: 'admin@techblog.vn',
        role: 'admin',
        createdAt: ''
      },
      status,
      seoTitle,
      seoDescription
    };

    if (isEditMode) {
      updateBlog(id, postData);
      alert('Cập nhật bài viết thành công!');
    } else {
      addBlog(postData);
      alert('Tạo mới bài viết thành công!');
    }
    navigate('/admin/posts');
  };

  const simulateUpload = () => {
    const urls = [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600',
      'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=600',
      'https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=600',
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600'
    ];
    const randomUrl = urls[Math.floor(Math.random() * urls.length)];
    setThumbnail(randomUrl);
  };

  return (
    <div className="pt-4 pb-8 px-6 min-h-screen text-on-surface">
      <form onSubmit={handleSubmit} className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Primary Content */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Title & Slug Card */}
          <section className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-4 rounded-xl shadow-sm">
            <div className="flex flex-col gap-2">
              <label className="font-label-md text-label-md text-on-surface-variant">Tiêu đề bài viết</label>
              <input
                type="text"
                value={title}
                onChange={handleTitleChange}
                placeholder="VD: Hướng dẫn Next.js 14 cho người mới bắt đầu"
                className="bg-surface-container-lowest border border-outline-variant text-on-surface text-headline-md font-headline-md p-4 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder:text-outline-variant"
                required
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="font-label-md text-label-md text-on-surface-variant">Đường dẫn (Slug)</label>
              <div className="flex items-center bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary transition-all">
                <span className="px-4 py-2 text-label-sm text-on-surface-variant border-r border-outline-variant bg-surface-container-low select-none">
                  techblog.vn/blog/
                </span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="huong-dan-nextjs-14"
                  className="flex-1 bg-transparent border-none focus:ring-0 text-label-md p-2 text-on-surface outline-none"
                  required
                />
              </div>
            </div>
          </section>

          {/* Editor Section */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
            <div className="bg-surface-container-low p-3 border-b border-outline-variant flex flex-wrap gap-2">
              <button onClick={() => alert('Bold tag...')} className="p-2 hover:bg-surface-container rounded transition-colors text-on-surface-variant" title="Bold" type="button"><span className="material-symbols-outlined text-[20px]">format_bold</span></button>
              <button onClick={() => alert('Italic tag...')} className="p-2 hover:bg-surface-container rounded transition-colors text-on-surface-variant" title="Italic" type="button"><span className="material-symbols-outlined text-[20px]">format_italic</span></button>
              <button onClick={() => alert('Heading tag...')} className="p-2 hover:bg-surface-container rounded transition-colors text-on-surface-variant" title="Heading" type="button"><span className="material-symbols-outlined text-[20px]">title</span></button>
              <div className="w-px h-6 bg-outline-variant mx-1 my-auto"></div>
              <button onClick={() => alert('List bullet...')} className="p-2 hover:bg-surface-container rounded transition-colors text-on-surface-variant" title="List" type="button"><span className="material-symbols-outlined text-[20px]">format_list_bulleted</span></button>
              <button onClick={() => alert('Code block...')} className="p-2 hover:bg-surface-container rounded transition-colors text-on-surface-variant" title="Code" type="button"><span className="material-symbols-outlined text-[20px]">code</span></button>
              <button onClick={() => alert('Add image...')} className="p-2 hover:bg-surface-container rounded transition-colors text-on-surface-variant" title="Image" type="button"><span className="material-symbols-outlined text-[20px]">image</span></button>
              <button onClick={() => alert('Add link...')} className="p-2 hover:bg-surface-container rounded transition-colors text-on-surface-variant" title="Link" type="button"><span className="material-symbols-outlined text-[20px]">link</span></button>
            </div>
            
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Viết nội dung bài hướng dẫn của bạn tại đây... (Hỗ trợ Markdown cơ bản: ## Heading, ``` code)"
              rows={16}
              required
              className="w-full p-6 rich-text-sim bg-surface-container-lowest outline-none font-body-lg text-on-surface leading-relaxed border-none focus:ring-0 resize-y"
            />
          </section>

          {/* SEO Section */}
          <section className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm">
            <h3 className="font-headline-md text-headline-md mb-6 flex items-center gap-2 text-on-surface">
              <span className="material-symbols-outlined text-primary">search</span> Cấu hình SEO
            </h3>
            <div className="grid gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-label-md text-label-md text-on-surface-variant">SEO Title</label>
                <input
                  type="text"
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant rounded-lg text-on-surface p-3 focus:ring-2 focus:ring-primary outline-none transition-all"
                />
                <span className="text-label-sm text-outline">{seoTitle.length}/60 ký tự</span>
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-label-md text-label-md text-on-surface-variant">Meta Description</label>
                <textarea
                  value={seoDescription}
                  onChange={(e) => setSeoDescription(e.target.value)}
                  rows={3}
                  className="bg-surface-container-low border border-outline-variant rounded-lg text-on-surface p-3 focus:ring-2 focus:ring-primary outline-none transition-all"
                />
                <span className="text-label-sm text-outline">{seoDescription.length}/160 ký tự</span>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Metadata & Controls */}
        <aside className="lg:col-span-4 flex flex-col gap-6 sticky top-24 h-fit">
          
          {/* Action Card */}
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm">
            <div className="flex flex-col gap-3">
              <button
                type="submit"
                className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <span className="material-symbols-outlined">send</span> 
                {isEditMode ? 'Cập nhật bài viết' : 'Xuất bản bài viết'}
              </button>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => { setStatus('draft'); alert('Đã lưu bài viết ở trạng thái nháp.'); }}
                  className="bg-surface-container border border-outline-variant text-on-surface font-label-md text-label-md py-2.5 rounded-lg hover:bg-surface-variant active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[20px]">save</span> Lưu nháp
                </button>
                <button
                  type="button"
                  onClick={() => alert('Xem trước giao diện bài viết...')}
                  className="bg-surface-container border border-outline-variant text-on-surface font-label-md text-label-md py-2.5 rounded-lg hover:bg-surface-variant active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[20px]">visibility</span> Xem trước
                </button>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-outline-variant flex flex-col gap-4">
              <div className="flex justify-between items-center text-label-md">
                <span className="text-on-surface-variant">Trạng thái hiện tại:</span>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="text-primary font-bold bg-primary-container/20 border-none rounded px-2 py-1 outline-none text-sm cursor-pointer"
                >
                  <option value="draft">Bản nháp</option>
                  <option value="published">Xuất bản</option>
                  <option value="pending">Chờ duyệt</option>
                </select>
              </div>
              <div className="flex justify-between items-center text-label-md">
                <span className="text-on-surface-variant">Hiển thị:</span>
                <span className="text-on-surface font-medium">Công khai</span>
              </div>
              <div className="flex justify-between items-center text-label-md">
                <span className="text-on-surface-variant">Ngày đăng:</span>
                <span className="text-on-surface font-medium">{isEditMode ? 'Đã đăng' : 'Ngay lập tức'}</span>
              </div>
            </div>
          </div>

          {/* Thumbnail Card */}
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm">
            <h4 className="font-label-md text-label-md text-on-surface-variant mb-4 uppercase tracking-wider">
              Ảnh nền bài viết (Thumbnail)
            </h4>
            <div
              onClick={simulateUpload}
              className="relative group cursor-pointer border-2 border-dashed border-outline-variant rounded-lg overflow-hidden aspect-video flex flex-col items-center justify-center bg-surface-container-low hover:bg-surface-container hover:border-primary transition-all"
            >
              {thumbnail ? (
                <img
                  alt="Thumbnail Preview"
                  className="absolute inset-0 w-full h-full object-cover"
                  src={thumbnail}
                />
              ) : (
                <div className="z-10 flex flex-col items-center gap-2 p-4 text-center">
                  <span className="material-symbols-outlined text-[32px] text-outline">cloud_upload</span>
                  <span className="text-label-sm text-on-surface-variant font-medium">
                    Nhấn để tải ảnh lên (Giả lập)
                  </span>
                  <span className="text-[10px] text-outline uppercase">PNG, JPG, WEBP (Max. 2MB)</span>
                </div>
              )}
            </div>
            {thumbnail && (
              <button
                type="button"
                onClick={() => setThumbnail('')}
                className="mt-2 text-label-sm text-error hover:underline"
              >
                Gỡ bỏ ảnh
              </button>
            )}
          </div>

          {/* Category & Tags Card */}
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm">
            <div className="flex flex-col gap-6">
              
              {/* Category */}
              <div className="flex flex-col gap-3">
                <label className="font-label-md text-label-md text-on-surface-variant">Danh mục bài viết</label>
                <select
                  value={selectedCategorySlug}
                  onChange={(e) => setSelectedCategorySlug(e.target.value)}
                  className="bg-surface-container-low border border-outline-variant text-on-surface text-label-md p-2.5 rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all"
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.slug}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Tags */}
              <div className="flex flex-col gap-3">
                <label className="font-label-md text-label-md text-on-surface-variant">Thẻ (Tags)</label>
                <div className="bg-surface-container-low border border-outline-variant p-2 rounded-lg flex flex-wrap gap-2 min-h-[44px]">
                  {postTags.map(tagName => (
                    <span
                      key={tagName}
                      className="bg-primary-container/20 text-primary px-2 py-1 rounded text-label-sm flex items-center gap-1 font-medium"
                    >
                      #{tagName}
                      <button
                        onClick={() => handleRemoveTag(tagName)}
                        type="button"
                        className="material-symbols-outlined text-[14px] hover:text-error"
                      >
                        close
                      </button>
                    </span>
                  ))}
                  <input
                    type="text"
                    value={newTagInput}
                    onChange={(e) => setNewTagInput(e.target.value)}
                    onKeyDown={handleAddTag}
                    placeholder="Thêm thẻ..."
                    className="flex-1 bg-transparent border-none focus:ring-0 text-label-sm min-w-[100px] p-1 text-on-surface outline-none"
                  />
                </div>
                <p className="text-[11px] text-outline-variant italic">Nhấn Enter để thêm thẻ mới</p>
              </div>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
};

export default CreatePostPage;
