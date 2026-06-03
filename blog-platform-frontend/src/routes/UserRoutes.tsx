import React from 'react';
import { RouteObject, Navigate, useParams } from 'react-router-dom';
import HomePage from '../pages/user/Home/HomePage';
import BlogListPage from '../pages/user/Blogs/BlogListPage';
import BlogDetailPage from '../pages/user/BlogDetail/BlogDetailPage';
import CategoriesPage from '../pages/user/Categories/CategoriesPage';
import TagsPage from '../pages/user/Tags/TagsPage';
import ProjectsPage from '../pages/user/Projects/ProjectsPage';
import RoadmapsPage from '../pages/user/Roadmaps/RoadmapsPage';
import InterviewPage from '../pages/user/Interview/InterviewPage';
import AboutPage from '../pages/user/About/AboutPage';
import ContactPage from '../pages/user/Contact/ContactPage';

const CategoryRedirect: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={`/blogs?category=${slug}`} replace />;
};

const TagRedirect: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={`/blogs?tag=${slug}`} replace />;
};

export const userRoutes: RouteObject[] = [
  {
    path: '',
    element: <HomePage />,
  },
  {
    path: 'blogs',
    element: <BlogListPage />,
  },
  {
    path: 'blogs/:slug',
    element: <BlogDetailPage />,
  },
  {
    path: 'categories',
    element: <CategoriesPage />,
  },
  {
    path: 'categories/:slug',
    element: <CategoryRedirect />,
  },
  {
    path: 'tags',
    element: <TagsPage />,
  },
  {
    path: 'tags/:slug',
    element: <TagRedirect />,
  },
  {
    path: 'projects',
    element: <ProjectsPage />,
  },
  {
    path: 'roadmaps',
    element: <RoadmapsPage />,
  },
  {
    path: 'interview',
    element: <InterviewPage />,
  },
  {
    path: 'about',
    element: <AboutPage />,
  },
  {
    path: 'contact',
    element: <ContactPage />,
  },
];

export default userRoutes;
