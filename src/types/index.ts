export interface Article {
  id: string;
  slug: string;
  title: string;
  category: ArticleCategory[];
  summary: string;
  content: string;
  date: string;
  author: string;
  coverImage?: string;
}

export type ArticleCategory = '随笔' | '影评' | '书评' | '感悟' | '回忆';

export interface AuthorInfo {
  name: string;
  title: string;
  location: string;
  blog: string;
  email: string;
  avatar: string;
  socialLinks: {
    linkedin?: string;
    github?: string;
    douban?: string;
    facebook?: string;
  };
}

export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}
