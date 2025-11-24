import React, { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'
import { AdminContext } from '../context/AdminContex'

const AdminLogin = () => {
  const navigate = useNavigate()
  const { setIsAdminLoggedIn, getAdminData } = useContext(AdminContext)

  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const [state, setState] = useState('Login')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    axios.defaults.withCredentials = true

    try {
      if (state === 'Sign Up') {
        const { data } = await axios.post(`${backendUrl}/api/admin/register`, {
          name: username,
          email,
          password,
          phoneNumber,
        })

        if (data.success) {
          setIsAdminLoggedIn(true)
          await getAdminData()
          toast.success(data.message || 'Successfully registered!')
          navigate('/admin')
        } else {
          toast.error(data.message || 'Registration failed')
        }
      } else {
        const { data } = await axios.post(`${backendUrl}/api/admin/login`, {
          email,
          password,
        })

        if (data.success) {
          setIsAdminLoggedIn(true)
          await getAdminData()
          toast.success(data.message || 'Successfully logged in!')
          navigate('/admin')
        } else {
          toast.error(data.message || 'Login failed')
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  return (
    <div
      className='flex items-center justify-center min-h-screen'
      style={{
        backgroundColor: '#F3F4F6',
        fontFamily: 'Quicksand, sans-serif',
      }}
    >
      <div className='bg-white p-8 rounded-2xl shadow-lg w-96'>
        <h2 className='text-2xl font-bold mb-6 text-center text-[#1c3f3a]'>
          {state === 'Sign Up' ? 'Create Account' : 'KIDDO-KART Admin Login'}
        </h2>

        <form onSubmit={onSubmitHandler} className='flex flex-col gap-4'>
          {state === 'Sign Up' && (
            <>
              <input
                type='text'
                placeholder='Full Name'
                className='border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1c3f3a]'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <input
                type='tel'
                placeholder='Phone Number'
                className='border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1c3f3a]'
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
              />
            </>
          )}

          <input
            type='email'
            placeholder='Email'
            className='border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1c3f3a]'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div className='relative'>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder='Password'
              className='border p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-[#1c3f3a]'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type='button'
              onClick={() => setShowPassword((prev) => !prev)}
              className='absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-600'
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              <i
                className={`fa-solid ${
                  showPassword ? 'fa-eye-slash' : 'fa-eye'
                }`}
              ></i>
            </button>
          </div>

          <button
            type='submit'
            className='bg-[#1c3f3a] text-white py-3 rounded-lg hover:bg-[#31655e] transition-colors'
          >
            {state}
          </button>
        </form>

        <p className='mt-4 text-center text-gray-600 text-sm'>
          {state === 'Sign Up'
            ? 'Already have an account? '
            : "Don't have an account? "}
          <span
            className='text-[#1c3f3a] font-semibold cursor-pointer underline'
            onClick={() => setState(state === 'Sign Up' ? 'Login' : 'Sign Up')}
          >
            {state === 'Sign Up' ? 'Login here' : 'Sign up'}
          </span>
        </p>
      </div>
    </div>
  )
}

export default AdminLogin
