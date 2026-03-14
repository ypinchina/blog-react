import { authorInfo } from '../../data/author';

interface SidebarProps {
  width: number;
}

export function Sidebar({ width }: SidebarProps) {
  return (
    <aside
      className="fixed right-0 top-0 bottom-0 bg-gradient-to-b from-[#fea852] to-[#ccc] overflow-hidden font-sans"
      style={{ width: `${width}px` }}
    >
      <div className="w-[285px] h-[304px]">
        {/* 头像 */}
        <div className="block mx-auto mb-[50px] w-[150px] h-[150px]">
          <img
            src={authorInfo.avatar}
            alt={authorInfo.name}
            className="block mx-auto mt-[50px] border border-dashed border-[#333]"
            width="150"
            height="150"
          />
        </div>

        {/* 个人信息 */}
        <ul className="w-[240px] mx-auto text-[14px] leading-[20px]">
          <li className="py-[8px] font-bold">一只跃跃欲试的前端攻城狮</li>
          <li className="py-[8px] flex items-center">
            <span className="inline-block w-[15px] h-[15px] mr-[5px] bg-[url('/images/person.ico')]"></span>
            : PengYi
          </li>
          <li className="py-[8px] flex items-center">
            <span className="inline-block w-[14px] h-[15px] mr-[5px] bg-[url('/images/location.ico')]"></span>
            : NanChang
          </li>
          <li className="py-[8px] flex items-center">
            <span className="inline-block w-[15px] h-[15px] mr-[5px] bg-[url('/images/blog.ico')]"></span>
            : <a 
                href={authorInfo.blog} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#22px] underline hover:text-red-600"
              >
                小易的博客 (技术向)
              </a>
          </li>
          <li className="py-[8px] flex items-center">
            <span className="inline-block w-[15px] h-[14px] mr-[5px] bg-[url('/images/Nmail.ico')]"></span>
            : <a 
                href={`mailto:${authorInfo.email}`}
                title="send me emails"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#22px] underline hover:text-red-600"
              >
                {authorInfo.email}
              </a>
          </li>
        </ul>
      </div>
    </aside>
  );
}
