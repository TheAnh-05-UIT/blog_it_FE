export interface User {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: 'admin' | 'user';
  avatar?: string;
  title?: string;
  bio?: string;
  createdAt: string;
}
