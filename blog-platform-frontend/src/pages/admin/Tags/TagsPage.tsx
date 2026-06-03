import React from 'react';
import { useAppStore } from '../../../app/store';

export const TagsPage: React.FC = () => {
  const { tags } = useAppStore();
  
  return (
    <div className="pt-4 px-6 pb-8 flex-1 text-on-surface">
      <h2 className="text-headline-md font-bold mb-6">Quản lý thẻ (Tags)</h2>
      <div className="bg-surface-container-lowest p-6 border border-outline-variant rounded-xl shadow-sm">
        <ul className="divide-y divide-outline-variant">
          {tags.map(t => (
            <li key={t.id} className="py-3 flex justify-between items-center">
              <span className="font-semibold text-primary">#{t.name}</span>
              <span className="text-label-sm text-on-surface-variant">Slug: {t.slug} ({t.postCount || 0} bài viết)</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TagsPage;
