import React from 'react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-6 pb-12 px-10 flex-1 max-w-[800px] mx-auto w-full text-on-surface">
      <div className="mb-12 text-center">
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Về TechBlog</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Nền tảng chia sẻ và học tập công nghệ thông tin hiện đại, chuyên sâu dành cho lập trình viên Việt Nam.
        </p>
      </div>

      <div className="space-y-12">
        <section className="bg-surface-container-lowest border border-outline-variant p-8 rounded-2xl shadow-sm">
          <h3 className="text-headline-md font-bold mb-4 text-primary">Sứ mệnh của chúng tôi</h3>
          <p className="text-on-surface-variant text-body-md leading-relaxed mb-4">
            TechBlog ra đời với mục tiêu thu hẹp khoảng cách giữa lý thuyết học đường và các công nghệ thực chiến đang được áp dụng tại các doanh nghiệp SaaS hiện đại. Chúng tôi mong muốn xây dựng một cộng đồng IT cởi mở, nơi các kỹ sư phần mềm cấp cao chia sẻ tri thức thực tiễn đến các thế hệ kế tiếp.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl shadow-sm">
            <h4 className="font-bold text-headline-md mb-2">Giá trị cốt lõi</h4>
            <ul className="space-y-2 text-on-surface-variant text-body-md list-disc pl-4">
              <li><strong>Chất lượng:</strong> Bài viết được biên soạn chi tiết, có code mẫu chạy được.</li>
              <li><strong>Đơn giản:</strong> Phức tạp hóa kiến thức là dễ, đơn giản hóa nó mới là nghệ thuật.</li>
              <li><strong>Thực chiến:</strong> Trực diện giải quyết bài toán thực tế, không lý thuyết suông.</li>
            </ul>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl shadow-sm">
            <h4 className="font-bold text-headline-md mb-2">Đội ngũ kỹ sư</h4>
            <p className="text-on-surface-variant text-body-md leading-relaxed">
              Các bài hướng dẫn trên TechBlog được viết bởi đội ngũ Senior Engineers và DevOps Leads có nhiều năm kinh nghiệm làm việc tại các công ty công nghệ lớn trong và ngoài nước.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
