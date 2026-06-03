import React, { createContext, useContext, useState, useEffect } from 'react';
import { Blog } from '../types/blog';
import { Category } from '../types/category';
import { Tag } from '../types/tag';
import { Comment } from '../types/comment';
import { User } from '../types/user';
import { mockBlogs } from '../mocks/blogs';
import { mockCategories } from '../mocks/categories';
import { mockTags } from '../mocks/tags';
import { mockUsers } from '../mocks/users';
import { getLocalStorage, setLocalStorage } from '../utils/localStorage';

interface AppStoreType {
  blogs: Blog[];
  categories: Category[];
  tags: Tag[];
  currentUser: User | null;
  comments: Comment[];
  setBlogs: React.Dispatch<React.SetStateAction<Blog[]>>;
  setCategories: React.Dispatch<React.SetStateAction<Category[]>>;
  setTags: React.Dispatch<React.SetStateAction<Tag[]>>;
  setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;
  setComments: React.Dispatch<React.SetStateAction<Comment[]>>;
  addBlog: (blog: Omit<Blog, 'id' | 'views' | 'likes' | 'commentsCount' | 'createdAt'>) => void;
  updateBlog: (id: string, updated: Partial<Blog>) => void;
  deleteBlog: (id: string) => void;
  addCategory: (name: string, slug: string, description: string, icon: string) => void;
  deleteCategory: (id: string) => void;
  addComment: (postId: string, content: string) => void;
  login: (email: string) => boolean;
  logout: () => void;
}

const AppStoreContext = createContext<AppStoreType | undefined>(undefined);

const initialComments: Comment[] = [
  {
    id: 'cmt-1',
    postId: 'TB-94810',
    userName: 'Lê Hoàng Nam',
    userAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
    content: 'Bài viết rất chi tiết! Mình đang gặp khó khăn khi xử lý retry logic trong Kafka, hy vọng bạn có thể viết thêm về phần này.',
    createdAt: '2 giờ trước'
  }
];

export const AppStoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [blogs, setBlogs] = useState<Blog[]>(() => getLocalStorage<Blog[]>('blogs_db', mockBlogs));
  const [categories, setCategories] = useState<Category[]>(() => getLocalStorage<Category[]>('categories_db', mockCategories));
  const [tags, setTags] = useState<Tag[]>(() => getLocalStorage<Tag[]>('tags_db', mockTags));
  const [comments, setComments] = useState<Comment[]>(() => getLocalStorage<Comment[]>('comments_db', initialComments));
  const [currentUser, setCurrentUser] = useState<User | null>(() => getLocalStorage<User | null>('current_user', mockUsers[0]));

  useEffect(() => {
    setLocalStorage('blogs_db', blogs);
  }, [blogs]);

  useEffect(() => {
    setLocalStorage('categories_db', categories);
  }, [categories]);

  useEffect(() => {
    setLocalStorage('tags_db', tags);
  }, [tags]);

  useEffect(() => {
    setLocalStorage('comments_db', comments);
  }, [comments]);

  useEffect(() => {
    setLocalStorage('current_user', currentUser);
  }, [currentUser]);

  const addBlog = (blogData: Omit<Blog, 'id' | 'views' | 'likes' | 'commentsCount' | 'createdAt'>) => {
    const id = 'TB-' + Math.floor(10000 + Math.random() * 90000);
    const newBlog: Blog = {
      ...blogData,
      id,
      views: 0,
      likes: 0,
      commentsCount: 0,
      createdAt: new Date().toLocaleDateString('vi-VN')
    };
    setBlogs((prev) => [newBlog, ...prev]);
  };

  const updateBlog = (id: string, updated: Partial<Blog>) => {
    setBlogs((prev) =>
      prev.map((b) => (b.id === id ? { ...b, ...updated } : b))
    );
  };

  const deleteBlog = (id: string) => {
    setBlogs((prev) => prev.filter((b) => b.id !== id));
  };

  const addCategory = (name: string, slug: string, description: string, icon: string) => {
    const newCat: Category = {
      id: 'cat-' + (categories.length + 1),
      name,
      slug,
      description,
      icon,
      postCount: 0
    };
    setCategories((prev) => [...prev, newCat]);
  };

  const deleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const addComment = (postId: string, content: string) => {
    const newCmt: Comment = {
      id: 'cmt-' + Math.floor(Math.random() * 100000),
      postId,
      userName: currentUser ? currentUser.fullName : 'Guest',
      userAvatar: currentUser?.avatar || undefined,
      content,
      createdAt: 'Vừa xong'
    };
    setComments((prev) => [newCmt, ...prev]);
    setBlogs((prev) =>
      prev.map((b) =>
        b.id === postId ? { ...b, commentsCount: b.commentsCount + 1 } : b
      )
    );
  };

  const login = (email: string) => {
    const foundUser = mockUsers.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (foundUser) {
      setCurrentUser(foundUser);
      return true;
    }
    const newUser: User = {
      id: 'usr-' + Math.floor(Math.random() * 100000),
      username: email.split('@')[0],
      fullName: email.split('@')[0].toUpperCase(),
      email,
      role: 'user',
      createdAt: new Date().toISOString()
    };
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return React.createElement(
    AppStoreContext.Provider,
    {
      value: {
        blogs,
        categories,
        tags,
        currentUser,
        comments,
        setBlogs,
        setCategories,
        setTags,
        setCurrentUser,
        setComments,
        addBlog,
        updateBlog,
        deleteBlog,
        addCategory,
        deleteCategory,
        addComment,
        login,
        logout
      }
    },
    children
  );
};

export const useAppStore = () => {
  const context = useContext(AppStoreContext);
  if (!context) {
    throw new Error('useAppStore must be used within an AppStoreProvider');
  }
  return context;
};
