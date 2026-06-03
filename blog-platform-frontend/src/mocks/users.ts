import { User } from '../types/user';

export const mockUsers: User[] = [
  {
    id: 'usr-1',
    username: 'nguyenquan',
    fullName: 'Nguyễn Minh Quân',
    email: 'quan.nguyen@techflow.vn',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    title: 'Senior Backend Engineer tại TechFlow',
    bio: 'Đam mê xây dựng các hệ thống phân tán chịu tải lớn và chia sẻ kiến thức với cộng đồng lập trình viên.',
    createdAt: '2023-01-15'
  },
  {
    id: 'usr-2',
    username: 'longnguyen',
    fullName: 'Nguyễn Long',
    email: 'long.nguyen@techblog.vn',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    title: 'Frontend Specialist',
    bio: 'Chuyên gia tối ưu hóa hiệu năng React và xây dựng UI/UX cao cấp.',
    createdAt: '2023-03-22'
  },
  {
    id: 'usr-3',
    username: 'huytran',
    fullName: 'Trần Huy',
    email: 'huy.tran@techblog.vn',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    title: 'DevOps & Cloud Engineer',
    bio: 'Thích tự động hóa mọi thứ bằng CI/CD, Docker, và Kubernetes.',
    createdAt: '2023-05-10'
  }
];
