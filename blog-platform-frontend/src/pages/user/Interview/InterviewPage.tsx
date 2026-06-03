import React, { useState, useMemo } from 'react';

interface QuestionItem {
  id: string;
  category: 'frontend' | 'backend' | 'devops';
  question: string;
  answer: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export const InterviewPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'frontend' | 'backend' | 'devops'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const questions: QuestionItem[] = [
    {
      id: 'q-1',
      category: 'frontend',
      question: 'Phân biệt useMemo và useCallback trong React?',
      answer: 'useMemo trả về một giá trị đã được tính toán (memoized value), trong khi useCallback trả về định nghĩa của một callback function (memoized callback). Cả hai đều nhận dependency array và chỉ chạy lại/tạo lại khi dependencies thay đổi.',
      difficulty: 'medium'
    },
    {
      id: 'q-2',
      category: 'frontend',
      question: 'React Server Components (RSC) hoạt động thế nào?',
      answer: 'RSC cho phép component render trực tiếp trên server thay vì ở client. Kết quả render (dạng JSON đặc biệt) được gửi về trình duyệt, giảm kích thước JS bundle và cho phép truy cập DB trực tiếp từ server.',
      difficulty: 'hard'
    },
    {
      id: 'q-3',
      category: 'backend',
      question: 'REST API và gRPC khác biệt nhau như thế nào?',
      answer: 'REST chủ yếu sử dụng JSON qua HTTP/1.1, dễ đọc nhưng payload lớn. gRPC sử dụng Protocol Buffers qua HTTP/2, nhị phân hóa dữ liệu nên tốc độ cực nhanh, hỗ trợ streaming hai chiều và định nghĩa contract nghiêm ngặt.',
      difficulty: 'hard'
    },
    {
      id: 'q-4',
      category: 'backend',
      question: 'Redis Caching hoạt động theo chiến lược Cache-Aside như thế nào?',
      answer: 'Khi có request, ứng dụng kiểm tra cache trước. Nếu hit, trả về luôn. Nếu miss, truy vấn DB, lưu kết quả vào cache kèm TTL (Time-To-Live), sau đó mới trả về client. Giúp giảm tải tối đa cho DB.',
      difficulty: 'medium'
    },
    {
      id: 'q-5',
      category: 'devops',
      question: 'Docker container khác gì Virtual Machine?',
      answer: 'VM ảo hóa toàn bộ phần cứng và chạy một OS riêng độc lập, tiêu tốn tài nguyên. Container chia sẻ chung OS Kernel với Host và chỉ cô lập các process ở tầng user space, khởi động trong vài mili giây và dung lượng nhẹ.',
      difficulty: 'easy'
    }
  ];

  const filteredQuestions = useMemo(() => {
    if (activeTab === 'all') return questions;
    return questions.filter(q => q.category === activeTab);
  }, [activeTab]);

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const getDiffColor = (diff: string) => {
    switch (diff) {
      case 'easy':
        return 'bg-green-100 text-green-700';
      case 'medium':
        return 'bg-blue-100 text-blue-700';
      case 'hard':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="pt-6 pb-12 px-10 flex-1 max-w-[1000px] mx-auto w-full text-on-surface">
      <div className="mb-12">
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Chuẩn bị phỏng vấn IT</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Tổng hợp các câu hỏi phỏng vấn thường gặp tại các tập đoàn công nghệ lớn, chia theo chuyên mục và độ khó kèm lời giải thích chi tiết.
        </p>
      </div>

      {/* Tabs Menu */}
      <div className="flex border-b border-outline-variant mb-8 gap-4">
        {['all', 'frontend', 'backend', 'devops'].map(tab => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab as any); setExpandedId(null); }}
            className={`pb-3 font-label-md text-label-md capitalize border-b-2 transition-all ${
              activeTab === tab
                ? 'text-primary border-primary font-bold'
                : 'text-on-surface-variant border-transparent hover:text-primary'
            }`}
          >
            {tab === 'all' ? 'Tất cả' : tab}
          </button>
        ))}
      </div>

      {/* Questions Stack */}
      <div className="space-y-4">
        {filteredQuestions.map(q => {
          const isExpanded = expandedId === q.id;
          
          return (
            <div
              key={q.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm"
            >
              <div
                onClick={() => toggleExpand(q.id)}
                className="p-6 flex justify-between items-center cursor-pointer hover:bg-surface-container-low transition-colors"
              >
                <div className="flex items-center gap-4">
                  <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${getDiffColor(q.difficulty)}`}>
                    {q.difficulty}
                  </span>
                  <h4 className="font-headline-md text-[18px] text-on-surface font-semibold">
                    {q.question}
                  </h4>
                </div>
                <span className="material-symbols-outlined text-on-surface-variant transition-transform duration-300">
                  {isExpanded ? 'expand_less' : 'expand_more'}
                </span>
              </div>

              {isExpanded && (
                <div className="px-6 pb-6 pt-2 border-t border-outline-variant/30 bg-surface-container-low/20">
                  <p className="text-on-surface-variant text-body-md leading-relaxed whitespace-pre-wrap">
                    {q.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InterviewPage;
