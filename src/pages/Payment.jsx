import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../context/UserContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const Payment = () => {
  const navigate = useNavigate()
  const { isLoggedin, loading } = useContext(UserContext)
  const backendUrl = import.meta.env.VITE_BACKEND_URL
  const [cartItems, setCartItems] = useState([])
  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    address: '',
    city: '',
    phone: '',
  })
  const [isConfirmed, setIsConfirmed] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem('cart')) || []
    setCartItems(cart)
  }, [])

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )

  const handleChange = (e) => {
    setShippingInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handlePayment = async (e) => {
    e.preventDefault()

    if (!isLoggedin) {
      toast.error('Please login to place order')
      navigate('/login')
      return
    }

    if (
      !shippingInfo.name ||
      !shippingInfo.address ||
      !shippingInfo.city ||
      !shippingInfo.phone
    ) {
      toast.error('Please fill all shipping information')
      return
    }

    setIsProcessing(true)

    try {
      const token = localStorage.getItem('token')
      const shippingAddress = `${shippingInfo.name}, ${shippingInfo.address}, ${shippingInfo.city}, ${shippingInfo.phone}`

      // Create orders for each cart item
      const orderPromises = cartItems.map(async (item) => {
        const productId = item._id || item.id

        const response = await axios.post(
          `${backendUrl}/api/order`,
          {
            productId: productId,
            quantity: item.quantity,
            shippingAddress: shippingAddress,
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        )
        return response.data
      })

      const results = await Promise.all(orderPromises)

      // Check if all orders were created successfully
      const failedOrders = results.filter((result) => !result.success)

      if (failedOrders.length > 0) {
        toast.error(
          `Failed to create ${failedOrders.length} order(s). Please try again.`,
        )
        setIsProcessing(false)
        return
      }

      // All orders created successfully
      toast.success(`Successfully created ${results.length} order(s)!`)
      setIsConfirmed(true)
      localStorage.removeItem('cart')
      window.dispatchEvent(new Event('storage'))
    } catch (error) {
      console.error('Order creation error:', error)
      toast.error(
        error.response?.data?.message ||
          'Failed to create order. Please try again.',
      )
    } finally {
      setIsProcessing(false)
    }
  }

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className='flex flex-col items-center justify-center min-h-screen p-6 bg-white'>
        <p className='text-xl text-gray-700'>Loading...</p>
      </div>
    )
  }

  // Redirect to login if not authenticated
  if (!isLoggedin) {
    return (
      <div className='flex flex-col items-center justify-center min-h-screen p-6 bg-white'>
        <p className='text-xl text-gray-700'>
          Please login to proceed with payment.
        </p>
        <button
          onClick={() => navigate('/login')}
          className='mt-4 bg-[#1c3f3a] text-white px-6 py-2 rounded-full'
        >
          Go to Login
        </button>
      </div>
    )
  }

  if (!cartItems.length && !isConfirmed) {
    return (
      <div className='flex flex-col items-center justify-center min-h-screen p-6 bg-white'>
        <p className='text-xl text-gray-700'>Your cart is empty!</p>
        <button
          onClick={() => navigate('/product')}
          className='mt-4 bg-[#1c3f3a] text-white px-6 py-2 rounded-full'
        >
          Go Shopping
        </button>
      </div>
    )
  }

  if (isConfirmed) {
    return (
      <div className='flex flex-col items-center justify-center min-h-screen p-6 bg-[#FDF6EB]'>
        <h2 className='text-2xl font-semibold text-[#1c3f3a] mb-4'>
          Payment Successful!
        </h2>
        <p className='text-gray-700 mb-6'>Thank you for your order.</p>
        <button
          onClick={() => navigate('/')}
          className='bg-[#1c3f3a] text-white px-6 py-2 rounded-full'
        >
          Continue Shopping
        </button>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-white py-10 px-4 md:px-6'>
      <div className='max-w-4xl mx-auto bg-[#FDF6EB] rounded-lg shadow-md p-6 space-y-8 font-Quicksand'>
        <h2 className='text-3xl font-bold text-center text-gray-800'>
          Payment Summary
        </h2>

        {/* Cart Summary */}
        <div>
          {cartItems.map((item) => (
            <div key={item.id} className='flex justify-between py-2 border-b'>
              <div>
                <p className='font-medium'>{item.name}</p>
                <p className='text-sm text-gray-600'>Qty: {item.quantity}</p>
              </div>
              <p className='font-semibold'>
                ₹{(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
          <div className='flex justify-between py-3'>
            <p className='font-bold'>Total Amount</p>
            <p className='font-bold text-lg'>₹{totalAmount.toFixed(2)}</p>
          </div>
        </div>

        {/* Shipping Info Form */}
        <form onSubmit={handlePayment} className='space-y-4'>
          <h3 className='text-xl font-semibold text-[#1c3f3a]'>
            Shipping Info
          </h3>

          {['name', 'address', 'city', 'phone'].map((field) => (
            <div key={field}>
              <label className='block text-gray-700 mb-1 capitalize'>
                {field === 'phone' ? 'Phone Number' : field}
              </label>
              <input
                type={field === 'phone' ? 'tel' : 'text'}
                name={field}
                value={shippingInfo[field]}
                onChange={handleChange}
                required
                className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1c3f3a]'
              />
            </div>
          ))}

          <button
            type='submit'
            disabled={isProcessing}
            className={`w-full py-3 font-medium rounded-lg transition ${
              isProcessing
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-[#1c3f3a] hover:bg-[#31655e]'
            } text-white`}
          >
            {isProcessing ? 'Processing Order...' : 'Confirm Payment'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default Payment
