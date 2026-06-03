import React from 'react';

export const AnalyticsPage: React.FC = () => {
  return (
    <div className="pt-4 px-6 pb-8 flex-1 text-on-surface">
      <h2 className="text-headline-md font-bold mb-6">Thống kê hệ thống</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-surface-container-lowest p-6 border border-outline-variant rounded-xl shadow-sm">
          <h3 className="text-[18px] font-bold mb-4">Traffic Source</h3>
          <div className="h-48 bg-surface-container-low rounded-lg flex items-center justify-center italic text-on-surface-variant">
            [Biểu đồ nguồn traffic: Organic Search 65%, Direct 20%, Social 15%]
          </div>
        </div>
        <div className="bg-surface-container-lowest p-6 border border-outline-variant rounded-xl shadow-sm">
          <h3 className="text-[18px] font-bold mb-4">Top Categories</h3>
          <div className="h-48 bg-surface-container-low rounded-lg flex items-center justify-center italic text-on-surface-variant">
            [Biểu đồ danh mục phổ biến: Backend 45%, Frontend 35%, DevOps 20%]
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
