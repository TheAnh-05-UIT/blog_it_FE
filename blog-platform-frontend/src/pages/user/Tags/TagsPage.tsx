import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../../app/store';

export const TagsPage: React.FC = () => {
  const { tags } = useAppStore();
  const navigate = useNavigate();
  const [filterText, setFilterText] = useState('');

  const handleTagClick = (slug: string) => {
    navigate(`/blogs?tag=${slug}`);
  };

  const filteredTags = useMemo(() => {
    return tags.filter(t => t.name.toLowerCase().includes(filterText.toLowerCase()));
  }, [tags, filterText]);

  return (
    <div className="pt-6 pb-12 px-10 flex-1 max-w-[1000px] mx-auto w-full text-on-surface">
      <div className="mb-12">
        <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Từ khóa & Thẻ phổ biến</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Tìm kiếm bài viết thông qua các từ khóa kỹ thuật. Hãy click vào thẻ để xem tất cả bài viết liên quan.
        </p>
      </div>

      {/* Tag search */}
      <div className="relative group mb-8 max-w-md">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
          search
        </span>
        <input
          type="text"
          placeholder="Lọc từ khóa..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:outline-none text-on-surface"
        />
      </div>

      {/* Tags cloud */}
      <div className="bg-surface-container-lowest p-8 border border-outline-variant rounded-2xl shadow-sm flex flex-wrap gap-4 justify-center items-center">
        {filteredTags.length > 0 ? (
          filteredTags.map(tag => {
            // Determine sizes based on post counts for a genuine tag cloud feel
            const count = tag.postCount || 10;
            const sizeStyle =
              count > 100
                ? 'text-body-lg px-5 py-2.5 bg-primary/10 text-primary hover:bg-primary hover:text-on-primary'
                : count > 40
                ? 'text-body-md px-4 py-2 bg-secondary/10 text-secondary hover:bg-secondary hover:text-on-secondary'
                : 'text-body-sm px-3 py-1.5 bg-surface-container text-on-surface-variant hover:border-primary hover:text-primary';

            return (
              <button
                key={tag.id}
                onClick={() => handleTagClick(tag.slug)}
                type="button"
                className={`font-semibold rounded-full border border-outline-variant/30 active:scale-95 transition-all duration-150 flex items-center gap-2 ${sizeStyle}`}
              >
                <span>#{tag.name}</span>
                <span className="text-[10px] bg-white/50 dark:bg-black/20 px-2 py-0.5 rounded-full">
                  {count}
                </span>
              </button>
            );
          })
        ) : (
          <p className="text-on-surface-variant italic py-6">Không tìm thấy thẻ nào khớp với từ khóa của bạn.</p>
        )}
      </div>
    </div>
  );
};

export default TagsPage;
