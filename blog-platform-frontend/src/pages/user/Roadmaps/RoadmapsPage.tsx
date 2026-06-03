import React, { useState, useMemo } from 'react';

interface RoadmapItem {
  id: string;
  name: string;
  category: 'software' | 'cloud' | 'data';
  categoryLabel: string;
  duration: string;
  image: string;
  description: string;
  checklist: string[];
  isPopular?: boolean;
  isAll?: boolean;
}

export const RoadmapsPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'software' | 'cloud' | 'data'>('all');
  const [sortOption, setSortOption] = useState<'popular' | 'duration'>('popular');
  const [selectedRoadmap, setSelectedRoadmap] = useState<RoadmapItem | null>(null);

  const roadmaps: RoadmapItem[] = [
    {
      id: 'rm-1',
      name: 'Frontend Developer',
      category: 'software',
      categoryLabel: 'Phát triển phần mềm',
      duration: '6-8 tháng',
      image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=500',
      description: 'Lộ trình toàn diện để làm chủ giao diện web hiện đại với React, Vue hoặc Angular.',
      checklist: ['HTML, CSS & JavaScript ES6+', 'Frameworks (React / Vue / Angular)', 'Build Tools & State Management'],
      isPopular: true
    },
    {
      id: 'rm-2',
      name: 'Backend Developer',
      category: 'software',
      categoryLabel: 'Phát triển phần mềm',
      duration: '8-10 tháng',
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500',
      description: 'Xây dựng nền tảng vững chắc cho hệ thống, API và quản trị cơ sở dữ liệu quy mô lớn.',
      checklist: ['Node.js, Go, Python hoặc Java', 'SQL & NoSQL Databases', 'Microservices & System Design']
    },
    {
      id: 'rm-3',
      name: 'Full Stack Developer',
      category: 'software',
      categoryLabel: 'Phát triển phần mềm',
      duration: '12-14 tháng',
      image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=500',
      description: 'Làm chủ cả Front-end và Back-end để trở thành kỹ sư phần mềm đa năng.',
      checklist: ['Javascript Ecosystem (MERN / MEAN)', 'Deployment & Cloud Basics', 'Agile & Software Architecture'],
      isAll: true
    },
    {
      id: 'rm-4',
      name: 'DevOps Engineer',
      category: 'cloud',
      categoryLabel: 'Hạ tầng & Cloud',
      duration: '10-12 tháng',
      image: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=500',
      description: 'Cầu nối giữa phát triển và vận hành hệ thống, tối ưu hóa quy trình triển khai phần mềm.',
      checklist: ['Docker & Kubernetes (K8s)', 'CI/CD Pipelines (Jenkins, Gitlab)', 'Infrastructure as Code (Terraform)']
    },
    {
      id: 'rm-5',
      name: 'Cloud Engineer',
      category: 'cloud',
      categoryLabel: 'Hạ tầng & Cloud',
      duration: '8-10 tháng',
      image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=500',
      description: 'Làm chủ các nền tảng điện toán đám mây hàng đầu như AWS, Azure và Google Cloud.',
      checklist: ['Cloud Services (Compute, Storage)', 'Serverless Architecture', 'Networking & Security in Cloud']
    },
    {
      id: 'rm-6',
      name: 'Cyber Security Engineer',
      category: 'cloud',
      categoryLabel: 'Hạ tầng & Cloud',
      duration: '12-16 tháng',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500',
      description: 'Bảo vệ hệ thống và dữ liệu khỏi các mối đe dọa an ninh mạng phức tạp hiện nay.',
      checklist: ['Ethical Hacking & Pen Testing', 'Network & Crypto Fundamentals', 'Compliance & Risk Management']
    },
    {
      id: 'rm-7',
      name: 'Data Engineer',
      category: 'data',
      categoryLabel: 'Dữ liệu & AI',
      duration: '10-12 tháng',
      image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=500',
      description: 'Xây dựng và tối ưu hóa hệ thống xử lý dữ liệu quy mô cực lớn cho AI và Analytics.',
      checklist: ['Big Data (Hadoop, Spark)', 'Data Warehousing (Snowflake, Redshift)', 'ETL Pipelines & Data Orchestration']
    }
  ];

  const filteredRoadmaps = useMemo(() => {
    let result = roadmaps;
    if (filter !== 'all') {
      result = result.filter(r => r.category === filter);
    }
    
    // Sort option
    if (sortOption === 'duration') {
      result.sort((a, b) => {
        const getMonths = (str: string) => parseInt(str.split('-')[0]) || 0;
        return getMonths(a.duration) - getMonths(b.duration);
      });
    }
    
    return result;
  }, [filter, sortOption]);

  return (
    <main className="pt-6 pb-16 px-8 min-h-screen text-on-surface">
      {/* Hero Section */}
      <section className="mb-12 relative overflow-hidden rounded-3xl p-12 bg-surface-container text-on-surface border border-outline-variant">
        <div className="relative z-10 max-w-2xl">
          <h2 className="font-display-lg text-display-lg mb-4 text-on-surface">
            Định hướng tương lai IT của bạn
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
            Tổng hợp các lộ trình học tập bài bản, từ con số 0 đến khi trở thành chuyên gia trong các lĩnh vực hot nhất ngành công nghệ thông tin.
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => alert('Chọn một lộ trình bên dưới để xem chi tiết curriculum.')}
              type="button"
              className="px-6 py-3 bg-primary text-on-primary font-label-md rounded-xl hover:shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-2"
            >
              Bắt đầu ngay <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
            <button
              onClick={() => alert('Đội ngũ cố vấn sẽ liên hệ bạn qua email trong 24h.')}
              type="button"
              className="px-6 py-3 border border-outline text-on-surface font-label-md rounded-xl hover:bg-surface-container-high transition-all"
            >
              Tư vấn lộ trình
            </button>
          </div>
        </div>
        <div className="absolute -right-20 -top-20 w-96 h-96 bg-primary/5 blur-[100px] rounded-full"></div>
        <div className="absolute -right-10 bottom-0 opacity-10 pointer-events-none">
          <span className="material-symbols-outlined text-[300px] text-primary" style={{ fontVariationSettings: "'FILL' 0" }}>
            map
          </span>
        </div>
      </section>

      {/* Filters & Sort */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setFilter('all')}
            type="button"
            className={`px-4 py-1.5 text-label-sm rounded-full transition-all ${
              filter === 'all'
                ? 'bg-primary text-on-primary'
                : 'border border-outline-variant text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Tất cả
          </button>
          <button
            onClick={() => setFilter('software')}
            type="button"
            className={`px-4 py-1.5 text-label-sm rounded-full transition-all ${
              filter === 'software'
                ? 'bg-primary text-on-primary'
                : 'border border-outline-variant text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Phát triển phần mềm
          </button>
          <button
            onClick={() => setFilter('cloud')}
            type="button"
            className={`px-4 py-1.5 text-label-sm rounded-full transition-all ${
              filter === 'cloud'
                ? 'bg-primary text-on-primary'
                : 'border border-outline-variant text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Hạ tầng & Cloud
          </button>
          <button
            onClick={() => setFilter('data')}
            type="button"
            className={`px-4 py-1.5 text-label-sm rounded-full transition-all ${
              filter === 'data'
                ? 'bg-primary text-on-primary'
                : 'border border-outline-variant text-on-surface-variant hover:bg-surface-container-high'
            }`}
          >
            Dữ liệu & AI
          </button>
        </div>
        
        <div className="flex items-center gap-2 text-on-surface-variant">
          <span className="text-label-sm uppercase tracking-wider">Sắp xếp:</span>
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as any)}
            className="bg-transparent border-none text-label-md text-primary focus:ring-0 cursor-pointer outline-none"
          >
            <option value="popular">Phổ biến nhất</option>
            <option value="duration">Thời gian học</option>
          </select>
        </div>
      </div>

      {/* Roadmap Cards Grid */}
      <div className="roadmap-grid">
        {filteredRoadmaps.map(roadmap => (
          <div
            key={roadmap.id}
            className={`glass-card rounded-xl overflow-hidden group hover:border-primary transition-all duration-300 flex flex-col ${
              roadmap.isPopular ? 'border-primary/40 shadow-sm' : ''
            } ${roadmap.isAll ? 'glow-primary border-primary/40' : ''}`}
          >
            <div className="h-40 overflow-hidden relative">
              <img
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                src={roadmap.image}
                alt={roadmap.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
              {roadmap.isPopular && (
                <div className="absolute bottom-4 left-4">
                  <span className="bg-primary-container text-primary text-[10px] font-bold px-2 py-0.5 rounded border border-primary/30 uppercase tracking-tighter">
                    PHỔ BIẾN
                  </span>
                </div>
              )}
              {roadmap.isAll && (
                <div className="absolute top-4 right-4">
                  <span className="bg-primary text-on-primary text-[10px] font-bold px-2 py-1 rounded shadow-lg uppercase">
                    TOÀN DIỆN
                  </span>
                </div>
              )}
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-2">
                {roadmap.name}
              </h3>
              <p className="text-on-surface-variant text-label-md mb-6 line-clamp-2">
                {roadmap.description}
              </p>
              
              <div className="space-y-3 mb-6">
                {roadmap.checklist.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                    <span className="text-label-md text-on-surface">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-auto pt-6 border-t border-outline-variant flex items-center justify-between">
                <div className="flex items-center gap-1 text-on-surface-variant">
                  <span className="material-symbols-outlined text-sm">schedule</span>
                  <span className="text-label-sm">{roadmap.duration}</span>
                </div>
                <button
                  onClick={() => setSelectedRoadmap(roadmap)}
                  className="text-primary font-label-md hover:underline flex items-center gap-1"
                  type="button"
                >
                  Chi tiết <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal Dialog */}
      {selectedRoadmap && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedRoadmap(null)}
              type="button"
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[24px]">close</span>
            </button>
            
            <div className="mb-6">
              <span className="text-label-sm text-primary uppercase font-bold tracking-widest block mb-2">
                LỘ TRÌNH CHI TIẾT
              </span>
              <h3 className="text-headline-md font-bold text-on-surface mb-2">
                {selectedRoadmap.name}
              </h3>
              <p className="text-on-surface-variant text-body-md">
                Thời gian học ước tính: <span className="text-primary font-bold">{selectedRoadmap.duration}</span>
              </p>
            </div>

            <div className="space-y-4 mb-6">
              <h4 className="font-label-md text-on-surface uppercase tracking-wider border-b border-outline-variant pb-2">
                Chương trình học đề xuất:
              </h4>
              <ol className="space-y-3 list-decimal pl-4 text-on-surface-variant text-body-md">
                <li><strong>Giai đoạn 1:</strong> Nền tảng cốt lõi và tư duy căn bản (Tháng 1-2)</li>
                <li><strong>Giai đoạn 2:</strong> Công cụ nâng cao và Frameworks chuyên ngành (Tháng 3-5)</li>
                <li><strong>Giai đoạn 3:</strong> Dự án thực tế, Deploy, và Tối ưu hệ thống (Tháng 6+)</li>
              </ol>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => { alert('Đăng ký lớp học thành công!'); setSelectedRoadmap(null); }}
                type="button"
                className="flex-1 bg-primary text-on-primary py-2.5 rounded-lg font-label-md text-label-md hover:opacity-90"
              >
                Đăng ký học
              </button>
              <button
                onClick={() => setSelectedRoadmap(null)}
                type="button"
                className="flex-1 border border-outline-variant py-2.5 rounded-lg font-label-md text-label-md text-on-surface hover:bg-surface-container"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default RoadmapsPage;
