import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../../app/store';

export const CategoriesPage: React.FC = () => {
  const { categories } = useAppStore();
  const navigate = useNavigate();

  const handleCategoryClick = (slug: string) => {
    navigate(`/blogs?category=${slug}`);
  };

  // Add category colors and descriptions
  const getCategoryStyles = (icon: string) => {
    switch (icon) {
      case 'javascript':
        return 'bg-primary/10 text-primary hover:bg-primary hover:text-on-primary border-primary/20';
      case 'smart_toy':
        return 'bg-tertiary/10 text-tertiary hover:bg-tertiary hover:text-on-tertiary border-tertiary/20';
      case 'layers':
        return 'bg-secondary/10 text-secondary hover:bg-secondary hover:text-on-secondary border-secondary/20';
      case 'terminal':
        return 'bg-surface-container-highest text-on-surface hover:bg-on-surface hover:text-background border-outline-variant';
      case 'database':
        return 'bg-primary/10 text-primary hover:bg-primary hover:text-on-primary border-primary/20';
      default:
        return 'bg-primary/10 text-primary hover:bg-primary hover:text-on-primary border-primary/20';
    }
  };

  return (
    <div className="pt-6 pb-12 px-10 flex-1 max-w-[1440px] mx-auto w-full text-on-surface">
      <div className="mb-12">
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Danh mục công nghệ</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Khám phá thư viện bài viết chuyên sâu về các công nghệ phổ biến nhất, từ phát triển ứng dụng đến cơ sở hạ tầng cloud.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => {
          const styles = getCategoryStyles(cat.icon || '');
          
          return (
            <div
              key={cat.id}
              onClick={() => handleCategoryClick(cat.slug)}
              className="group relative bg-surface-container-lowest border border-outline-variant rounded-xl p-6 transition-all duration-300 hover:shadow-xl cursor-pointer overflow-hidden hover:border-primary"
            >
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className={`p-3 rounded-lg transition-all duration-300 ${styles}`}>
                      <span className="material-symbols-outlined text-[32px]">
                        {cat.icon || 'deployed_code'}
                      </span>
                    </div>
                    <span className="font-label-sm text-label-sm text-primary bg-primary/10 px-2 py-1 rounded">
                      {cat.postCount || 10} bài viết
                    </span>
                  </div>
                  <h3 className="font-headline-md text-headline-md mb-2 group-hover:text-primary transition-colors text-on-surface">
                    {cat.name}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {cat.description || 'Tổng hợp các hướng dẫn, tài liệu và thực hành tốt nhất.'}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Promotion / CTA Section */}
      <section className="mt-20 p-0.5 bg-gradient-to-r from-primary/20 via-secondary/20 to-tertiary/20 rounded-2xl">
        <div className="bg-surface-container-lowest rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 border border-outline-variant shadow-sm">
          <div className="max-w-xl">
            <h4 className="font-headline-md text-headline-md mb-4 text-on-surface">
              Chưa tìm thấy danh mục bạn cần?
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              Chúng tôi liên tục cập nhật các chủ đề mới dựa trên yêu cầu từ cộng đồng. Hãy đề xuất chủ đề bạn muốn học hoặc tham gia viết bài cùng đội ngũ chuyên gia của TechBlog.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => alert('Cảm ơn bạn đã đề xuất chủ đề!')}
                type="button"
                className="bg-primary text-on-primary px-6 py-2.5 rounded-lg font-label-md text-label-md hover:shadow-lg hover:shadow-primary/20 transition-all"
              >
                Gửi đề xuất
              </button>
              <button
                onClick={() => navigate('/blogs')}
                type="button"
                className="border border-outline text-on-surface px-6 py-2.5 rounded-lg font-label-md text-label-md hover:bg-surface-container transition-all"
              >
                Tìm kiếm sâu hơn
              </button>
            </div>
          </div>
          <div className="w-full md:w-64 h-64 bg-surface-container-high rounded-xl overflow-hidden relative border border-outline-variant shrink-0">
            <img
              className="w-full h-full object-cover"
              src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=400"
              alt="Developer suggestion"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent opacity-40"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CategoriesPage;
