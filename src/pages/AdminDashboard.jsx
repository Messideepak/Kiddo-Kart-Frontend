import React, { useEffect, useState, useCallback } from 'react'
import { FaUsers, FaStore, FaDollarSign } from 'react-icons/fa'
import axios from 'axios'
import { toast } from 'react-toastify'

const Dashboard = () => {
  const [stats, setStats] = useState({
    users: 0,
    vendors: 0,
    revenue: 0,
  })

  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const fetchStats = useCallback(async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/admin/stats`, {
        withCredentials: true,
      })
      if (data.success) {
        setStats(data.data)
      } else {
        toast.error(data.message || 'Failed to fetch dashboard stats.')
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message)
    }
  }, [backendUrl])

  useEffect(() => {
    fetchStats()
  }, [fetchStats])

  const statsUI = [
    {
      title: 'Total Users',
      value: stats.users,
      color: 'text-blue-600',
      icon: <FaUsers className='text-blue-500 text-xl' />,
    },
    {
      title: 'Total Vendors',
      value: stats.vendors,
      color: 'text-green-600',
      icon: <FaStore className='text-green-500 text-xl' />,
    },
    {
      title: 'Total Revenue',
      value: `Rs ${stats.revenue.toLocaleString()}`,
      color: 'text-purple-600',
      icon: <FaDollarSign className='text-purple-500 text-xl' />,
    },
  ]

  return (
    <div className='container mx-auto px-4 py-6'>
      <h1 className='text-3xl font-bold text-gray-800 mb-6'>Admin Dashboard</h1>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
        {statsUI.map((stat, idx) => (
          <div
            key={idx}
            className='bg-white rounded-lg shadow p-6 flex items-center justify-between'
          >
            <div>
              <h3 className='text-lg font-medium text-gray-700'>
                {stat.title}
              </h3>
              <p className={`text-2xl font-bold mt-2 ${stat.color}`}>
                {stat.value}
              </p>
            </div>
            <div>{stat.icon}</div>
          </div>
        ))}
      </div>

      {/* 🔧 Add more dashboard sections: recent orders, top vendors, etc. */}
    </div>
  )
}

export default Dashboard
