import React from 'react';
import { useAppStore } from '../../../app/store';

export const CommentsPage: React.FC = () => {
  const { comments } = useAppStore();
  
  return (
    <div className="pt-4 px-6 pb-8 flex-1 text-on-surface">
      <h2 className="text-headline-md font-bold mb-6">Quản lý bình luận (Comments)</h2>
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[500px]">
          <thead>
            <tr className="bg-surface-container/30 border-b border-outline-variant">
              <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">Người viết</th>
              <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap">Nội dung</th>
              <th className="px-4 py-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider whitespace-nowrap w-32">Ngày bình luận</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {comments.map(c => (
              <tr key={c.id} className="hover:bg-surface-container-low transition-colors group">
                <td className="px-4 py-3 align-middle font-semibold text-primary">{c.userName}</td>
                <td className="px-4 py-3 align-middle text-on-surface-variant"><p className="line-clamp-2 text-label-sm">{c.content}</p></td>
                <td className="px-4 py-3 align-middle text-label-sm text-outline whitespace-nowrap">{c.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CommentsPage;
