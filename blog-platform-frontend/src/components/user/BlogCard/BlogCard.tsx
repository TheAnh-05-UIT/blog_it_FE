import React from 'react';
import { Link } from 'react-router-dom';
import { Blog } from '../../../types/blog';
import { formatDate } from '../../../utils/formatDate';
import { getInitials } from '../../../utils/helpers';

interface BlogCardProps {
  blog: Blog;
  horizontal?: boolean;
}

export const BlogCard: React.FC<BlogCardProps> = ({ blog, horizontal = false }) => {
  const authorInitials = getInitials(blog.author.fullName);

  if (horizontal) {
    return (
      <article className="flex flex-col md:flex-row gap-8 bg-surface-container-lowest p-6 rounded-xl border border-outline-variant hover:border-primary transition-all">
        <div className="w-full md:w-64 h-48 flex-shrink-0 rounded-lg overflow-hidden">
          <Link to={`/blogs/${blog.slug}`}>
            <img
              alt={blog.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              src={blog.thumbnail || 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=400'}
            />
          </Link>
        </div>
        <div className="flex-1 flex flex-col">
          <div className="flex items-center gap-3 text-label-sm mb-3">
            <span className="text-primary font-bold uppercase">{blog.category.name}</span>
            <span className="text-on-surface-variant">•</span>
            <span className="text-on-surface-variant">{formatDate(blog.publishedAt || blog.createdAt)}</span>
          </div>
          <Link to={`/blogs/${blog.slug}`}>
            <h4 className="font-headline-md text-headline-md text-on-surface mb-3 hover:text-primary transition-colors">
              {blog.title}
            </h4>
          </Link>
          <p className="text-on-surface-variant text-body-md mb-4 flex-1 line-clamp-2">
            {blog.summary}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {blog.tags.map((tag) => (
              <span key={tag.id} className="px-2 py-1 bg-surface-container text-on-surface-variant rounded font-code-sm text-code-sm">
                #{tag.name}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between mt-auto">
            <div className="flex items-center gap-2">
              {blog.author.avatar ? (
                <img
                  src={blog.author.avatar}
                  alt={blog.author.fullName}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-xs">
                  {authorInitials}
                </div>
              )}
              <span className="text-label-md font-label-md text-on-surface">{blog.author.fullName}</span>
            </div>
            <div className="flex items-center gap-4 text-on-surface-variant">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">visibility</span>
                <span className="text-label-sm">{blog.views >= 1000 ? `${(blog.views / 1000).toFixed(1)}k` : blog.views}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">thumb_up</span>
                <span className="text-label-sm">{blog.likes}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">comment</span>
                <span className="text-label-sm">{blog.commentsCount}</span>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-surface-container-lowest rounded-xl overflow-hidden border border-outline-variant hover:border-primary hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="h-56 overflow-hidden relative">
        <Link to={`/blogs/${blog.slug}`}>
          <img
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            src={blog.thumbnail || 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=400'}
            alt={blog.title}
          />
        </Link>
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-primary text-white px-3 py-1 rounded text-label-sm font-label-sm uppercase tracking-wider">
            {blog.category.name}
          </span>
        </div>
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-3 mb-4">
          {blog.author.avatar ? (
            <img
              src={blog.author.avatar}
              alt={blog.author.fullName}
              className="w-6 h-6 rounded-full object-cover"
            />
          ) : (
            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-[10px]">
              {authorInitials}
            </div>
          )}
          <span className="text-label-sm font-label-sm text-on-surface-variant">
            {blog.author.fullName} • {formatDate(blog.publishedAt || blog.createdAt)}
          </span>
        </div>
        <Link to={`/blogs/${blog.slug}`}>
          <h2 className="text-headline-md font-headline-md text-on-surface group-hover:text-primary transition-colors mb-3 line-clamp-2">
            {blog.title}
          </h2>
        </Link>
        <p className="text-body-md font-body-md text-on-surface-variant mb-6 line-clamp-3">
          {blog.summary}
        </p>
        <div className="mt-auto flex justify-between items-center">
          <div className="flex gap-2">
            {blog.tags.slice(0, 2).map((tag) => (
              <span key={tag.id} className="text-label-sm font-label-sm text-primary font-bold">
                #{tag.name}
              </span>
            ))}
          </div>
          <Link to={`/blogs/${blog.slug}`} className="flex items-center">
            <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
