import { Link } from 'react-router-dom';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  return (
    <div className="w-full border-t border-[#eee] mt-[70px] text-[#55px]">
      <div className="w-[196px] mx-auto text-center">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <Link
            key={page}
            to={page === 1 ? '/' : `/page/${page}`}
            className={`inline-block relative top-[-1px] px-[10px] mx-[10px] h-[30px] leading-[30px] border-t border-[#eee] font-sans transition-colors duration-600 ${
              page === currentPage
                ? 'bg-[#ccc] text-white'
                : 'hover:border-black cursor-pointer'
            }`}
          >
            {page}
          </Link>
        ))}
      </div>
    </div>
  );
}
