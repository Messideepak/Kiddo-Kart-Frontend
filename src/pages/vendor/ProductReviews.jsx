import React from 'react';

const ProductReviews = ({ reviews }) => {
  return (
    <div className='max-w-4xl mx-auto p-6 bg-white rounded-lg shadow'>
      <h2 className='text-2xl font-semibold mb-6 text-[#1c3f3a] text-center'>
        Product Reviews
      </h2>
      <ul className='space-y-4'>
        {reviews.length === 0 ? (
          <li className='text-center text-gray-500'>No reviews yet.</li>
        ) : (
          reviews.map(({ id, customer, rating, comment }) => (
            <li
              key={id}
              className='border rounded p-4 hover:shadow transition duration-200'
            >
              <p className='font-semibold'>{customer}</p>
              <p>Rating: {rating} / 5</p>
              <p className='italic'>{comment}</p>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default ProductReviews;
