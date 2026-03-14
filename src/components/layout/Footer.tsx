import { authorInfo } from '../../data/author';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#33px] mt-[100px] h-[190px]" id="contactMe">
      <ul className="h-[150px] mx-auto flex justify-center flex-wrap">
        {/* LinkedIn */}
        {authorInfo.socialLinks.linkedin && (
          <li className="w-[48px] h-[48px] inline-block mx-[50px] my-[50px] transition-transform duration-600 ease-in hover:rotate-x-180">
            <a
              href={authorInfo.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="Follow me on the LinkedIn"
              className="inline-block w-[48px] h-[48px] bg-[url('/images/LinkedIn.png')]"
            />
          </li>
        )}

        {/* Facebook */}
        {authorInfo.socialLinks.facebook && (
          <li className="w-[48px] h-[48px] inline-block mx-[50px] my-[50px] transition-transform duration-600 ease-in hover:rotate-x-180">
            <a
              href={authorInfo.socialLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              title="Follow me on the Facebook"
              className="inline-block w-[48px] h-[48px] bg-[url('/images/Facebook.png')]"
            />
          </li>
        )}

        {/* GitHub */}
        {authorInfo.socialLinks.github && (
          <li className="w-[48px] h-[48px] inline-block mx-[50px] my-[50px] transition-transform duration-600 ease-in hover:rotate-x-180">
            <a
              href={authorInfo.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              title="Follow me on the Github"
              className="inline-block w-[48px] h-[48px] bg-[url('/images/github.png')]"
            />
          </li>
        )}

        {/* Douban */}
        {authorInfo.socialLinks.douban && (
          <li className="w-[48px] h-[48px] inline-block mx-[50px] my-[50px] transition-transform duration-600 ease-in hover:rotate-x-180">
            <a
              href={authorInfo.socialLinks.douban}
              target="_blank"
              rel="noopener noreferrer"
              title="Follow me on the douban"
              className="inline-block w-[48px] h-[48px] bg-[url('/images/douban.png')]"
            />
          </li>
        )}

        {/* Email */}
        <li className="w-[48px] h-[48px] inline-block mx-[50px] my-[50px] transition-transform duration-600 ease-in hover:rotate-x-180">
          <a
            href={`mailto:${authorInfo.email}`}
            title="send me emails"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-[48px] h-[48px] bg-[url('/images/mail.png')]"
          />
        </li>
      </ul>

      <p className="text-center text-[15px] text-white font-bold mt-[60px]">
        © {currentYear} - by PengYi
      </p>
    </footer>
  );
}
