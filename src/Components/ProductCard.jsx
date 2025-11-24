import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../context/UserContext'
import { toast } from 'react-toastify'

const ProductCard = ({ product }) => {
  const navigate = useNavigate()
  const { isLoggedin } = useContext(UserContext)
  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const handleAddToCart = () => {
    if (!isLoggedin) {
      toast.error('Please login to add items to cart')
      navigate('/login')
      return
    }

    let cart = JSON.parse(localStorage.getItem('cart')) || []
    const productId = product._id || product.id
    const existingIndex = cart.findIndex(
      (item) => (item._id || item.id) === productId,
    )
    if (existingIndex >= 0) {
      cart[existingIndex].quantity += 1
      toast.success(`Increased quantity of ${product.name} in cart`)
    } else {
      cart.push({ ...product, quantity: 1 })
      toast.success(`${product.name} added to cart!`)
    }

    localStorage.setItem('cart', JSON.stringify(cart))
    window.dispatchEvent(new Event('storage')) // update Navbar
  }

  const handleBuyNow = () => {
    if (!isLoggedin) {
      toast.error('Please login to proceed with purchase')
      navigate('/login')
      return
    }

    // Save this product as a single-item cart for immediate payment
    const singleProductCart = [{ ...product, quantity: 1, isBuyNow: true }]
    localStorage.setItem('cart', JSON.stringify(singleProductCart))
    window.dispatchEvent(new Event('storage')) // update Navbar
    navigate('/payment') // go directly to payment page
  }

  // Get the image URL - handle both array and string formats
  const getImageUrl = () => {
    if (product.images && product.images.length > 0) {
      const imagePath = product.images[0]
      // If the path already includes http, use it as is, otherwise prepend backend URL
      const fullUrl = imagePath.startsWith('http')
        ? imagePath
        : `${backendUrl}${imagePath}`
      return fullUrl
    }
    // Fallback image if no image is available
    return 'https://via.placeholder.com/300x200.png?text=No+Image'
  }

  return (
    <div className='bg-[#fdf6eb] shadow-md rounded-xl overflow-hidden hover:scale-105 transition transform'>
      <img
        src={getImageUrl()}
        alt={product.name}
        className='w-full h-48 object-cover'
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/300x200.png?text=No+Image'
        }}
      />
      <div className='p-4'>
        <h3 className='font-semibold text-lg'>{product.name}</h3>
        <p className='text-gray-500 mt-1'>{product.category}</p>
        <p className='text-bg-[#1c3f3a] font-bold mt-2'>रु {product.price}</p>

        <div className='flex gap-2 mt-4'>
          <button
            onClick={handleAddToCart}
            className='bg-[#1c3f3a] text-white px-4 py-2 rounded-md hover:bg-[#31655e] flex-1'
          >
            Add to Cart
          </button>

          <button
            onClick={handleBuyNow}
            className='bg-[#16a34a] text-white px-4 py-2 rounded-md hover:bg-[#22c55e] flex-1'
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
