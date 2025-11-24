import React from 'react';
import { FiBell } from 'react-icons/fi';

const Header = () => {
  return (
    <header className='bg-white shadow-sm'>
      <div className='max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center'>
        <h2 className='text-lg font-semibold text-gray-900'>Welcome, Admin</h2>

        <div className='flex items-center space-x-4'>
          {/* Notification Button */}
          <button
            className='p-2 rounded-full text-gray-500 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
            aria-label='Notifications'
          >
            <FiBell size={20} />
          </button>

          {/* User Avatar */}
          <div className='relative'>
            <button
              className='flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-full'
              aria-label='User menu'
            >
              <span className='inline-block h-8 w-8 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center text-sm font-semibold text-gray-700'>
                A
              </span>
              <span className='text-sm font-medium text-gray-700'>Admin</span>
            </button>

            {/* Optional dropdown menu (future enhancement) */}
            {/* <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg z-10">...</div> */}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
