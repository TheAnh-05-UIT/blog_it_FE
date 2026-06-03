import React, { useState, useEffect } from 'react';
import { getLocalStorage, setLocalStorage } from '../../../utils/localStorage';

interface BlogSettings {
  siteName: string;
  siteTitle: string;
  siteDescription: string;
  adminEmail: string;
  logoUrl: string;
  faviconUrl: string;
  postsPerPage: number;
  allowRegistration: boolean;
  enableComments: boolean;
  maintenanceMode: boolean;
  requireApproval: boolean;
  metaKeywords: string;
  googleAnalyticsId: string;
}

const defaultSettings: BlogSettings = {
  siteName: 'Stitch TechBlog',
  siteTitle: 'Nền tảng chia sẻ kiến thức IT & Lộ trình tự học lập trình',
  siteDescription: 'Đọc các bài viết chất lượng cao về Web Dev, DevOps, System Design và chuẩn bị phỏng vấn IT.',
  adminEmail: 'admin@stitch.dev',
  logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150',
  faviconUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=32',
  postsPerPage: 10,
  allowRegistration: true,
  enableComments: true,
  maintenanceMode: false,
  requireApproval: false,
  metaKeywords: 'react, tailwindcss, nextjs, devops, system design, lap trinh',
  googleAnalyticsId: 'G-XXXXXXXXXX',
};

export const SettingsPage: React.FC = () => {
  const [settings, setSettings] = useState<BlogSettings>(() => 
    getLocalStorage<BlogSettings>('blog_settings', defaultSettings)
  );
  
  const [activeTab, setActiveTab] = useState<'general' | 'seo' | 'features'>('general');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setSettings(prev => ({ ...prev, [name]: checked }));
    } else {
      setSettings(prev => ({ ...prev, [name]: name === 'postsPerPage' ? parseInt(value) || 10 : value }));
    }
  };

  const handleToggle = (name: keyof BlogSettings) => {
    setSettings(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setLocalStorage('blog_settings', settings);
      setIsSaving(false);
      setSaveSuccess(true);
      
      setTimeout(() => {
        setSaveSuccess(false);
      }, 3000);
    }, 800000 / 1000000); // around 800ms
  };

  return (
    <div className="pt-6 px-8 pb-12 flex-1 text-on-surface">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-headline-md font-bold text-on-surface">Cấu hình hệ thống</h1>
            <p className="text-body-md text-on-surface-variant">Quản lý toàn bộ thiết lập cho trang web của bạn.</p>
          </div>
          
          {saveSuccess && (
            <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-4 py-2 rounded-xl text-label-md animate-fade-in">
              <span className="material-symbols-outlined text-base">check_circle</span>
              <span>Đã lưu cấu hình thành công!</span>
            </div>
          )}
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Tabs */}
          <div className="w-full md:w-64 flex-shrink-0">
            <div className="glass-card rounded-xl p-2 bg-white dark:bg-surface-container flex flex-row md:flex-col gap-1 overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveTab('general')}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-label-md font-bold transition-all text-left whitespace-nowrap ${
                  activeTab === 'general'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-lg">settings</span>
                Cấu hình chung
              </button>
              
              <button
                type="button"
                onClick={() => setActiveTab('seo')}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-label-md font-bold transition-all text-left whitespace-nowrap ${
                  activeTab === 'seo'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-lg">search</span>
                SEO & Analytics
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('features')}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-label-md font-bold transition-all text-left whitespace-nowrap ${
                  activeTab === 'features'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-lg">toggle_on</span>
                Tính năng & Bảo mật
              </button>
            </div>
          </div>

          {/* Form Content */}
          <div className="flex-1">
            <form onSubmit={handleSubmit} className="glass-card rounded-xl p-8 bg-white dark:bg-surface-container shadow-sm space-y-6">
              
              {activeTab === 'general' && (
                <div className="space-y-6">
                  <h3 className="text-title-lg font-bold text-on-surface border-b border-outline-variant pb-3">Thiết lập tổng quan</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-label-md font-bold text-on-surface-variant" htmlFor="siteName">Tên Website</label>
                      <input
                        id="siteName"
                        name="siteName"
                        type="text"
                        value={settings.siteName}
                        onChange={handleInputChange}
                        className="bg-surface-container-low border border-outline-variant text-on-surface rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-label-md font-bold text-on-surface-variant" htmlFor="adminEmail">Email quản trị viên</label>
                      <input
                        id="adminEmail"
                        name="adminEmail"
                        type="email"
                        value={settings.adminEmail}
                        onChange={handleInputChange}
                        className="bg-surface-container-low border border-outline-variant text-on-surface rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-label-md font-bold text-on-surface-variant" htmlFor="siteTitle">Tiêu đề Website (SEO Title)</label>
                    <input
                      id="siteTitle"
                      name="siteTitle"
                      type="text"
                      value={settings.siteTitle}
                      onChange={handleInputChange}
                      className="bg-surface-container-low border border-outline-variant text-on-surface rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-label-md font-bold text-on-surface-variant" htmlFor="siteDescription">Mô tả ngắn (SEO Description)</label>
                    <textarea
                      id="siteDescription"
                      name="siteDescription"
                      rows={3}
                      value={settings.siteDescription}
                      onChange={handleInputChange}
                      className="bg-surface-container-low border border-outline-variant text-on-surface rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                    <div className="flex flex-col gap-3">
                      <label className="text-label-md font-bold text-on-surface-variant">Ảnh Logo Website</label>
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl border border-outline-variant bg-surface-container-low overflow-hidden flex items-center justify-center p-1">
                          <img src={settings.logoUrl} alt="Logo preview" className="max-w-full max-h-full object-contain" />
                        </div>
                        <input
                          name="logoUrl"
                          type="text"
                          value={settings.logoUrl}
                          onChange={handleInputChange}
                          className="flex-1 bg-surface-container-low border border-outline-variant text-on-surface rounded-xl px-4 py-2.5 text-body-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="Link ảnh Logo"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <label className="text-label-md font-bold text-on-surface-variant">Ảnh Favicon (32x32)</label>
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl border border-outline-variant bg-surface-container-low overflow-hidden flex items-center justify-center p-2">
                          <img src={settings.faviconUrl} alt="Favicon preview" className="w-8 h-8 object-contain" />
                        </div>
                        <input
                          name="faviconUrl"
                          type="text"
                          value={settings.faviconUrl}
                          onChange={handleInputChange}
                          className="flex-1 bg-surface-container-low border border-outline-variant text-on-surface rounded-xl px-4 py-2.5 text-body-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                          placeholder="Link ảnh Favicon"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'seo' && (
                <div className="space-y-6">
                  <h3 className="text-title-lg font-bold text-on-surface border-b border-outline-variant pb-3">SEO & Analytics</h3>
                  
                  <div className="flex flex-col gap-2">
                    <label className="text-label-md font-bold text-on-surface-variant" htmlFor="metaKeywords">Từ khóa SEO (Keywords, cách nhau bằng dấu phẩy)</label>
                    <input
                      id="metaKeywords"
                      name="metaKeywords"
                      type="text"
                      value={settings.metaKeywords}
                      onChange={handleInputChange}
                      placeholder="vd: react, tailwindcss, nextjs, techblog"
                      className="bg-surface-container-low border border-outline-variant text-on-surface rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-label-md font-bold text-on-surface-variant" htmlFor="googleAnalyticsId">Google Analytics ID</label>
                    <input
                      id="googleAnalyticsId"
                      name="googleAnalyticsId"
                      type="text"
                      value={settings.googleAnalyticsId}
                      onChange={handleInputChange}
                      placeholder="vd: G-XXXXXXXXXX"
                      className="bg-surface-container-low border border-outline-variant text-on-surface rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-label-md font-bold text-on-surface-variant" htmlFor="postsPerPage">Số bài viết mỗi trang hiển thị (Phân trang)</label>
                    <select
                      id="postsPerPage"
                      name="postsPerPage"
                      value={settings.postsPerPage}
                      onChange={handleInputChange}
                      className="bg-surface-container-low border border-outline-variant text-on-surface rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    >
                      <option value={5}>5 bài viết</option>
                      <option value={10}>10 bài viết</option>
                      <option value={20}>20 bài viết</option>
                      <option value={55}>55 bài viết</option>
                    </select>
                  </div>
                </div>
              )}

              {activeTab === 'features' && (
                <div className="space-y-6">
                  <h3 className="text-title-lg font-bold text-on-surface border-b border-outline-variant pb-3">Tính năng & Bảo mật</h3>

                  <div className="space-y-4">
                    {/* Toggle 1 */}
                    <div className="flex items-center justify-between p-4 bg-surface-container-low border border-outline-variant rounded-xl">
                      <div>
                        <h4 className="text-label-lg font-bold text-on-surface">Đăng ký tài khoản mới</h4>
                        <p className="text-body-sm text-on-surface-variant">Cho phép độc giả đăng ký làm thành viên viết bài/bình luận.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggle('allowRegistration')}
                        className={`w-12 h-6 flex items-center rounded-full p-1 transition-all ${
                          settings.allowRegistration ? 'bg-primary justify-end' : 'bg-outline-variant justify-start'
                        }`}
                      >
                        <span className="bg-white w-4 h-4 rounded-full shadow-md transition-all" />
                      </button>
                    </div>

                    {/* Toggle 2 */}
                    <div className="flex items-center justify-between p-4 bg-surface-container-low border border-outline-variant rounded-xl">
                      <div>
                        <h4 className="text-label-lg font-bold text-on-surface">Bật phần Bình luận</h4>
                        <p className="text-body-sm text-on-surface-variant">Cho phép bình luận bên dưới các bài viết hướng dẫn.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggle('enableComments')}
                        className={`w-12 h-6 flex items-center rounded-full p-1 transition-all ${
                          settings.enableComments ? 'bg-primary justify-end' : 'bg-outline-variant justify-start'
                        }`}
                      >
                        <span className="bg-white w-4 h-4 rounded-full shadow-md transition-all" />
                      </button>
                    </div>

                    {/* Toggle 3 */}
                    <div className="flex items-center justify-between p-4 bg-surface-container-low border border-outline-variant rounded-xl">
                      <div>
                        <h4 className="text-label-lg font-bold text-on-surface">Duyệt bài viết của thành viên</h4>
                        <p className="text-body-sm text-on-surface-variant">Bài viết mới đăng từ thành viên cần admin duyệt trước khi xuất bản.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggle('requireApproval')}
                        className={`w-12 h-6 flex items-center rounded-full p-1 transition-all ${
                          settings.requireApproval ? 'bg-primary justify-end' : 'bg-outline-variant justify-start'
                        }`}
                      >
                        <span className="bg-white w-4 h-4 rounded-full shadow-md transition-all" />
                      </button>
                    </div>

                    {/* Toggle 4 */}
                    <div className="flex items-center justify-between p-4 bg-surface-container-low border border-outline-variant rounded-xl">
                      <div>
                        <h4 className="text-label-lg font-bold text-on-surface">Chế độ bảo trì (Maintenance)</h4>
                        <p className="text-body-sm text-on-surface-variant">Tạm ngắt truy cập từ người dùng và hiển thị trang thông báo bảo trì.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleToggle('maintenanceMode')}
                        className={`w-12 h-6 flex items-center rounded-full p-1 transition-all ${
                          settings.maintenanceMode ? 'bg-error justify-end' : 'bg-outline-variant justify-start'
                        }`}
                      >
                        <span className="bg-white w-4 h-4 rounded-full shadow-md transition-all" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Submit Buttons */}
              <div className="flex justify-end gap-4 pt-6 border-t border-outline-variant">
                <button
                  type="button"
                  onClick={() => setSettings(getLocalStorage<BlogSettings>('blog_settings', defaultSettings))}
                  className="px-6 py-2.5 border border-outline-variant text-on-surface font-bold text-label-md rounded-xl hover:bg-surface-container-high transition-all bg-transparent"
                >
                  Khôi phục
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2.5 bg-primary text-on-primary font-bold text-label-md rounded-xl hover:brightness-110 active:scale-98 transition-all flex items-center gap-2"
                >
                  {isSaving ? (
                    <>
                      <span className="animate-spin border-2 border-white/30 border-t-white w-4 h-4 rounded-full inline-block" />
                      Đang lưu...
                    </>
                  ) : (
                    'Lưu cấu hình'
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
