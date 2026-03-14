import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ArticleDetail } from './pages/ArticleDetail';
import { CategoryPage } from './pages/CategoryPage';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/page/:page" element={<HomePage />} />
          <Route path="/article/:slug" element={<ArticleDetail />} />
          <Route path="/category/:category" element={<CategoryPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
