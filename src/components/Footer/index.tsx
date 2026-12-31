import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { footerLinks, socialLinks } from '@/data/links';

const Footer = () => {
  return (
    <footer className='relative w-full max-w-[1024px] pb-6 px-2 xl:px-0 md:px-4'>
      <hr className='my-6 border-gray-200' />
      <div className='w-full flex flex-col sm:flex-row justify-between'>
        <h4 className='text-3xl font-semibold'>Let&apos;s keep in touch!</h4>
        <div className='sm:self-end self-start flex gap-10 justify-center'>
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              className='text-black dark:text-whitePrimary hover:scale-110 transition duration-300 font-medium'
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <div className='flex justify-between mb-6 items-center mt-7'>
        <div className='text-sm font-semibold py-1'>@ Made with NextJS</div>
        <div className='flex gap-3'>
          {socialLinks.map((link) => (
            <div
              key={link.href}
              className='p-[1px] rounded-full bg-linear-to-r from-green-300 via-blue-500 to-purple-600'
            >
              <a
                className='w-[40px] h-[40px] rounded-full dark:bg-blackSecondary bg-whitePrimary flex items-center justify-center text-lg'
                href={link.href}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={link.label}
              >
                <FontAwesomeIcon icon={link.icon} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
