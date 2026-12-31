import { useState } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { navLinks } from '@/data/links';

const Navbar = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [showMobileNav, setShowMobileNav] = useState(false);

  return (
    <nav className='w-full bg-transparent flex flex-col max-w-[1024px] xl:px-0 md:px-4 px-2 pt-2 pb-2 justify-between align-middle'>
      <div className='w-full flex justify-between'>
        <div className='flex align-middle'>
          <Link
            className='font-bold text-lg mr-10 hover:scale-110 transition duration-300 self-center'
            href='/'
          >
            SPLENDORA.
          </Link>
          <div className='flex gap-10 justify-center align-middle max-sm:hidden'>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                className='text-lg self-center hover:text-purple-600 hover:scale-110 transition duration-300 font-medium'
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className='flex'>
          <button
            className='relative mr-5 inline-block text-lg hover:text-blue-500 duration-300'
            onClick={() =>
              setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
            }
            aria-label='Toggle Dark Mode'
            type='button'
          >
            {/* Toggled with CSS so the server and client markup always match. */}
            <span className='dark:hidden'>
              <FontAwesomeIcon icon={faMoon} />
            </span>
            <span className='hidden dark:inline'>
              <FontAwesomeIcon icon={faSun} />
            </span>
          </button>
          <Link
            className='max-sm:hidden relative inline-block dark:bg-white bg-black dark:text-black text-white ring-0 ring-gray-300/30 hover:ring-8 font-bold px-5 py-2 rounded-3xl shadow-md transition-all duration-300'
            href='/contact'
          >
            LET&apos;S TALK
          </Link>
          <div className='relative py-2 sm:hidden w-min'>
            <button
              className='relative group'
              onClick={() => setShowMobileNav(!showMobileNav)}
              aria-label='Toggle navigation menu'
              aria-expanded={showMobileNav}
              type='button'
            >
              <div className='relative flex overflow-hidden items-center justify-center rounded-full w-[50px] h-[50px] transition-all bg-white ring-0 ring-gray-300/30 hover:ring-8 group-focus:ring-4 duration-200 shadow-md'>
                <div className='relative flex flex-col justify-between w-[20px] h-[20px] transition-all duration-300 origin-center overflow-hidden'>
                  <div className='bg-blackSecondary h-[2px] w-7 transition-all duration-300 origin-left group-aria-expanded:translate-x-10'></div>
                  <div className='bg-blackSecondary h-[2px] w-7 rounded-sm transition-all duration-300 group-aria-expanded:translate-x-10 delay-75'></div>
                  <div className='bg-blackSecondary h-[2px] w-7 transition-all duration-300 origin-left group-aria-expanded:translate-x-10 delay-150'></div>

                  <div className='absolute items-center justify-between transition-all duration-500 top-2.5 -translate-x-10 group-aria-expanded:translate-x-0 flex w-0 group-aria-expanded:w-12'>
                    <div className='absolute bg-blackSecondary h-[2px] w-5 transition-all duration-500 rotate-0 delay-300 group-aria-expanded:rotate-45'></div>
                    <div className='absolute bg-blackSecondary h-[2px] w-5 transition-all duration-500 rotate-0 delay-300 group-aria-expanded:-rotate-45'></div>
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
      {showMobileNav && (
        <div className='flex flex-col px-2 pt-2 pb-3 sm:hidden w-full'>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              className='text-xl self-end mb-3 hover:text-purple-600 hover:scale-110 transition duration-300 font-medium'
              href={link.href}
              onClick={() => setShowMobileNav(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
