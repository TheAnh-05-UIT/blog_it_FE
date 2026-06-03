import React, { useState } from 'react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      alert(`Cảm ơn ${formData.name}! Đội ngũ TechBlog đã nhận được lời nhắn từ bạn.`);
      setFormData({ name: '', email: '', message: '' });
    } else {
      alert('Vui lòng điền đầy đủ tất cả thông tin.');
    }
  };

  return (
    <div className="pt-6 pb-12 px-10 flex-1 max-w-[1000px] mx-auto w-full text-on-surface">
      <div className="mb-12 text-center">
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Liên hệ với TechBlog</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          Bạn muốn đề xuất hợp tác, đóng góp bài viết, hoặc có bất kỳ câu hỏi nào? Hãy gửi lời nhắn cho chúng tôi.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="md:col-span-7 bg-surface-container-lowest border border-outline-variant p-8 rounded-2xl shadow-sm space-y-6">
          <h3 className="font-headline-md font-bold mb-4">Gửi tin nhắn</h3>
          
          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-2">Họ & Tên</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Họ tên của bạn..."
              required
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40 text-on-surface"
            />
          </div>

          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-2">Địa chỉ Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="example@domain.com"
              required
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40 text-on-surface"
            />
          </div>

          <div>
            <label className="block font-label-md text-label-md text-on-surface mb-2">Lời nhắn</label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Nội dung cần liên hệ..."
              rows={5}
              required
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40 resize-none text-on-surface"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-lg hover:brightness-110 active:scale-95 transition-all flex justify-center items-center gap-2 shadow-sm"
          >
            <span className="material-symbols-outlined">send</span> Gửi lời nhắn
          </button>
        </form>

        {/* Contact Info cards */}
        <div className="md:col-span-5 space-y-6">
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl shadow-sm flex items-start gap-4">
            <span className="material-symbols-outlined text-primary text-3xl">mail</span>
            <div>
              <h4 className="font-bold text-on-surface text-label-md">Email Support</h4>
              <p className="text-on-surface-variant text-body-sm mt-1">support@techblog.vn</p>
              <p className="text-on-surface-variant text-body-sm">contact@techblog.vn</p>
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl shadow-sm flex items-start gap-4">
            <span className="material-symbols-outlined text-primary text-3xl">location_on</span>
            <div>
              <h4 className="font-bold text-on-surface text-label-md">Văn phòng chính</h4>
              <p className="text-on-surface-variant text-body-sm mt-1">Tòa nhà TechFlow, Đường số 10</p>
              <p className="text-on-surface-variant text-body-sm">Khu Công nghệ cao, Quận 9, TP. HCM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
