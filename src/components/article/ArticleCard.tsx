import { Link } from 'react-router-dom';
import type { Article } from '../../types';

interface ArticleCardProps {
  article: Article;
}

const categoryColors: Record<string, string> = {
  '随笔': 'bg-[#91a7d0]',
  '影评': 'bg-[#fea852]',
  '书评': 'bg-[#ea5a50]',
  '感悟': 'bg-[#8d5abb]',
  '回忆': 'bg-[#e67e22]',
};

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <div className="p-[2rem_1.5rem] bg-[#efefef] mb-[2rem] rounded-[15px] border border-dotted border-[#777] shadow-[0_0_10px_2px_rgba(136,136,136,0.5)]">
      {/* 标题 */}
      <h1 className="text-[#07b] text-[3rem] my-[2rem]">{article.title}</h1>

      {/* 分类标签 */}
      <p className="relative">
        {article.category.map((cat) => (
          <code
            key={cat}
            className={`py-[4px] px-[4px] rounded-[5px] text-white font-bold ${
              categoryColors[cat] || 'bg-gray-500'
            }`}
          >
            {cat}
          </code>
        ))}
      </p>

      <hr className="my-[1rem]" />

      {/* 摘要 */}
      <p className="relative py-[1rem] leading-[2.5rem] text-[1.6rem] font-sans text-[#33px]">
        {article.summary}
      </p>

      {/* 更多按钮 */}
      <Link
        to={`/article/${article.slug}`}
        className="block w-[9rem] h-[2.8rem] text-white border-2 border-black text-center leading-[2.8rem] mx-auto mt-[4.8rem] bg-black font-sans transition-all duration-300 hover:bg-white hover:text-black text-[1.2rem]"
      >
        更多 »
      </Link>
    </div>
  );
}
