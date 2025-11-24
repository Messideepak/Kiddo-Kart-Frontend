import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { VendorContext } from '../../context/VendorContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const VendorLoginSignup = () => {
  const navigate = useNavigate()
  const { backendUrl, setIsVendorLoggedIn, getVendorData } =
    useContext(VendorContext)

  const [state, setState] = useState('Login')
  const [companyName, setCompanyName] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [address, setAddress] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  axios.defaults.withCredentials = true

  const resetForm = () => {
    setCompanyName('')
    setName('')
    setEmail('')
    setPassword('')
    setPhoneNumber('')
    setAddress('')
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (state === 'Sign Up') {
        const { data } = await axios.post(`${backendUrl}/api/vendor/register`, {
          companyName,
          name,
          email,
          password,
          phoneNumber,
          address,
        })

        if (data.success) {
          toast.success(data.message || 'Successfully registered!')
          setIsVendorLoggedIn(true)
          await getVendorData()
          navigate('/vendor')
        } else {
          toast.error(data.message || 'Registration failed.')
        }
      } else {
        const { data } = await axios.post(`${backendUrl}/api/vendor/login`, {
          email,
          password,
        })

        if (data.success) {
          toast.success(data.message || 'Successfully logged in!')
          setIsVendorLoggedIn(true)
          await getVendorData()
          navigate('/vendor')
        } else {
          toast.error(data.message || 'Login failed.')
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    } finally {
      setLoading(false)
      resetForm()
    }
  }

  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-[#1c3f3a]'>
      <div className='bg-[#0b0f0e] p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm'>
        <h2 className='text-3xl font-semibold text-white text-center mb-3'>
          {state === 'Sign Up' ? 'Vendor Register' : 'Vendor Login'}
        </h2>

        <form onSubmit={onSubmitHandler}>
          {state === 'Sign Up' && (
            <>
              <InputField
                type='text'
                placeholder='Company Name'
                value={companyName}
                onChange={setCompanyName}
                iconClass='fa-solid fa-building'
              />
              <InputField
                type='text'
                placeholder='Your Name'
                value={name}
                onChange={setName}
                iconClass='fa-regular fa-user'
              />
              <InputField
                type='tel'
                placeholder='Phone Number'
                value={phoneNumber}
                onChange={setPhoneNumber}
                iconClass='fa-solid fa-phone'
              />
              <InputField
                type='text'
                placeholder='Address'
                value={address}
                onChange={setAddress}
                iconClass='fa-solid fa-location-dot'
              />
            </>
          )}

          <InputField
            type='email'
            placeholder='Email'
            value={email}
            onChange={setEmail}
            iconClass='fa-regular fa-envelope'
          />

          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
            <i className='fa-solid fa-lock text-white'></i>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder='Password'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className='bg-transparent outline-none text-white flex-1'
            />
            <button
              type='button'
              onClick={() => setShowPassword(!showPassword)}
              className='text-white focus:outline-none'
              aria-label='Toggle Password Visibility'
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
            disabled={loading}
            className={`w-full py-2.5 mt-2 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium ${
              loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
            }`}
          >
            {loading ? 'Please wait...' : state}
          </button>
        </form>

        <p className='text-gray-400 text-center text-xs mt-4'>
          {state === 'Sign Up'
            ? 'Already have an account? '
            : "Don't have an account? "}
          <span
            className='text-blue-400 cursor-pointer underline'
            onClick={() => {
              setState(state === 'Sign Up' ? 'Login' : 'Sign Up')
              resetForm()
            }}
          >
            {state === 'Sign Up' ? 'Login here' : 'Sign up'}
          </span>
        </p>
      </div>
    </div>
  )
}

const InputField = ({ type, placeholder, value, onChange, iconClass }) => (
  <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
    <i className={`${iconClass} text-white`}></i>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
      className='bg-transparent outline-none text-white flex-1'
    />
  </div>
)

export default VendorLoginSignup
