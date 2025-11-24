import React, { useContext, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext'; // updated import
import axios from 'axios';
import { toast } from 'react-toastify';

const ResetPassword = () => {
  const navigate = useNavigate();
  const { backendUrl } = useContext(UserContext);

  const [email, setEmail] = useState('');
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);

  const inputRefs = useRef([]);

  axios.defaults.withCredentials = true;

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleInput = (e, index) => {
    const value = e.target.value;
    if (!/^\d*$/.test(value)) return; // digits only

    if (value.length > 1) {
      e.target.value = value[0]; // allow only one character
    }

    if (value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData.getData('text').slice(0, 6);
    paste.split('').forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  };

  const onSubmitEmail = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${backendUrl}/send-reset-otp`, {
        email,
      });
      if (data.success) {
        toast.success(data.message);
        setIsEmailSent(true);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const onSubmitOTP = async (e) => {
    e.preventDefault();
    const otpArray = inputRefs.current.map((ref) => ref?.value || '');
    const enteredOtp = otpArray.join('');

    if (enteredOtp.length !== 6) {
      return toast.error('Please enter the full 6-digit OTP.');
    }

    setOtp(enteredOtp);
    setIsOtpSubmitted(true);
  };

  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(`${backendUrl}/reset-password`, {
        email,
        otp,
        newPassword,
      });

      if (data.success) {
        toast.success(data.message);
        navigate('/login');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  return (
    <div className='flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-200 to-purple-400 p-5 font-sans'>
      {/* Step 1: Enter Email */}
      {!isEmailSent && (
        <form
          className='bg-slate-900 p-8 rounded-lg shadow-lg w-full max-w-sm text-sm'
          onSubmit={onSubmitEmail}
        >
          <h2 className='text-2xl font-semibold text-white text-center mb-4'>
            Reset Password
          </h2>
          <p className='text-indigo-300 text-center mb-6'>
            Enter your registered email.
          </p>
          <div className='flex items-center gap-3 w-full px-5 py-2.5 mb-4 rounded-full bg-[#333A5C]'>
            <i className='fa-regular fa-envelope text-white'></i>
            <input
              type='email'
              placeholder='Email address'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className='bg-transparent text-white outline-none w-full'
            />
          </div>
          <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full'>
            Send OTP
          </button>
        </form>
      )}

      {/* Step 2: Enter OTP */}
      {isEmailSent && !isOtpSubmitted && (
        <form
          className='bg-slate-900 p-8 rounded-lg shadow-lg w-full max-w-sm text-sm'
          onSubmit={onSubmitOTP}
        >
          <h2 className='text-2xl font-semibold text-white text-center mb-4'>
            Enter OTP
          </h2>
          <p className='text-indigo-300 text-center mb-6'>
            Enter the 6-digit code sent to your email.
          </p>

          <div
            className='flex justify-between mb-8 gap-2'
            onPaste={handlePaste}
          >
            {Array(6)
              .fill(0)
              .map((_, index) => (
                <input
                  type='text'
                  maxLength='1'
                  key={index}
                  required
                  className='w-12 h-12 text-xl text-white text-center bg-[#333A5C] rounded-md'
                  ref={(el) => (inputRefs.current[index] = el)}
                  onInput={(e) => handleInput(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                />
              ))}
          </div>

          <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full'>
            Verify OTP
          </button>
        </form>
      )}

      {/* Step 3: Enter New Password */}
      {isOtpSubmitted && (
        <form
          className='bg-slate-900 p-8 rounded-lg shadow-lg w-full max-w-sm text-sm'
          onSubmit={onSubmitNewPassword}
        >
          <h2 className='text-2xl font-semibold text-white text-center mb-4'>
            Set New Password
          </h2>
          <p className='text-indigo-300 text-center mb-6'>
            Enter your new password below.
          </p>
          <div className='flex items-center gap-3 w-full px-5 py-2.5 mb-4 rounded-full bg-[#333A5C]'>
            <i className='fa-solid fa-lock text-white'></i>
            <input
              type='password'
              placeholder='New password'
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              className='bg-transparent text-white outline-none w-full'
            />
          </div>
          <button className='w-full py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full'>
            Set Password
          </button>
        </form>
      )}
    </div>
  );
};

export default ResetPassword;
