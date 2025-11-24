import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './AdminSidebar';
import Dashboard from './AdminDashboard';
import Users from './AdminUsers';
import Categories from './AdminCategories';
import Payments from './AdminPayment';
import Vendors from './AdminVendor';

const AdminPanel = () => {
  return (
    <div className='flex h-screen'>
      <Sidebar />
      <div className='flex-1 p-4 overflow-y-auto'>
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='vendors' element={<Vendors />} />
          <Route path='users' element={<Users />} />
          <Route path='categories' element={<Categories />} />
          <Route path='payments' element={<Payments />} />
        </Routes>
      </div>
    </div>
  );
};

export default AdminPanel;
