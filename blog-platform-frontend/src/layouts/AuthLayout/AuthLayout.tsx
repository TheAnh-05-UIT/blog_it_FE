import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4 relative overflow-hidden font-body-md">
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]"></div>

      <div className="w-full max-w-[440px] z-10">
        <div className="mb-8 text-center">
          <Link to="/">
            <h1 className="text-headline-lg font-headline-lg font-extrabold text-primary mb-2">TechBlog</h1>
          </Link>
          <p className="text-body-md text-on-surface-variant">IT Tutorial Platform</p>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 shadow-xl">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
