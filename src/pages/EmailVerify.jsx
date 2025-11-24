import axios from 'axios';
import React, { useContext, useEffect, useRef } from 'react';
import { UserContext } from '../context/UserContext'; // updated import
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const EmailVerify = () => {
  const { backendUrl, isLoggedin, userData, getUserData } =
    useContext(UserContext);
  const navigate = useNavigate();
  const inputRefs = useRef([]);

  axios.defaults.withCredentials = true;

  const handleInput = (e, index) => {
    const value = e.target.value;

    if (!/^\d*$/.test(value)) return; // only allow digits

    if (value.length > 1) {
      e.target.value = value[0]; // restrict to one character
    }

    if (value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !e.target.value && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData.getData('text').slice(0, 6);
    paste.split('').forEach((char, i) => {
      if (inputRefs.current[i]) {
        inputRefs.current[i].value = char;
      }
    });

    if (inputRefs.current[paste.length - 1]) {
      inputRefs.current[paste.length - 1].focus();
    }
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    const otp = inputRefs.current.map((ref) => ref?.value || '').join('');

    if (otp.length !== 6 || !/^\d{6}$/.test(otp)) {
      return toast.error('Please enter a valid 6-digit code.');
    }

    try {
      const { data } = await axios.post(`${backendUrl}/verify-account`, {
        otp,
      });

      if (data.success) {
        toast.success(data.message);
        await getUserData();
        navigate('/');
      } else {
        toast.error(data.message || 'Verification failed.');
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    if (isLoggedin && userData?.isAccountVerify) {
      navigate('/');
    }
  }, [isLoggedin, userData, navigate]);

  return (
    <div className='flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to-purple-400 p-5 font-sans'>
      <form
        className='bg-slate-900 p-8 rounded-lg shadow-lg w-full max-w-sm text-sm'
        onSubmit={onSubmitHandler}
      >
        <h2 className='mb-4 text-2xl font-semibold text-white text-center'>
          Verify Your Email
        </h2>
        <p className='mb-6 text-indigo-300 text-center'>
          Enter the 6-digit OTP sent to your registered email.
        </p>

        <div className='flex justify-between mb-8 gap-2' onPaste={handlePaste}>
          {Array(6)
            .fill('')
            .map((_, index) => (
              <input
                key={index}
                type='text'
                maxLength='1'
                required
                pattern='\d{1}'
                className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md focus:ring-2 ring-indigo-500'
                ref={(el) => (inputRefs.current[index] = el)}
                onInput={(e) => handleInput(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
            ))}
        </div>

        <button
          type='submit'
          className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full hover:opacity-90 transition'
        >
          Verify Email
        </button>
      </form>
    </div>
  );
};

export default EmailVerify;
