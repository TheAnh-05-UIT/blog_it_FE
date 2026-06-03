import React from 'react';
import { Link } from 'react-router-dom';

export const UserFooter: React.FC = () => {
  return (
    <footer className="w-full py-8 mt-auto flex flex-col items-center gap-4 bg-surface-container-high border-t border-outline-variant text-on-surface">
      <div className="flex gap-8">
        <Link to="#" className="text-on-surface-variant hover:text-primary font-label-sm text-label-sm transition-colors">Quyền riêng tư</Link>
        <Link to="#" className="text-on-surface-variant hover:text-primary font-label-sm text-label-sm transition-colors">Điều khoản</Link>
        <Link to="#" className="text-on-surface-variant hover:text-primary font-label-sm text-label-sm transition-colors">Sitemap</Link>
      </div>
      <p className="font-label-sm text-label-sm text-primary">© 2024 TechBlog. Nền tảng hướng dẫn CNTT hiện đại.</p>
    </footer>
  );
};

export default UserFooter;
