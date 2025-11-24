import React from 'react';

const OrderManagement = ({ orders, onStatusChange }) => {
  return (
    <div className='max-w-4xl mx-auto p-6 bg-white rounded-lg shadow'>
      <h2 className='text-2xl font-semibold mb-6 text-[#1c3f3a] text-center'>
        Order Management
      </h2>
      {orders.length === 0 ? (
        <p className='text-center text-gray-500'>No orders to manage.</p>
      ) : (
        <table className='min-w-full border-collapse border border-gray-300'>
          <thead className='bg-[#1c3f3a] text-white'>
            <tr>
              <th className='border px-4 py-2'>Customer</th>
              <th className='border px-4 py-2'>Product</th>
              <th className='border px-4 py-2'>Status</th>
              <th className='border px-4 py-2'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(({ id, customer, product, status }) => (
              <tr key={id} className='hover:bg-gray-100'>
                <td className='border px-4 py-2'>{customer}</td>
                <td className='border px-4 py-2'>{product}</td>
                <td className='border px-4 py-2'>{status}</td>
                <td className='border px-4 py-2'>
                  {status === 'Pending' && (
                    <button
                      onClick={() => onStatusChange(id, 'Shipped')}
                      className='bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700'
                    >
                      Mark as Shipped
                    </button>
                  )}
                  {status === 'Shipped' && (
                    <button
                      onClick={() => onStatusChange(id, 'Delivered')}
                      className='bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700'
                    >
                      Mark as Delivered
                    </button>
                  )}
                  {(status === 'Delivered' || status === 'Cancelled') && (
                    <span className='text-gray-600'>No actions</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default OrderManagement;
