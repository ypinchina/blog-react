import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { NavItem } from '../../types';

const navItems: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '书评', href: '/category/books' },
  { label: '影评', href: '/category/movies' },
  { label: '心之随笔', href: '/category/thoughts' },
  { label: 'follow me', href: '#contactMe' },
];

export function Header() {
  const location = useLocation();

  return (
    <motion.header
      className="border-t-[5px] border-black mb-[30px] animate-webload"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, delay: 1 }}
    >
      {/* Logo 区域 */}
      <div className="w-[260px] h-[300px] mx-auto mt-[10px] mb-[20px]">
        <div className="mx-auto">
          <picture>
            <source srcSet="/images/dendoh.jpg" media="(min-width: 40em)" />
            <img 
              src="/images/dendoh_m.jpg" 
              alt="Logo"
              className="block mx-auto rounded-full transition-transform duration-1000 ease-in-out hover:rotate-[360deg]"
            />
          </picture>
        </div>
        <h2 className="text-white bg-black text-center mx-auto text-[1.5rem] w-[18rem] rounded-[2rem_0] py-[3px] mt-[20px]">
          PengYi 的空中楼阁
        </h2>
      </div>

      {/* 导航栏 */}
      <nav className="pt-[30px]">
        <ul className="text-center">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href || 
                           (item.href !== '/' && location.pathname.startsWith(item.href));
            
            return (
              <li
                key={item.label}
                className="inline-block text-[20px] text-center font-bold mx-[1.2rem] relative"
                style={{
                  textShadow: '1px 1px #ccc, 2px 3px rgba(174, 226, 217, 0.8)',
                }}
              >
                <Link
                  to={item.href}
                  className={`text-[#fefefe] transition-colors duration-400 ${
                    isActive ? 'text-[#9d69d5]' : ''
                  } hover:text-[#9d69d5]`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </motion.header>
  );
}
