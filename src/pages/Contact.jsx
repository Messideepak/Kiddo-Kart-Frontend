import React, { useState } from 'react';
import { toast } from 'react-toastify';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Placeholder logic for sending form data
    if (formData.name && formData.email && formData.message) {
      // Here you can send it to your backend or email service
      toast.success('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } else {
      toast.error('Please fill all the fields');
    }
  };

  return (
    <div className='min-h-screen py-12 px-4 mt-20 font-Intersb'>
      <div className='max-w-4xl mx-auto bg-[#FDF6EB] p-8 rounded-xl shadow-md'>
        <h2 className='text-3xl font-bold text-center text-gray-800 mb-8 font-Quicksand'>
          Contact Us
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          {/* Contact Info */}
          <div>
            <h3 className='text-xl font-semibold mb-4 text-[#1c3f3a]'>
              Get in Touch
            </h3>
            <p className='text-gray-600 mb-4'>
              We'd love to hear from you! Whether you have a question about
              products, shipping, or anything else, our team is ready to help.
            </p>
            <ul className='text-gray-700 space-y-2'>
              <li>📍 Location: Kathmandu, Nepal</li>
              <li>📞 Phone: +977-9800000001</li>
              <li>✉️ Email: support@kiddoKart.com</li>
            </ul>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className='space-y-4'>
            <div>
              <label
                htmlFor='name'
                className='block text-sm font-medium text-gray-700'
              >
                Name
              </label>
              <input
                type='text'
                id='name'
                name='name'
                value={formData.name}
                onChange={handleChange}
                className='mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#1c3f3a]'
                placeholder='Your name'
                required
              />
            </div>
            <div>
              <label
                htmlFor='email'
                className='block text-sm font-medium text-gray-700'
              >
                Email
              </label>
              <input
                type='email'
                id='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                className='mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#1c3f3a]'
                placeholder='you@example.com'
                required
              />
            </div>
            <div>
              <label
                htmlFor='message'
                className='block text-sm font-medium text-gray-700'
              >
                Message
              </label>
              <textarea
                id='message'
                name='message'
                rows='4'
                value={formData.message}
                onChange={handleChange}
                className='mt-1 block w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#1c3f3a]'
                placeholder='Write your message...'
                required
              ></textarea>
            </div>
            <button
              type='submit'
              className='w-full bg-[#1c3f3a] text-white py-2 px-4 rounded-md hover:bg-[#162f2b] transition'
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
