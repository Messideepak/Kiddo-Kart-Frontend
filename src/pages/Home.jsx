// src/pages/Home.jsx
import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

import babyImg from '../assets/images/baby-pic.svg';
import sticker1 from '../assets/images/sticker1.svg';
import lowerPrice from '../assets/images/lowerPrice.svg';
import fastDelivery from '../assets/images/fastdelivery.svg';
import rearrange from '../assets/images/rearrange.svg';
import shop from '../assets/images/shop.svg';

const features = [
  {
    title: 'Lowest Prices Guaranteed',
    description:
      'Get the best deals for your little ones with unmatched pricing and daily offers.',
    image: lowerPrice,
  },
  {
    title: 'Same Day Dispatch Before 3 PM',
    description:
      'Place your order before 3 PM and get it dispatched the same day – fast and reliable.',
    image: fastDelivery,
  },
  {
    title: 'Rearrange Delivery If You Change Mind',
    description:
      'Changed your mind? No worries! Easily rearrange your delivery to suit your needs.',
    image: rearrange,
  },
  {
    title: 'Established 25 Minutes Ago',
    description:
      'We may be new, but we’re committed to excellence from day one. Join the journey!',
    image: shop,
  },
];

const Home = () => {
  const navigate = useNavigate();
  const { userData } = useContext(UserContext);

  const handleShopNow = () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    navigate(isLoggedIn === 'true' ? '/product' : '/login');
  };

  return (
    <div className='font-Intersb'>
      {/* Hero Section */}
      <section className='flex flex-col md:flex-row text-white bg-[#1c3f3a] pt-10 md:pt-16 px-5 md:px-20 mt-12 md:mt-20'>
        {/* Text */}
        <div className='md:w-2/5 w-full'>
          <h1
            className={`text-4xl md:text-5xl leading-tight mb-4 font-Quicksand ${
              userData?.name ? 'mt-16' : ''
            }`}
          >
            {userData?.name && (
              <div className='uppercase text-xl mb-2'>{userData.name},</div>
            )}
            <div>Welcome</div>
            <div>to KiddoKart</div>
          </h1>
          <p className='text-sm md:text-base mb-6'>
            Safe. Soft. Super cute. <br />
            Everything your little one needs.
          </p>
          <button
            onClick={handleShopNow}
            className='bg-white text-[#1c3f3a] px-6 py-2 rounded-3xl hover:bg-gray-200 text-sm md:text-base'
          >
            Shop now
          </button>
        </div>

        {/* Center Sticker */}
        <div className='md:w-1/5 w-full flex justify-center my-6 md:my-0'>
          <img
            src={sticker1}
            alt='Sticker'
            className='w-36 h-36 md:w-44 md:h-44'
          />
        </div>

        {/* Baby Image */}
        <div className='md:w-2/5 w-full flex justify-center md:justify-start pt-2'>
          <img
            src={babyImg}
            alt='Cute Baby'
            className='w-60 md:w-auto h-60 md:h-80 object-contain'
          />
        </div>
      </section>

      {/* Why Us Section */}
      <section className='px-5 md:px-20 py-14 bg-white'>
        <div className='flex flex-col md:flex-row mb-12 items-start md:items-center justify-between'>
          <h2 className='md:w-1/2 text-3xl md:text-5xl font-Quicksand mb-6 md:mb-0'>
            Why We Are Best <br /> In The Market
          </h2>
          <p className='md:w-1/2 text-[#696968] text-sm md:text-base leading-relaxed'>
            We bring together the best of quality, affordability, and
            lightning-fast service. At KiddoKart, we don’t just sell products—we
            create joy-filled shopping experiences.
          </p>
        </div>

        {/* Features */}
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
          {features.map((item, index) => (
            <div
              key={index}
              className='bg-[#FDF6EB] p-5 rounded-lg hover:shadow-lg transition duration-300'
            >
              <div className='w-20 h-auto mb-4'>
                <img src={item.image} alt={item.title} />
              </div>
              <h3 className='font-semibold text-lg mb-2 font-Quicksand'>
                {item.title}
              </h3>
              <p className='text-[#696968] text-sm'>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
