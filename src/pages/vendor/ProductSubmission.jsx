import React, { useState, useContext, useEffect } from 'react'
import { VendorContext } from '../../context/VendorContext'

const ProductSubmission = () => {
  const { backendUrl } = useContext(VendorContext)
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    category: '',
    image: null,
  })
  const [imagePreview, setImagePreview] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [categories, setCategories] = useState([])
  const [loadingCategories, setLoadingCategories] = useState(true)

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoadingCategories(true)
        const response = await fetch(`${backendUrl}/api/admin/categories`, {
          credentials: 'include',
        })
        const data = await response.json()

        if (data.success) {
          setCategories(data.data)
        } else {
          console.error('Failed to fetch categories:', data.message)
          setMessage('Failed to load categories. Using default options.')
        }
      } catch (error) {
        console.error('Error fetching categories:', error)
        setMessage('Error loading categories. Using default options.')
      } finally {
        setLoadingCategories(false)
      }
    }

    fetchCategories()
  }, [backendUrl])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setMessage('Image size should be less than 5MB')
        return
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        setMessage('Please select a valid image file')
        return
      }

      setForm((prev) => ({ ...prev, image: file }))

      const reader = new FileReader()
      reader.onloadend = () => setImagePreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setIsLoading(true)

    // Basic validation
    if (!form.name || !form.price || !form.category) {
      setMessage('Please fill in all required fields (Name, Price, Category)')
      setIsLoading(false)
      return
    }

    const formData = new FormData()
    formData.append('name', form.name)
    formData.append('description', form.description)
    formData.append('price', form.price)
    formData.append('stock', form.stock)
    formData.append('category', form.category)
    if (form.image) formData.append('image', form.image)

    try {
      const response = await fetch(`${backendUrl}/api/products`, {
        method: 'POST',
        body: formData,
        credentials: 'include', // Important for cookie-based auth
      })

      const data = await response.json()

      if (data.success) {
        setMessage('Product submitted successfully!')
        // Reset form on success
        setForm({
          name: '',
          description: '',
          price: '',
          stock: '',
          category: '',
          image: null,
        })
        setImagePreview('')
      } else {
        setMessage(data.message || 'Failed to submit product')
      }
    } catch (error) {
      console.error('Error submitting product:', error)
      setMessage(
        'Error submitting product. Please check your connection and try again.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='max-w-lg mx-auto p-6 bg-white rounded-lg shadow'>
      <h2 className='text-2xl font-semibold mb-6 text-[#1c3f3a] text-center'>
        Submit a New Product
      </h2>

      {message && (
        <p
          className={`mb-4 text-center ${
            message.includes('success') ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        <input
          type='text'
          name='name'
          value={form.name}
          onChange={handleChange}
          placeholder='Product Name'
          className='border p-2 rounded'
          required
        />
        <textarea
          name='description'
          value={form.description}
          onChange={handleChange}
          placeholder='Product Description'
          rows={4}
          className='border p-2 rounded resize-none'
          required
        />
        <input
          type='number'
          name='price'
          value={form.price}
          onChange={handleChange}
          placeholder='Price'
          min='0'
          step='0.01'
          className='border p-2 rounded'
          required
        />
        <input
          type='number'
          name='stock'
          value={form.stock}
          onChange={handleChange}
          placeholder='Stock Quantity'
          min='0'
          className='border p-2 rounded'
          required
        />
        <select
          name='category'
          value={form.category}
          onChange={handleChange}
          className='border p-2 rounded'
          required
          disabled={loadingCategories}
        >
          <option value=''>
            {loadingCategories ? 'Loading categories...' : 'Select Category'}
          </option>
          {categories.length > 0 ? (
            categories.map((category) => (
              <option key={category._id} value={category.name}>
                {category.name}
              </option>
            ))
          ) : (
            // Fallback options if API fails
            <>
              <option value='Toys'>Toys</option>
              <option value='Clothing'>Clothing</option>
              <option value='Electronics'>Electronics</option>
              <option value='Books'>Books</option>
              <option value='Games'>Games</option>
              <option value='Baby Care'>Baby Care</option>
              <option value='Sports'>Sports & Outdoor</option>
              <option value='Educational'>Educational</option>
            </>
          )}
        </select>

        <div>
          <label className='block mb-1 font-medium text-[#1c3f3a]'>
            Upload Product Image
          </label>
          <input type='file' accept='image/*' onChange={handleImageChange} />
          {imagePreview && (
            <img
              src={imagePreview}
              alt='Preview'
              className='mt-3 max-h-48 rounded border'
            />
          )}
        </div>

        <button
          type='submit'
          disabled={isLoading}
          className={`py-2 rounded transition text-white ${
            isLoading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-[#1c3f3a] hover:opacity-90'
          }`}
        >
          {isLoading ? 'Submitting...' : 'Submit Product'}
        </button>
      </form>
    </div>
  )
}

export default ProductSubmission
