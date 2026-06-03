import React from 'react';

export const MediaPage: React.FC = () => {
  const images = [
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400',
    'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=400',
    'https://images.unsplash.com/photo-1618401471353-b98aedd07871?w=400',
    'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400',
    'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400'
  ];

  return (
    <div className="pt-4 px-6 pb-8 flex-1 text-on-surface">
      <h2 className="text-headline-md font-bold mb-6">Thư viện Media</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-surface-container-lowest p-6 border border-outline-variant rounded-xl shadow-sm">
        {images.map((img, idx) => (
          <div key={idx} className="aspect-square rounded-lg overflow-hidden border border-outline-variant group relative cursor-pointer">
            <img src={img} alt={`Media ${idx}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="material-symbols-outlined text-white">delete</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaPage;
