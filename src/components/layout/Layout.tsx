import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Sidebar } from './Sidebar';
import { BackToTop } from '../common/BackToTop';
import { useSidebar } from '../../hooks/useSidebar';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { width, toggleSidebar } = useSidebar();

  return (
    <div className="relative">
      {/* 侧边栏 */}
      <Sidebar width={width} />

      {/* 主容器 */}
      <div className="w-[800px] mx-auto px-[2rem]" style={{ paddingRight: `${width}px` }}>
        {/* 头部 */}
        <Header />

        {/* 页面内容 */}
        {children}

        {/* 页脚 */}
        <Footer />

        {/* 右侧按钮栏 */}
        <div className="fixed bottom-[20px] right-[20px] w-[32px] h-[84px]">
          {/* 个人信息切换按钮 */}
          <span
            className="inline-block cursor-pointer w-[32px] h-[32px] bg-[url('/images/personal.png')] text-center leading-[32px]"
            onClick={toggleSidebar}
            title="切换侧边栏"
          />
          
          {/* 返回顶部按钮由 BackToTop 组件处理 */}
        </div>
        
        <BackToTop />
      </div>
    </div>
  );
}
