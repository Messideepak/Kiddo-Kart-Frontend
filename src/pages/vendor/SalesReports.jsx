import React, { useState, useEffect, useContext } from 'react'
import { VendorContext } from '../../context/VendorContext'
import { toast } from 'react-toastify'

const SalesReports = () => {
  const { backendUrl } = useContext(VendorContext)
  const [sales, setSales] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchSalesData = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(`${backendUrl}/api/vendor/sales-reports`, {
          credentials: 'include',
        })

        const data = await response.json()

        if (data.success) {
          setSales(data.data)
        } else {
          setError(data.message || 'Failed to fetch sales data')
          toast.error(data.message || 'Failed to fetch sales data')
        }
      } catch (error) {
        console.error('Error fetching sales data:', error)
        setError('Error loading sales data. Please try again.')
        toast.error('Error loading sales data')
      } finally {
        setLoading(false)
      }
    }

    fetchSalesData()
  }, [backendUrl])

  if (loading) {
    return (
      <div className='max-w-4xl mx-auto p-6 bg-white rounded-lg shadow'>
        <div className='flex justify-center items-center h-64'>
          <div className='text-xl'>Loading sales reports...</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className='max-w-4xl mx-auto p-6 bg-white rounded-lg shadow'>
        <div className='flex justify-center items-center h-64'>
          <div className='text-xl text-red-600'>{error}</div>
        </div>
      </div>
    )
  }
  const totalRevenue = sales.reduce((acc, sale) => acc + sale.revenue, 0)
  const totalProducts = sales.reduce((acc, sale) => acc + sale.productsSold, 0)

  return (
    <div className='max-w-4xl mx-auto p-6 bg-white rounded-lg shadow'>
      <h2 className='text-2xl font-semibold mb-6 text-[#1c3f3a] text-center'>
        Sales Reports
      </h2>

      <div className='mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-center'>
        <div className='bg-[#f0f6f4] p-4 rounded'>
          <p className='text-gray-600'>Total Revenue</p>
          <p className='text-xl font-bold'>₹{totalRevenue.toLocaleString()}</p>
        </div>
        <div className='bg-[#f0f6f4] p-4 rounded'>
          <p className='text-gray-600'>Total Products Sold</p>
          <p className='text-xl font-bold'>{totalProducts}</p>
        </div>
        <div className='bg-[#f0f6f4] p-4 rounded'>
          <p className='text-gray-600'>Total Orders</p>
          <p className='text-xl font-bold'>
            {sales.reduce((acc, sale) => acc + (sale.orders || 0), 0)}
          </p>
        </div>
      </div>

      <table className='min-w-full border-collapse border border-gray-300'>
        <thead className='bg-[#1c3f3a] text-white'>
          <tr>
            <th className='border px-4 py-2'>Month</th>
            <th className='border px-4 py-2'>Revenue (₹)</th>
            <th className='border px-4 py-2'>Products Sold</th>
            <th className='border px-4 py-2'>Orders</th>
          </tr>
        </thead>
        <tbody>
          {sales.length === 0 ? (
            <tr>
              <td
                colSpan='4'
                className='border px-4 py-2 text-center text-gray-500'
              >
                No sales data available.
              </td>
            </tr>
          ) : (
            sales.map((sale) => (
              <tr key={sale._id || sale.id} className='hover:bg-gray-100'>
                <td className='border px-4 py-2'>{sale.month}</td>
                <td className='border px-4 py-2'>
                  ₹{sale.revenue?.toLocaleString() || 0}
                </td>
                <td className='border px-4 py-2'>{sale.productsSold || 0}</td>
                <td className='border px-4 py-2'>{sale.orders || 0}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default SalesReports
