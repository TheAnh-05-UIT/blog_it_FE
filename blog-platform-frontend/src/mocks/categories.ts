import { Category } from '../types/category';

export const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Lập trình Frontend',
    slug: 'lap-trinh-frontend',
    description: 'HTML, CSS, JS, ReactJS, VueJS và các công cụ phát triển giao diện.',
    icon: 'javascript',
    postCount: 42
  },
  {
    id: 'cat-2',
    name: 'Lập trình Backend',
    slug: 'lap-trinh-backend',
    description: 'Node.js, Spring Boot, Go, Python và thiết kế hệ thống cơ sở dữ liệu.',
    icon: 'deployed_code',
    postCount: 124
  },
  {
    id: 'cat-3',
    name: 'DevOps & Linux',
    slug: 'devops-linux',
    description: 'Docker, Kubernetes, CI/CD pipelines và quản trị hệ điều hành Linux.',
    icon: 'terminal',
    postCount: 15
  },
  {
    id: 'cat-4',
    name: 'Cơ sở dữ liệu',
    slug: 'co-so-du-lieu',
    description: 'MySQL, PostgreSQL, MongoDB, Redis và tối ưu hóa truy vấn dữ liệu.',
    icon: 'database',
    postCount: 28
  },
  {
    id: 'cat-5',
    name: 'AI & Machine Learning',
    slug: 'ai-machine-learning',
    description: 'Neural Networks, NLP, Computer Vision và tích hợp AI vào ứng dụng thực tế.',
    icon: 'smart_toy',
    postCount: 86
  }
];
