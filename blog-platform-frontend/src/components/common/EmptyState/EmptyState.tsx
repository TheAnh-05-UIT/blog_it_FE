import React from 'react';

interface EmptyStateProps {
  title?: string;
  message?: string;
  icon?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'Không tìm thấy kết quả',
  message = 'Vui lòng thử lại với từ khóa khác hoặc quay lại sau.',
  icon = 'search_off'
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm my-6">
      <span className="material-symbols-outlined text-[64px] text-outline-variant mb-4">{icon}</span>
      <h3 className="text-headline-md font-bold text-on-surface mb-2">{title}</h3>
      <p className="text-on-surface-variant max-w-md">{message}</p>
    </div>
  );
};

export default EmptyState;
