import { Fragment } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSplotch } from '@fortawesome/free-solid-svg-icons';

const WORDS = ['Design', 'Develop', 'Discover'];
const REPEAT = 6;
const items = Array.from({ length: REPEAT }, () => WORDS).flat();

const BannerItems = () => (
  <>
    {items.map((word, index) => (
      <Fragment key={index}>
        <FontAwesomeIcon icon={faSplotch} className='text-blue-500' />
        {word}
      </Fragment>
    ))}
  </>
);

const Banner = () => {
  return (
    <div className='w-full relative h-24 bg-linear-to-r from-green-300 via-blue-500 to-purple-600'>
      <div className='w-[110%] absolute -left-10 flex h-24 bg-blackSecondary dark:bg-white text-black -rotate-2'>
        <div className='h-24 animate-slideLoop font-bold flex gap-6 text-4xl items-center text-white dark:gradient-text'>
          <BannerItems />
        </div>
        <div
          aria-hidden
          className='h-24 animate-slideLoop2 font-bold flex gap-6 text-4xl items-center gradient-text'
        >
          <BannerItems />
        </div>
      </div>
    </div>
  );
};

export default Banner;
