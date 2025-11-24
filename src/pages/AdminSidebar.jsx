import React, { useContext } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AdminContext } from '../context/AdminContex'

const Sidebar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { adminLogout } = useContext(AdminContext)

  const navItems = [
    { path: '/admin/', name: 'Dashboard' },
    { path: '/admin/vendors', name: 'Vendors' },
    { path: '/admin/users', name: 'Users' },
    { path: '/admin/categories', name: 'Categories' },
    { path: '/admin/payments', name: 'Payments' },
  ]

  const handleLogout = async () => {
    try {
      await adminLogout()
      navigate('/admin') // This will redirect to login due to routing logic
    } catch (error) {
      console.error('Logout failed:', error)
      navigate('/admin') // Navigate anyway
    }
  }

  return (
    <aside className='w-64 h-full bg-gray-800 text-white flex flex-col'>
      <div className='p-4 text-xl font-bold border-b border-gray-700'>
        Admin Panel
      </div>
      <nav className='p-4 flex-1 overflow-y-auto'>
        <ul className='space-y-2'>
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center p-2 rounded-lg transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'bg-gray-700'
                    : 'hover:bg-gray-700'
                }`}
              >
                <span className='text-sm font-medium'>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className='p-4 border-t border-gray-700'>
        <button
          onClick={handleLogout}
          className='w-full flex items-center p-2 rounded-lg bg-red-600 hover:bg-red-700 transition-colors duration-200'
        >
          <span className='text-sm font-medium'>Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
