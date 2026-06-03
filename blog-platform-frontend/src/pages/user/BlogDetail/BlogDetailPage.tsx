import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../../../app/store';
import { formatDate } from '../../../utils/formatDate';
import { calculateReadingTime } from '../../../utils/helpers';
import EmptyState from '../../../components/common/EmptyState/EmptyState';

export const BlogDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { blogs, comments, addComment, updateBlog, currentUser } = useAppStore();
  const navigate = useNavigate();

  const [commentText, setCommentText] = useState('');
  const [hasLiked, setHasLiked] = useState(false);

  // Find the blog
  const blog = useMemo(() => {
    return blogs.find(b => b.slug === slug && b.status === 'published');
  }, [blogs, slug]);

  // Track page views (increment only once on mount)
  useEffect(() => {
    if (blog) {
      updateBlog(blog.id, { views: blog.views + 1 });
    }
    // Reset like status
    setHasLiked(false);
  }, [slug]); // trigger when switching slug

  // Filter comments for this blog
  const postComments = useMemo(() => {
    if (!blog) return [];
    return comments.filter(c => c.postId === blog.id);
  }, [comments, blog]);

  // Filter related posts (same category, excluding current post)
  const relatedPosts = useMemo(() => {
    if (!blog) return [];
    return blogs
      .filter(b => b.category.id === blog.category.id && b.id !== blog.id && b.status === 'published')
      .slice(0, 3);
  }, [blogs, blog]);

  // Prev/Next articles
  const [prevPost, nextPost] = useMemo(() => {
    if (!blog) return [null, null];
    const published = blogs.filter(b => b.status === 'published');
    const currentIndex = published.findIndex(b => b.id === blog.id);
    const prev = currentIndex > 0 ? published[currentIndex - 1] : null;
    const next = currentIndex < published.length - 1 ? published[currentIndex + 1] : null;
    return [prev, next];
  }, [blogs, blog]);

  // Extract headings for Table of Contents
  const headings = useMemo(() => {
    if (!blog) return [];
    const h2Regex = /##\s+(.+)/g;
    const matches = [];
    let match;
    while ((match = h2Regex.exec(blog.content)) !== null) {
      matches.push({
        text: match[1],
        id: match[1].toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
      });
    }
    return matches;
  }, [blog]);

  if (!blog) {
    return (
      <div className="flex-1 max-w-[1000px] mx-auto px-8 py-10">
        <EmptyState
          title="Không tìm thấy bài viết"
          message="Bài viết bạn đang tìm kiếm không tồn tại hoặc đã bị gỡ bỏ khỏi hệ thống."
        />
      </div>
    );
  }

  const handleLike = () => {
    if (hasLiked) {
      updateBlog(blog.id, { likes: blog.likes - 1 });
      setHasLiked(false);
    } else {
      updateBlog(blog.id, { likes: blog.likes + 1 });
      setHasLiked(true);
    }
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      addComment(blog.id, commentText.trim());
      setCommentText('');
    }
  };

  // Convert markdown-like content to simple HTML rendering
  const renderContentHtml = () => {
    // Basic markdown parser
    return blog.content
      .replace(/##\s+(.+)/g, (_, title) => {
        const id = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
        return `<h2 class="text-headline-md font-headline-md text-on-surface mt-12 mb-4" id="${id}">${title}</h2>`;
      })
      .replace(/###\s+(.+)/g, '<h3 class="text-xl font-bold text-on-surface mt-8 mb-3">$1</h3>')
      .replace(/`([^`]+)`/g, '<code class="font-mono text-[14px] bg-surface-container px-1.5 py-0.5 rounded text-primary">$1</code>')
      .replace(/\`\`\`(\w+)?\n([\s\S]+?)\`\`\`/g, (_, lang, code) => {
        return `
          <div class="code-block p-4 mb-8 bg-surface-container-low border border-outline-variant rounded-lg overflow-x-auto">
            <div class="flex justify-between items-center mb-3 border-b border-outline-variant/30 pb-2">
              <span class="text-label-sm text-on-surface-variant font-mono text-[12px] uppercase">${lang || 'code'}</span>
              <button class="text-label-sm text-primary hover:underline">Copy</button>
            </div>
            <pre class="font-mono text-[14px] text-on-surface-variant leading-relaxed">${code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
          </div>
        `;
      })
      .split('\n\n')
      .map(p => {
        if (p.trim().startsWith('<h2') || p.trim().startsWith('<h3') || p.trim().startsWith('<div class="code-block"')) {
          return p;
        }
        return `<p class="mb-6 text-on-surface-variant text-body-md leading-relaxed">${p}</p>`;
      })
      .join('');
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 flex flex-col lg:flex-row gap-8 text-on-surface">
      {/* Central Content Column */}
      <div className="flex-1 max-w-[800px] mx-auto w-full">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-label-sm text-on-surface-variant mb-6">
          <Link to="/" className="hover:text-primary">Trang chủ</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <Link to="/blogs" className="hover:text-primary">Bài hướng dẫn</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface truncate max-w-[200px] md:max-w-none">{blog.title}</span>
        </nav>

        {/* Article Header */}
        <header className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-label-sm">
              #{blog.category.name.replace('Lập trình ', '')}
            </span>
            {blog.tags.map(tag => (
              <span key={tag.id} className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full font-label-sm">
                #{tag.name}
              </span>
            ))}
          </div>
          
          <h1 className="font-headline-lg text-headline-lg text-on-surface mb-6 leading-tight">
            {blog.title}
          </h1>

          <div className="flex items-center justify-between py-6 border-y border-outline-variant">
            <div className="flex items-center gap-4">
              {blog.author.avatar ? (
                <img
                  src={blog.author.avatar}
                  alt={blog.author.fullName}
                  className="w-12 h-12 rounded-full object-cover border border-outline-variant"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-lg">
                  {blog.author.fullName.charAt(0)}
                </div>
              )}
              <div>
                <p className="font-label-md text-on-surface">{blog.author.fullName}</p>
                <p className="text-label-sm text-on-surface-variant">{blog.author.bio || 'Tác giả tại TechBlog'}</p>
              </div>
            </div>
            <div className="text-right text-label-sm text-on-surface-variant space-y-1">
              <p className="flex items-center justify-end gap-1">
                <span className="material-symbols-outlined text-[16px]">calendar_today</span> {formatDate(blog.publishedAt || blog.createdAt)}
              </p>
              <p className="flex items-center justify-end gap-1">
                <span className="material-symbols-outlined text-[16px]">schedule</span> {calculateReadingTime(blog.content)} phút đọc
              </p>
            </div>
          </div>
        </header>

        {/* Hero Cover Image */}
        {blog.thumbnail && (
          <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-12 shadow-lg">
            <img
              alt={blog.title}
              className="w-full h-full object-cover"
              src={blog.thumbnail}
            />
          </div>
        )}

        {/* Article Content */}
        <article
          className="prose prose-lg max-w-none font-body-md text-on-surface-variant leading-relaxed"
          dangerouslySetInnerHTML={{ __html: renderContentHtml() }}
        />

        {/* Action Bar */}
        <div className="flex items-center justify-between py-8 border-y border-outline-variant mb-12 mt-12">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all group ${
                hasLiked ? 'bg-primary/10 text-primary' : 'bg-surface-container hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined group-hover:text-primary">thumb_up</span>
              <span className="font-label-md">{blog.likes}</span>
            </button>
            <button
              onClick={() => document.getElementById('comment-input')?.focus()}
              className="flex items-center gap-2 px-4 py-2 bg-surface-container hover:bg-surface-container-high rounded-full transition-all group"
            >
              <span className="material-symbols-outlined group-hover:text-primary">chat_bubble</span>
              <span className="font-label-md">{postComments.length}</span>
            </button>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-label-sm text-on-surface-variant">Chia sẻ:</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('Đã sao chép liên kết vào Clipboard!');
              }}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container hover:bg-primary-fixed hover:text-primary transition-all"
              title="Chia sẻ bài viết"
            >
              <span className="material-symbols-outlined">share</span>
            </button>
            <button
              onClick={() => alert('Đã bookmark bài viết!')}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-container hover:bg-primary-fixed hover:text-primary transition-all"
              title="Lưu bookmark"
            >
              <span className="material-symbols-outlined">bookmark</span>
            </button>
          </div>
        </div>

        {/* Prev/Next Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
          {prevPost ? (
            <Link
              to={`/blogs/${prevPost.slug}`}
              className="p-6 rounded-xl border border-outline-variant hover:border-primary transition-all group bg-surface-container-low"
            >
              <p className="text-label-sm text-on-surface-variant mb-2">← Bài trước</p>
              <h4 className="font-headline-md text-[18px] group-hover:text-primary transition-colors line-clamp-1">
                {prevPost.title}
              </h4>
            </Link>
          ) : (
            <div className="p-6 rounded-xl border border-outline-variant bg-surface-container-low opacity-40">
              <p className="text-label-sm text-on-surface-variant mb-2">← Bài trước</p>
              <h4 className="font-headline-md text-[18px]">Không có bài viết trước</h4>
            </div>
          )}

          {nextPost ? (
            <Link
              to={`/blogs/${nextPost.slug}`}
              className="p-6 rounded-xl border border-outline-variant hover:border-primary transition-all group bg-surface-container-low text-right"
            >
              <p className="text-label-sm text-on-surface-variant mb-2">Bài kế tiếp →</p>
              <h4 className="font-headline-md text-[18px] group-hover:text-primary transition-colors line-clamp-1">
                {nextPost.title}
              </h4>
            </Link>
          ) : (
            <div className="p-6 rounded-xl border border-outline-variant bg-surface-container-low opacity-40 text-right">
              <p className="text-label-sm text-on-surface-variant mb-2">Bài kế tiếp →</p>
              <h4 className="font-headline-md text-[18px]">Không có bài viết sau</h4>
            </div>
          )}
        </div>

        {/* Comments Section */}
        <section className="mb-16">
          <h3 className="text-headline-md font-headline-md text-on-surface mb-8">
            Bình luận ({postComments.length})
          </h3>
          <div className="space-y-8">
            {postComments.map(comment => (
              <div key={comment.id} className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold">
                  {comment.userName.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="bg-surface-container p-4 rounded-2xl rounded-tl-none border border-outline-variant/30">
                    <div className="flex justify-between mb-2">
                      <span className="font-label-md text-primary">{comment.userName}</span>
                      <span className="text-label-sm text-on-surface-variant">{formatDate(comment.createdAt)}</span>
                    </div>
                    <p className="text-body-md text-on-surface">{comment.content}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Comment Form */}
            <div className="flex gap-4 border-t border-outline-variant pt-8">
              <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center border border-outline-variant">
                <span className="material-symbols-outlined text-on-surface-variant">person</span>
              </div>
              <form onSubmit={handleCommentSubmit} className="flex-1">
                <textarea
                  id="comment-input"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  disabled={!currentUser}
                  className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-4 text-body-md focus:ring-2 focus:ring-primary focus:outline-none min-h-[100px] text-on-surface"
                  placeholder={currentUser ? "Viết bình luận của bạn..." : "Đăng nhập để bình luận..."}
                />
                <div className="flex justify-between items-center mt-3">
                  {!currentUser && (
                    <span className="text-label-sm text-error">Bạn chưa đăng nhập.</span>
                  )}
                  <button
                    type="submit"
                    disabled={!currentUser || !commentText.trim()}
                    className="bg-primary text-on-primary font-label-md py-2 px-6 rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity ml-auto"
                  >
                    Gửi bình luận
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>

      {/* Sidebar Right (TOC & Related) */}
      <aside className="w-full lg:w-[300px] shrink-0">
        <div className="sticky top-20 flex flex-col gap-6">
          {/* Table of Contents */}
          {headings.length > 0 && (
            <div className="p-5 bg-surface-container-low rounded-2xl border border-outline-variant">
              <h3 className="font-label-md text-on-surface mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-primary">list</span> MỤC LỤC
              </h3>
              <ul className="space-y-2 text-label-md text-on-surface-variant">
                {headings.map((h, idx) => (
                  <li key={idx}>
                    <a
                      href={`#${h.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`block hover:text-primary transition-colors ${idx === 0 ? 'text-primary font-bold border-l-2 border-primary pl-3' : 'pl-4'}`}
                    >
                      {idx + 1}. {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Related Posts */}
          <div className="p-5 bg-surface-container-low rounded-2xl border border-outline-variant">
            <h3 className="font-label-md text-on-surface mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-primary">recommend</span> BÀI VIẾT LIÊN QUAN
            </h3>
            <div className="space-y-4">
              {relatedPosts.length > 0 ? (
                relatedPosts.map(post => (
                  <Link key={post.id} to={`/blogs/${post.slug}`} className="group block">
                    <p className="text-label-sm text-primary mb-1">#{post.category.name.replace('Lập trình ', '')}</p>
                    <h4 className="font-label-md text-on-surface group-hover:text-primary transition-colors leading-snug">
                      {post.title}
                    </h4>
                  </Link>
                ))
              ) : (
                <p className="text-on-surface-variant italic text-label-sm">Không có bài viết liên quan.</p>
              )}
            </div>
          </div>

          {/* Mini CTA */}
          <div className="p-5 bg-primary-fixed border border-primary/20 rounded-2xl relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-headline-md text-[18px] text-primary mb-2">Học Backend Pro?</h3>
              <p className="text-label-md text-on-surface-variant mb-4">
                Nhận lộ trình học tập và code mẫu miễn phí qua email hàng tuần.
              </p>
              <button
                onClick={() => alert('Đăng ký nhận lộ trình học thành công!')}
                type="button"
                className="w-full bg-primary text-on-primary py-2 rounded-lg font-label-md"
              >
                Đăng ký ngay
              </button>
            </div>
            <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-[100px] opacity-10 text-primary">
              school
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default BlogDetailPage;
