import React, { useState, useContext, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { VendorContext } from '../../context/VendorContext'
import axios from 'axios'

import ProductSubmission from './ProductSubmission'
import SalesReports from './SalesReports'
import OrderManagement from './OrderManagement'
import logo from '../../assets/images/kiddokart.svg'

const VendorPage = () => {
  const navigate = useNavigate()
  const { vendorLogout } = useContext(VendorContext)
  const backendUrl = import.meta.env.VITE_BACKEND_URL
  const [activeSection, setActiveSection] = useState('productSubmission')

  // Orders State
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(false)

  // Fetch vendor orders
  const fetchVendorOrders = useCallback(async () => {
    setOrdersLoading(true)
    try {
      const response = await axios.get(`${backendUrl}/api/vendor/orders`, {
        withCredentials: true,
      })
      if (response.data.success) {
        setOrders(response.data.orders)
      } else {
        console.error('Failed to fetch orders:', response.data.message)
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setOrdersLoading(false)
    }
  }, [backendUrl])

  // Fetch orders when component mounts or when activeSection changes to orderManagement
  useEffect(() => {
    if (activeSection === 'orderManagement') {
      fetchVendorOrders()
    }
  }, [activeSection, fetchVendorOrders])

  const handleStatusChange = (orderId, newStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order,
      ),
    )
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'productSubmission':
        return <ProductSubmission />
      case 'salesReports':
        return <SalesReports />
      case 'orderManagement':
        return ordersLoading ? (
          <div className='max-w-4xl mx-auto p-6 bg-white rounded-lg shadow text-center'>
            <p>Loading orders...</p>
          </div>
        ) : (
          <OrderManagement
            orders={orders}
            onStatusChange={handleStatusChange}
          />
        )
      default:
        return null
    }
  }

  const logout = async () => {
    try {
      await vendorLogout()
      navigate('/vendor/login') // Redirect to vendor login page
    } catch (error) {
      console.error('Logout failed', error)
      // Even if logout API fails, navigate to login
      navigate('/vendor/login')
    }
  }

  return (
    <div className='min-h-screen flex bg-[#c1d3ca]'>
      {/* Sidebar */}
      <aside className='w-64 bg-[#1c3f3a] text-white p-6 hidden md:flex flex-col justify-between'>
        <div>
          <img
            src={logo}
            alt='KiddoKart Logo'
            className='h-10 w-auto cursor-pointer mb-8'
            onClick={() => setActiveSection('productSubmission')}
          />
          <h2 className='text-xl font-semibold mb-6'>Vendor Panel</h2>

          <nav className='flex flex-col gap-3'>
            {[
              { label: 'Product Submission', key: 'productSubmission' },
              { label: 'Sales Reports', key: 'salesReports' },
              { label: 'Order Management', key: 'orderManagement' },
            ].map(({ label, key }) => (
              <button
                key={key}
                className={`text-left py-2 px-4 rounded-lg transition ${
                  activeSection === key
                    ? 'bg-white text-[#1c3f3a] font-semibold shadow'
                    : 'hover:bg-[#355846]'
                }`}
                onClick={() => setActiveSection(key)}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>

        <button
          className='mt-10 py-2 px-4 bg-red-500 hover:bg-red-600 rounded-lg transition text-white font-medium'
          onClick={logout}
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className='flex-1 p-6'>{renderSection()}</main>
    </div>
  )
}

export default VendorPage
