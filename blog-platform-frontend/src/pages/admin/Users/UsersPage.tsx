import React from 'react';
import { mockUsers } from '../../../mocks/users';

export const UsersPage: React.FC = () => {
  return (
    <div className="pt-4 px-6 pb-8 flex-1 text-on-surface">
      <h2 className="text-headline-md font-bold mb-6">Quản lý người dùng</h2>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-surface-container/30 border-b border-outline-variant">
              <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">Họ và Tên</th>
              <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">Email</th>
              <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-24">Vai trò</th>
              <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-32">Ngày đăng ký</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {mockUsers.map(u => (
              <tr key={u.id} className="hover:bg-surface-container-low transition-colors">
                <td className="px-4 py-3 align-middle font-semibold text-primary whitespace-nowrap">{u.fullName}</td>
                <td className="px-4 py-3 align-middle text-on-surface-variant truncate max-w-[200px]">{u.email}</td>
                <td className="px-4 py-3 align-middle text-[11px] text-outline capitalize">{u.role}</td>
                <td className="px-4 py-3 align-middle text-[11px] text-outline whitespace-nowrap">{u.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersPage;
