// src/components/Navbar.jsx
import { useState, useEffect, useContext } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { FaShoppingCart } from 'react-icons/fa'
import { FiSearch } from 'react-icons/fi'
import { HiOutlineMenu, HiX } from 'react-icons/hi'
import axios from 'axios'
import { toast } from 'react-toastify'
import { UserContext } from '../context/UserContext'
import logo from '../assets/images/kiddokart.svg'

const Navbar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { userData, setUserData, setIsLoggedin, loading } =
    useContext(UserContext)

  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const [menuOpen, setMenuOpen] = useState(false)
  const [showSearch, setShowSearch] = useState(false)
  const [cartCount, setCartCount] = useState(0)

  const navLinks = ['Home', 'Product', 'Contact']

  const toggleMenu = () => setMenuOpen(!menuOpen)

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || []
    const total = cart.reduce((sum, item) => sum + item.quantity, 0)
    setCartCount(total)
  }

  useEffect(() => {
    updateCartCount()
    window.addEventListener('storage', updateCartCount)
    return () => window.removeEventListener('storage', updateCartCount)
  }, [])

  const sendVerificationOtp = async () => {
    try {
      const token = localStorage.getItem('token') // Get token from localStorage

      const { data } = await axios.post(
        `${backendUrl}/api/auth/send-verify-otp`, // Corrected path
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true, // Allow cookies if needed
        },
      )

      if (data.success) {
        toast.success(data.message)
        navigate('/verify-email')
      } else {
        toast.error(data.message || 'OTP failed')
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message)
    }
  }

  const logout = async () => {
    try {
      const { data } = await axios.post(`${backendUrl}/api/auth/logout`)
      if (data.success) {
        setIsLoggedin(false)
        setUserData(null)
        localStorage.removeItem('token')
        navigate('/')
        toast.success('Logged out successfully')
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message)
    }
  }

  const isActive = (path) => location.pathname === path

  return (
    <header className='fixed top-0 left-0 w-full z-50 flex justify-between items-center h-20 px-6 shadow-md bg-[#1c3f3a]'>
      <Link to='/home'>
        <img
          src={logo}
          alt='KiddoKart Logo'
          className='h-8 w-auto rounded-xl'
        />
      </Link>

      <nav className='hidden md:flex flex-1 justify-center font-semibold text-sm'>
        <ul className='flex items-center gap-8 text-white'>
          {navLinks.map((item) => {
            const path = `/${item.toLowerCase()}`
            return (
              <li key={item}>
                <Link
                  to={path}
                  className={`relative px-2 py-1 transition-all ${
                    isActive(path)
                      ? 'font-bold after:content-[""] after:absolute after:right-6 after:bottom-0 after:h-0.5 after:w-3 after:bg-[#E2EFDE]'
                      : 'hover:text-[#68d2c2]'
                  }`}
                >
                  {item}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className='hidden md:flex items-center gap-6 text-white pr-10'>
        {showSearch ? (
          <input
            type='text'
            placeholder='Search...'
            className='px-2 py-1 text-white text-sm rounded-md bg-[#333A5C]'
            onBlur={() => setShowSearch(false)}
            autoFocus
          />
        ) : (
          <FiSearch
            className='text-xl cursor-pointer'
            onClick={() => setShowSearch(true)}
          />
        )}

        <Link to='/cart' className='relative'>
          <FaShoppingCart className='text-xl cursor-pointer' />
          {cartCount > 0 && (
            <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full'>
              {cartCount}
            </span>
          )}
        </Link>

        {!loading && userData ? (
          <div className='w-8 h-8 flex justify-center items-center rounded-full bg-black text-white relative group cursor-pointer'>
            {userData.name[0]?.toUpperCase() || 'U'}
            <div className='absolute hidden group-hover:block top-8 right-0 z-10 text-black rounded  bg-white'>
              <ul className='text-sm py-1'>
                {!userData.isAccountVerify && (
                  <li
                    className='py-1 px-4 hover:bg-gray-200 cursor-pointer'
                    onClick={sendVerificationOtp}
                  >
                    Verify Email
                  </li>
                )}
                <li
                  className='py-1 px-4 hover:bg-gray-200 cursor-pointer'
                  onClick={logout}
                >
                  Logout
                </li>
              </ul>
            </div>
          </div>
        ) : (
          !loading && (
            <button
              onClick={() => navigate('/login')}
              className='bg-white text-[#1c3f3a] px-7 py-2 rounded-3xl text-xs hover:bg-gray-200'
            >
              Login
            </button>
          )
        )}
      </div>

      <button className='md:hidden text-white text-3xl' onClick={toggleMenu}>
        {menuOpen ? <HiX /> : <HiOutlineMenu />}
      </button>

      {menuOpen && (
        <div className='absolute top-20 right-4 w-56 bg-white shadow-lg rounded-md px-4 py-4 flex flex-col gap-4 z-50'>
          {navLinks.map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className='text-[#1c3f3a] hover:text-[#04151F] text-sm font-medium'
            >
              {item}
            </Link>
          ))}

          <Link
            to='/cart'
            className='flex items-center gap-2 relative text-[#1c3f3a]'
            onClick={() => setMenuOpen(false)}
          >
            <FaShoppingCart /> Cart
            {cartCount > 0 && (
              <span className='absolute -top-2 -right-1 bg-red-500 text-white text-xs px-2 py-1 rounded-full'>
                {cartCount}
              </span>
            )}
          </Link>

          {!userData && !loading && (
            <button
              onClick={() => {
                setMenuOpen(false)
                navigate('/login')
              }}
              className='bg-[#1c3f3a] text-white py-2 rounded-md text-sm'
            >
              Login
            </button>
          )}

          {userData && !loading && (
            <button
              onClick={() => {
                logout()
                setMenuOpen(false)
              }}
              className='bg-[#1c3f3a] text-white py-2 rounded-md text-sm'
            >
              Logout
            </button>
          )}
        </div>
      )}
    </header>
  )
}

export default Navbar
