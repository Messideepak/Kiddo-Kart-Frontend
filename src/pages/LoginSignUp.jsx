// src/pages/LoginSignup.jsx
import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/images/kiddokart.svg';
import { UserContext } from '../context/UserContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const LoginSignup = () => {
  const navigate = useNavigate();
  const { setIsLoggedin, getUserData } = useContext(UserContext);

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const [state, setState] = useState('Login'); // 'Login' or 'Sign Up'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    axios.defaults.withCredentials = true;

    try {
      if (state === 'Sign Up') {
        const { data } = await axios.post(`${backendUrl}/api/auth/register`, {
          name,
          email,
          password,
          phoneNumber,
        });

        if (data.success) {
          localStorage.setItem('token', data.token); // Save token
          toast.success(data.message || 'Successfully registered!');
          setIsLoggedin(true);
          await getUserData();
          navigate('/');
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(`${backendUrl}/api/auth/login`, {
          email,
          password,
        });

        if (data.success) {
          localStorage.setItem('token', data.token); // Save token
          toast.success(data.message || 'Successfully logged in!');
          setIsLoggedin(true);
          await getUserData();
          navigate('/');
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-[#1c3f3a]'>
      <img
        onClick={() => navigate('/')}
        src={logo}
        alt='KiddoKart Logo'
        className='absolute left-5 sm:left-20 top-5 sm:w-32 cursor-pointer rounded-2xl w-auto'
      />

      <div className='bg-[#0b0f0e] p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm'>
        <h2 className='text-3xl font-semibold text-white text-center mb-3'>
          {state === 'Sign Up' ? 'Create Account' : 'Login'}
        </h2>

        <form onSubmit={onSubmitHandler}>
          {state === 'Sign Up' && (
            <>
              <div className='mb-4 flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]'>
                <i className='fa-regular fa-user text-white'></i>
                <input
                  type='text'
                  placeholder='Full Name'
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className='bg-transparent outline-none text-white w-full'
                />
              </div>

              <div className='mb-4 flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]'>
                <i className='fa-solid fa-phone text-white'></i>
                <input
                  type='tel'
                  placeholder='Phone Number'
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  required
                  className='bg-transparent outline-none text-white w-full'
                />
              </div>
            </>
          )}

          <div className='mb-4 flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]'>
            <i className='fa-regular fa-envelope text-white'></i>
            <input
              type='email'
              placeholder='Email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className='bg-transparent outline-none text-white w-full'
            />
          </div>

          <div className='mb-4 flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C]'>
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
              />
            </button>
          </div>

          {state === 'Login' && (
            <p
              onClick={() => navigate('/reset-password')}
              className='mb-4 text-indigo-500 cursor-pointer text-xs text-right'
            >
              Forgot Password?
            </p>
          )}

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
            onClick={() => setState(state === 'Sign Up' ? 'Login' : 'Sign Up')}
          >
            {state === 'Sign Up' ? 'Login here' : 'Sign up'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginSignup;
