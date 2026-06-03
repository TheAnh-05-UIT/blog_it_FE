import { RouteObject } from 'react-router-dom';
import DashboardPage from '../pages/admin/Dashboard/DashboardPage';
import PostsPage from '../pages/admin/Posts/PostsPage';
import CreatePostPage from '../pages/admin/Posts/CreatePostPage';
import CategoriesPage from '../pages/admin/Categories/CategoriesPage';
import TagsPage from '../pages/admin/Tags/TagsPage';
import CommentsPage from '../pages/admin/Comments/CommentsPage';
import MediaPage from '../pages/admin/Media/MediaPage';
import UsersPage from '../pages/admin/Users/UsersPage';
import AnalyticsPage from '../pages/admin/Analytics/AnalyticsPage';
import SettingsPage from '../pages/admin/Settings/SettingsPage';

export const adminRoutes: RouteObject[] = [
  {
    path: 'dashboard',
    element: <DashboardPage />,
  },
  {
    path: 'posts',
    element: <PostsPage />,
  },
  {
    path: 'posts/create',
    element: <CreatePostPage />,
  },
  {
    path: 'posts/edit/:id',
    element: <CreatePostPage />,
  },
  {
    path: 'categories',
    element: <CategoriesPage />,
  },
  {
    path: 'tags',
    element: <TagsPage />,
  },
  {
    path: 'comments',
    element: <CommentsPage />,
  },
  {
    path: 'media',
    element: <MediaPage />,
  },
  {
    path: 'users',
    element: <UsersPage />,
  },
  {
    path: 'analytics',
    element: <AnalyticsPage />,
  },
  {
    path: 'settings',
    element: <SettingsPage />,
  },
];

export default adminRoutes;
