import { useParams, Link } from 'react-router-dom';
import { articles, page2Articles } from '../data/articles';

export function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  
  // 合并所有文章
  const allArticles = [...articles, ...page2Articles];
  const article = allArticles.find(a => a.slug === slug);

  if (!article) {
    return (
      <div className="text-center py-[100px]">
        <h1 className="text-[3rem] text-[#33px]">文章未找到</h1>
        <Link to="/" className="text-[#07b] underline mt-[20px] inline-block">
          返回首页
        </Link>
      </div>
    );
  }

  const categoryColors: Record<string, string> = {
    '随笔': 'bg-[#91a7d0]',
    '影评': 'bg-[#fea852]',
    '书评': 'bg-[#ea5a50]',
    '感悟': 'bg-[#8d5abb]',
    '回忆': 'bg-[#e67e22]',
  };

  return (
    <main className="min-h-[600px] animate-webload">
      <article className="p-[2rem_1.5rem] bg-[#efefef] mb-[2rem] rounded-[15px] border border-dotted border-[#777] shadow-[0_0_10px_2px_rgba(136,136,136,0.5)]">
        {/* 标题 */}
        <h1 className="text-[#07b] text-[3rem] my-[2rem]">{article.title}</h1>

        {/* 分类标签 */}
        <p className="relative">
          {article.category.map((cat) => (
            <code
              key={cat}
              className={`py-[4px] px-[4px] rounded-[5px] text-white font-bold mr-[5px] ${
                categoryColors[cat] || 'bg-gray-500'
              }`}
            >
              {cat}
            </code>
          ))}
        </p>

        <hr className="my-[1rem]" />

        {/* 文章内容 */}
        <div className="relative py-[1rem] leading-[2.5rem] text-[1.6rem] font-sans text-[#33px] whitespace-pre-wrap">
          {article.content}
        </div>

        {/* 作者和日期 */}
        <div className="text-right mt-[2rem] text-[1.4rem] text-[#66px]">
          <p>{article.author} 记于 {article.date}</p>
        </div>

        {/* 返回按钮 */}
        <Link
          to="/"
          className="block w-[100px] h-[30px] text-black border-2 border-white rounded-[5px] text-center leading-[30px] mt-[20px] bg-[#f3d10e] font-sans transition-all duration-300 hover:bg-black hover:text-white text-[13px] font-bold"
        >
          « 返回
        </Link>
      </article>
    </main>
  );
}
