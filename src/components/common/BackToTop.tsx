import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
    };
  }, []);

  const scrollToTop = () => {
    if (window.scrollY === 0) return;
    
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed bottom-[20px] right-[20px] w-[32px] h-[84px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* 个人信息按钮 */}
          <span 
            className="inline-block cursor-pointer w-[32px] h-[32px] bg-[url('/images/personal.png')] text-center leading-[32px]"
          />

          {/* 返回顶部按钮 */}
          <motion.span
            className="block w-[31px] h-[32px] mt-[20px] bg-[url('/images/align_top.png')] cursor-pointer text-center leading-[32px]"
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
