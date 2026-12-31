import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Navbar from '@/components/Navbar';
import { socialLinks } from '@/data/links';

const About = () => {
  return (
    <>
      <Header title='About' />
      <main className='flex flex-col flex-1 h-full items-center bg-whitePrimary dark:bg-blackSecondary text-black dark:text-white'>
        <Navbar />
        <div className='w-full flex flex-row max-md:flex-col flex-1 max-w-[1024px] justify-between items-center mt-24 mb-12 xl:px-0 md:px-4 md:flex-row px-2'>
          <div className='text-5xl font-extrabold flex-1 self-start animate-slideDownAnim'>
            <p className='leading-[56px]'>Hi again,</p>
            <p className='leading-[56px] gradient-text'>
              I&apos;m Phung Tran Minh Thuong
            </p>
          </div>
          <div className='flex flex-col flex-1 items-center'>
            <p className='animate-slideDownAnim'>
              A junior developer, a reliable and pleasant-to-work-with teammate
              who&apos;s seeking to work in professional environments.
            </p>
            <p className='mt-2 animate-slideDownAnim'>
              Over my time working I have successfully deliver several small to
              medium projects, from various customers inside and outside
              VietNam.
            </p>
            <a
              className='inline-block text-center rounded-3xl font-semibold px-6 py-3 mt-4 w-72 bg-linear-to-r from-green-300 via-blue-500 to-purple-600 hover:shadow-[0_5px_30px_0px_rgba(0,0,0,0.5)] dark:hover:shadow-[0_5px_30px_0px_rgba(255,255,255,0.5)] transition duration-300 animate-slideDownAnim'
              href='/FrontEnd_PTMT_CV.docx'
              download='FrontEnd_Phung_Tran_Minh_Thuong_CV'
            >
              DOWNLOAD MY CV
            </a>
          </div>
        </div>
        <div className='flex gap-10 mt-4'>
          {socialLinks.map((link) => (
            <a
              key={link.href}
              className='w-[40px] h-[40px] text-lg flex items-center justify-center rounded-full bg-linear-to-r from-green-300 via-blue-500 to-purple-600 hover:scale-110 transition duration-200 animate-slideDownAnim'
              href={link.href}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={link.label}
            >
              <FontAwesomeIcon icon={link.icon} />
            </a>
          ))}
        </div>
        <div className='w-full min-h-[300px] relative max-md:flex-col flex-1 grid grid-cols-3 grid-rows-[repeat(2,_minmax(0,_300px))] gap-4 grid-flow-row max-w-[1024px] my-24 xl:px-0 md:px-4 px-2'>
          <div className='h-full row-start-1 row-end-3'>
            <Image
              className='relative! object-cover h-[unset] animate-slideDownAnim'
              src='/pexels-grid-1.jpg'
              alt='Laptop, phone and mouse on a desk'
              fill
              sizes='(max-width: 1024px) 33vw, 341px'
            />
          </div>
          <div className='h-full row-start-1 row-end-3'>
            <Image
              className='relative! object-cover row-start-1 row-end-3 h-[unset] animate-slideDownAnim'
              src='/pexels-grid-2.jpg'
              alt='Desk with headphones, notebook and phone'
              fill
              sizes='(max-width: 1024px) 33vw, 341px'
            />
          </div>
          <div>
            <Image
              className='relative! object-cover h-[unset] animate-slideDownAnim'
              src='/pexels-grid-3.jpg'
              alt='HTML code on a screen'
              fill
              sizes='(max-width: 1024px) 33vw, 341px'
            />
          </div>
          <div>
            <Image
              className='object-cover relative! h-[unset] animate-slideDownAnim'
              src='/pexels-grid-4.jpg'
              alt='Potted plant beside printed artwork'
              fill
              sizes='(max-width: 1024px) 33vw, 341px'
            />
          </div>
        </div>
        <div className='w-full md:grid md:grid-cols-2 flex flex-col gap-20 max-md:flex-col flex-1 max-w-[1024px] justify-between items-start my-24 xl:px-0 md:px-4 px-2'>
          <div className='flex flex-col flex-1 w-full justify-between animate-slideDownAnim'>
            <h3 className='gradient-text font-bold text-4xl'>Education</h3>
            <div className='flex flex-col mt-10'>
              <div className='flex justify-between pr-10 pb-6'>
                <div>
                  <p className='uppercase text-lg font-semibold'>
                    University of Science - VNUHCM
                  </p>
                  <p className='text-md text-gray-500 mt-1'>
                    Software Engineering Degree
                  </p>
                </div>
                <p className='text-md text-gray-500 self-end text-right'>
                  2017-2022
                </p>
              </div>
              <hr className='border-gray-200' />
            </div>
          </div>
          <div className='flex flex-col flex-1 max-md:mt-10 w-full justify-between h-full animate-slideDownAnim'>
            <h3 className='gradient-text font-bold text-4xl'>
              Work Experience
            </h3>
            <div className='flex flex-col mt-10'>
              <div className='flex justify-between pr-10 pb-6'>
                <div>
                  <p className='uppercase text-lg font-semibold'>
                    FPT Software
                  </p>
                  <p className='text-md text-gray-500 mt-1'>
                    Frontend ReactJS Developer
                  </p>
                </div>
                <p className='text-md text-gray-500 self-end text-right'>
                  2021-2022
                </p>
              </div>
              <hr className='border-gray-200' />
            </div>
          </div>
        </div>
        <Footer />
      </main>
    </>
  );
};

export default About;
