import React from 'react';
import { Link } from 'react-router-dom';
import { logo } from '../assets/assets';

const Footer = () => {
  return (
    <footer className='bg-[#1c3f3a] text-white text-sm font-Intersb'>
      {/* Top Grid */}
      <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10 py-12 px-6'>
        {/* Logo & Description */}
        <div>
          <img src={logo} alt='KiddoCart Logo' className='mb-4 w-28' />
          <p className='text-gray-300 max-w-sm'>
            <span className='font-medium'>KiddoCart</span> — Your one-stop shop
            for kids' clothes, toys, and gadgets!
          </p>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className='text-xl font-semibold mb-3'>Get in Touch</h3>
          <ul className='text-gray-400 space-y-2'>
            <li>
              <span className='mr-2'>📞</span>+977-9800000001
            </li>
            <li>
              <span className='mr-2'>✉️</span>xyz@gmail.com
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className='text-xl font-semibold mb-3'>Quick Links</h3>
          <ul className='text-gray-400 space-y-2'>
            <li>
              <Link to='/product' className='hover:text-white transition'>
                Product
              </Link>
            </li>
            <li>
              <Link to='/contact' className='hover:text-white transition'>
                Contact
              </Link>
            </li>
            {/* Add more links if needed */}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <hr className='border-gray-700' />
      <p className='text-center py-5 text-xs text-gray-500'>
        © {new Date().getFullYear()} KiddoCart — All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
