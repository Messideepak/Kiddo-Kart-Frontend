import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../context/UserContext'

const Cart = () => {
  const navigate = useNavigate()
  const { isLoggedin, loading } = useContext(UserContext)
  const [cartItems, setCartItems] = useState([])

  useEffect(() => {
    setCartItems(JSON.parse(localStorage.getItem('cart')) || [])
  }, [])

  const updateCart = (updatedCart) => {
    setCartItems(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
    window.dispatchEvent(new Event('storage'))
  }

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter((item) => (item._id || item.id) !== id)
    updateCart(updatedCart)
  }

  const handleQuantityChange = (id, quantity) => {
    if (quantity < 1) return
    const updatedCart = cartItems.map((item) =>
      (item._id || item.id) === id ? { ...item, quantity } : item,
    )
    updateCart(updatedCart)
  }

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!')
      return
    }
    navigate('/payment')
  }

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className='flex flex-col items-center justify-center py-20 bg-[#FDF6EB] rounded-lg shadow-md text-[#1c3f3a] min-h-screen font-Intersb'>
        <p className='text-xl mb-4'>Loading...</p>
      </div>
    )
  }

  // Show login prompt if user is not logged in
  if (!isLoggedin) {
    return (
      <div className='flex flex-col items-center justify-center py-20 bg-[#FDF6EB] rounded-lg shadow-md text-[#1c3f3a] min-h-screen font-Intersb'>
        <p className='text-xl mb-4'>Your cart is empty!</p>
        <p className='text-md mb-6'>Please login to view your cart.</p>
        <div className='flex gap-4'>
          <a
            href='/login'
            className='bg-[#1c3f3a] text-white px-6 py-3 rounded-full'
          >
            Login
          </a>
          <a
            href='/product'
            className='bg-[#1c3f3a] text-white px-7 py-3 rounded-full'
          >
            Start Shopping
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white py-10 px-4 md:px-6 font-['Quicksand']">
      <div className='max-w-5xl mx-auto bg-[#FDF6EB] rounded-lg shadow-md p-6 text-[#1c3f3a]'>
        {cartItems.length === 0 ? (
          <p className='text-center text-xl py-10'>Your cart is empty!</p>
        ) : (
          <>
            <h2 className='text-2xl font-semibold mb-6 text-center'>
              Your Shopping Cart
            </h2>

            <div className='overflow-x-auto'>
              <table className='w-full text-left border-collapse'>
                <thead>
                  <tr className='bg-white text-sm'>
                    <th className='p-3 border-b'>Product</th>
                    <th className='p-3 border-b'>Price</th>
                    <th className='p-3 border-b'>Quantity</th>
                    <th className='p-3 border-b'>Total</th>
                    <th className='p-3 border-b'>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => {
                    const itemId = item._id || item.id
                    return (
                      <tr key={itemId} className='border-b'>
                        <td className='p-3'>{item.name}</td>
                        <td className='p-3'>₹{item.price}</td>
                        <td className='p-3'>
                          <input
                            type='number'
                            min='1'
                            value={item.quantity}
                            onChange={(e) =>
                              handleQuantityChange(
                                itemId,
                                parseInt(e.target.value),
                              )
                            }
                            className='w-16 p-1 border rounded'
                          />
                        </td>
                        <td className='p-3'>₹{item.price * item.quantity}</td>
                        <td className='p-3'>
                          <button
                            onClick={() => handleRemove(itemId)}
                            className='bg-[#EF4444] text-white px-3 py-1 rounded hover:bg-[#DC2626]'
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className='mt-6 flex justify-between items-center flex-col sm:flex-row gap-6'>
              <p className='text-xl font-bold'>
                Total Amount: ₹{totalAmount.toFixed(2)}
              </p>
              <button
                onClick={handleCheckout}
                className='bg-[#1c3f3a] text-white px-6 py-3 rounded hover:bg-[#31655e]'
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Cart
