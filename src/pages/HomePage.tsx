import { ArticleCard } from '../components/article/ArticleCard';
import { Pagination } from '../components/common/Pagination';
import { articles } from '../data/articles';

interface HomePageProps {
  currentPage?: number;
}

export function HomePage({ currentPage = 1 }: HomePageProps) {
  // 每页显示的文章数量
  const ARTICLES_PER_PAGE = 8;
  
  // 计算分页
  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);
  const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
  const endIndex = startIndex + ARTICLES_PER_PAGE;
  const currentArticles = articles.slice(startIndex, endIndex);

  return (
    <main className="min-h-[600px] animate-webload">
      {/* 文章列表 */}
      <div>
        {currentArticles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>

      {/* 分页 */}
      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </main>
  );
}
