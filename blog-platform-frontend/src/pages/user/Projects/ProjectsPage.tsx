import React from 'react';

export const ProjectsPage: React.FC = () => {
  const handleActionClick = (action: string) => {
    alert(`Chức năng '${action}' đang được phát triển. Cảm ơn bạn!`);
  };

  return (
    <div className="pt-20 px-8 pb-12 flex flex-col bg-background text-on-surface">
      {/* Header Section */}
      <section className="py-12 flex flex-col gap-4">
        <h2 className="font-display-lg text-display-lg max-w-3xl leading-tight text-on-surface">
          Khám phá các <span className="text-primary">Dự án Công nghệ</span> Mã nguồn mở.
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Nơi hội tụ những dự án thực tế từ cộng đồng TechBlog. Từ Web App hiện đại đến hệ thống AI thông minh, hãy bắt đầu xây dựng tương lai ngay hôm nay.
        </p>
      </section>

      {/* Projects Grid Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        
        {/* Project Card 1 */}
        <div className="flex flex-col rounded-xl overflow-hidden glass-card transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] group cursor-pointer">
          <div className="aspect-video relative overflow-hidden">
            <img
              alt="Dashboard UI"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent"></div>
          </div>
          <div className="p-6 flex flex-col gap-4 flex-1">
            <div className="flex justify-between items-start">
              <h3 className="font-headline-md text-headline-md text-on-surface">Nexus Dashboard</h3>
              <span className="bg-primary/10 text-primary border border-primary/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                V1.2.0
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
              Một nền tảng quản trị thông minh dành cho doanh nghiệp, tích hợp phân tích dữ liệu thời gian thực và tự động hóa quy trình.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#ReactJS</span>
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#Tailwind</span>
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#TypeScript</span>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => handleActionClick('GitHub - Nexus Dashboard')}
                className="flex-1 flex items-center justify-center gap-2 border border-outline-variant py-2 rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-container transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">code</span>
                GitHub
              </button>
              <button
                onClick={() => handleActionClick('Live Demo - Nexus Dashboard')}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-on-primary py-2 rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">rocket_launch</span>
                Live Demo
              </button>
            </div>
          </div>
        </div>

        {/* Project Card 2 */}
        <div className="flex flex-col rounded-xl overflow-hidden glass-card transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] group cursor-pointer">
          <div className="aspect-video relative overflow-hidden">
            <img
              alt="AI Vision"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              src="https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=600"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent"></div>
          </div>
          <div className="p-6 flex flex-col gap-4 flex-1">
            <div className="flex justify-between items-start">
              <h3 className="font-headline-md text-headline-md text-on-surface">VisionAI Core</h3>
              <span className="bg-secondary-container/20 text-secondary border border-secondary/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                Mã nguồn mở
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
              Engine xử lý hình ảnh dựa trên AI mạnh mẽ, hỗ trợ nhận diện đối tượng và phân loại nội dung tự động với độ trễ thấp.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#Python</span>
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#PyTorch</span>
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#FastAPI</span>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => handleActionClick('GitHub - VisionAI Core')}
                className="flex-1 flex items-center justify-center gap-2 border border-outline-variant py-2 rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-container transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">code</span>
                GitHub
              </button>
              <button
                onClick={() => handleActionClick('Live Demo - VisionAI Core')}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-on-primary py-2 rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">rocket_launch</span>
                Live Demo
              </button>
            </div>
          </div>
        </div>

        {/* Project Card 3 */}
        <div className="flex flex-col rounded-xl overflow-hidden glass-card transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] group cursor-pointer">
          <div className="aspect-video relative overflow-hidden">
            <img
              alt="Fintech App"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent"></div>
          </div>
          <div className="p-6 flex flex-col gap-4 flex-1">
            <div className="flex justify-between items-start">
              <h3 className="font-headline-md text-headline-md text-on-surface">SwiftPay Mobile</h3>
              <span className="bg-tertiary-fixed text-on-tertiary-fixed-variant border border-tertiary/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider">
                Beta
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
              Ứng dụng ví điện tử với bảo mật sinh trắc học và thanh toán QR code tốc độ cao, tối ưu hóa cho trải nghiệm người dùng mobile.
            </p>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#Flutter</span>
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#Firebase</span>
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#Dart</span>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => handleActionClick('GitHub - SwiftPay Mobile')}
                className="flex-1 flex items-center justify-center gap-2 border border-outline-variant py-2 rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-container transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">code</span>
                GitHub
              </button>
              <button
                onClick={() => handleActionClick('Live Demo - SwiftPay Mobile')}
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-on-primary py-2 rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">rocket_launch</span>
                Live Demo
              </button>
            </div>
          </div>
        </div>

        {/* Project Card 4 (Bento Style/Asymmetric) */}
        <div className="md:col-span-2 flex flex-col md:flex-row rounded-xl overflow-hidden glass-card transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] group min-h-[320px] cursor-pointer">
          <div className="md:w-1/2 relative overflow-hidden h-64 md:h-auto">
            <img
              alt="Server Architecture"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              src="https://images.unsplash.com/photo-1597852074816-d933c4d2b988?w=600"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/20 hidden md:block"></div>
          </div>
          <div className="md:w-1/2 p-8 flex flex-col gap-5 justify-center">
            <div className="flex items-center gap-3">
              <h3 className="font-headline-md text-headline-md text-on-surface">ArchiStack Dev Kit</h3>
              <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-[10px] font-bold tracking-widest">
                HOT
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Bộ công cụ chuẩn hóa cấu trúc dự án Microservices, giúp các đội ngũ phát triển khởi tạo dự án nhanh gấp 5 lần với Kubernetes và Docker được cấu hình sẵn.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#Go</span>
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#Kubernetes</span>
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#Docker</span>
              <span className="bg-surface-container-high px-3 py-1 rounded-full text-label-sm font-label-sm text-on-surface-variant">#gRPC</span>
            </div>
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => handleActionClick('Documentation - ArchiStack')}
                className="px-6 flex items-center gap-2 border border-outline-variant py-2 rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-container transition-colors"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">folder_open</span>
                Tài liệu
              </button>
              <button
                onClick={() => handleActionClick('Install - ArchiStack')}
                className="px-6 flex items-center gap-2 bg-primary text-on-primary py-2 rounded-lg font-label-md text-label-md hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
                type="button"
              >
                <span className="material-symbols-outlined text-[20px]">download</span>
                Cài đặt
              </button>
            </div>
          </div>
        </div>

        {/* Project Card 5 (Community Focus) */}
        <div className="flex flex-col rounded-xl overflow-hidden glass-card transition-all duration-300 hover:-translate-y-2 group cursor-pointer">
          <div className="p-6 flex flex-col h-full gap-5">
            <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-2">
              <span className="material-symbols-outlined text-primary text-32px">groups</span>
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md text-on-surface">CodeShare Community</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                Dự án mã nguồn mở được đóng góp bởi 50+ thành viên, cung cấp các đoạn code mẫu tối ưu cho 10+ ngôn ngữ lập trình phổ biến.
              </p>
            </div>
            <div className="flex items-center gap-4 mt-auto border-t border-outline-variant pt-6">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-surface-container-high overflow-hidden">
                  <img
                    alt="User 1"
                    className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50"
                  />
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-surface-container-high overflow-hidden">
                  <img
                    alt="User 2"
                    className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=50"
                  />
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-surface-container-lowest bg-surface-container-high flex items-center justify-center text-[10px] font-bold text-on-surface bg-surface-container">
                  +48
                </div>
              </div>
              <span className="text-label-sm font-label-sm text-on-surface-variant italic">
                Thành viên tham gia
              </span>
            </div>
            <button
              onClick={() => handleActionClick('Join CodeShare Community')}
              className="w-full flex items-center justify-center gap-2 border border-outline-variant py-2.5 rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-container transition-all group-hover:border-primary group-hover:text-primary"
              type="button"
            >
              Tham gia ngay
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mt-20 py-16 bg-surface-container-low rounded-2xl border border-outline-variant relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col items-center text-center gap-6 px-4">
          <h2 className="font-headline-lg text-headline-lg max-w-xl text-on-surface">
            Bạn có một dự án thú vị?
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
            Chia sẻ dự án của bạn với cộng đồng TechBlog để nhận phản hồi và kết nối với các lập trình viên khác.
          </p>
          <button
            onClick={() => handleActionClick('Gửi dự án của bạn')}
            type="button"
            className="bg-primary text-on-primary px-10 py-3 rounded-full font-headline-md text-headline-md shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
          >
            Gửi Dự Án Của Bạn
          </button>
        </div>
      </section>

      {/* Contextual FAB */}
      <button
        onClick={() => handleActionClick('Tạo dự án mới')}
        type="button"
        className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-on-primary rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all z-50 group"
      >
        <span className="material-symbols-outlined text-[28px] group-hover:rotate-12 transition-transform">
          add
        </span>
        <div className="absolute right-16 bg-surface-container text-on-surface px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-outline-variant text-label-md">
          Tạo dự án mới
        </div>
      </button>
    </div>
  );
};

export default ProjectsPage;
