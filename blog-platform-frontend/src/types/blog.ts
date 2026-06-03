import { Category } from './category';
import { Tag } from './tag';
import { User } from './user';

export interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  summary: string;
  thumbnail?: string;
  category: Category;
  tags: Tag[];
  author: User;
  status: 'published' | 'draft' | 'pending';
  views: number;
  likes: number;
  commentsCount: number;
  createdAt: string;
  publishedAt?: string;
  seoTitle?: string;
  seoDescription?: string;
}
