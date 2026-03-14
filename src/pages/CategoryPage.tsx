import { useParams, Link } from 'react-router-dom';
import { ArticleCard } from '../components/article/ArticleCard';
import { articles, page2Articles } from '../data/articles';
import type { ArticleCategory } from '../types';

const categoryMap: Record<string, ArticleCategory[]> = {
  books: ['书评'],
  movies: ['影评'],
  thoughts: ['随笔', '感悟'],
};

export function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  
  const categories = categoryMap[category || ''] || [];
  
  // 合并所有文章并过滤
  const allArticles = [...articles, ...page2Articles];
  const filteredArticles = allArticles.filter(article =>
    article.category.some(cat => categories.includes(cat))
  );

  const categoryTitles: Record<string, string> = {
    books: '书评',
    movies: '影评',
    thoughts: '心之随笔',
  };

  return (
    <main className="min-h-[600px] animate-webload">
      <h1 className="text-[3rem] text-[#07b] text-center my-[2rem]">
        {categoryTitles[category || ''] || '分类'}
      </h1>

      {filteredArticles.length === 0 ? (
        <div className="text-center py-[100px]">
          <p className="text-[1.6rem] text-[#33px]">暂无文章</p>
          <Link to="/" className="text-[#07b] underline mt-[20px] inline-block">
            返回首页
          </Link>
        </div>
      ) : (
        <div>
          {filteredArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}
    </main>
  );
}
