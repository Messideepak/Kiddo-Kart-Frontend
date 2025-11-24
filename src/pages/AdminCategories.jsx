import React, { useEffect, useState, useCallback } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

const Categories = () => {
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(true)

  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true)
      const { data } = await axios.get(`${backendUrl}/api/admin/categories`, {
        withCredentials: true,
      })
      if (data.success) {
        setCategories(data.data)
      } else {
        toast.error(data.message || 'Failed to fetch categories')
      }
    } catch (err) {
      console.error('Error fetching categories:', err)
      toast.error(err?.response?.data?.message || 'Failed to fetch categories')
    } finally {
      setLoading(false)
    }
  }, [backendUrl])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  const handleAddCategory = async () => {
    if (!name.trim() || !description.trim()) {
      toast.warning('Please fill in both fields.')
      return
    }

    try {
      const { data } = await axios.post(
        `${backendUrl}/api/admin/categories`,
        {
          name,
          description,
        },
        {
          withCredentials: true,
        },
      )

      if (data.success) {
        toast.success(data.message || 'Category added successfully')
        fetchCategories() // Refresh the categories list
        setName('')
        setDescription('')
      } else {
        toast.error(data.message || 'Failed to add category')
      }
    } catch (err) {
      console.error('Error adding category:', err)
      toast.error(err?.response?.data?.message || 'Failed to add category')
    }
  }

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?'))
      return

    try {
      const { data } = await axios.delete(
        `${backendUrl}/api/admin/categories/${id}`,
        {
          withCredentials: true,
        },
      )
      if (data.success) {
        toast.success(data.message || 'Category deleted successfully')
        fetchCategories() // Refresh the categories list
      } else {
        toast.error(data.message || 'Failed to delete category')
      }
    } catch (err) {
      console.error('Error deleting category:', err)
      toast.error(err?.response?.data?.message || 'Failed to delete category')
    }
  }

  return (
    <div className='container mx-auto px-4 py-6'>
      <div className='flex justify-between items-center mb-6'>
        <h1 className='text-3xl font-bold text-gray-800'>
          Category Management
        </h1>
        <p className='text-gray-600'>Total Categories: {categories.length}</p>
      </div>

      {/* Add Category Form */}
      <div className='bg-white rounded-lg shadow p-6 mb-6'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Category Name
            </label>
            <input
              type='text'
              value={name}
              onChange={(e) => setName(e.target.value)}
              className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm'
              placeholder='Enter category name'
            />
          </div>
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-1'>
              Description
            </label>
            <input
              type='text'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className='w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm'
              placeholder='Enter description'
            />
          </div>
          <div className='flex items-end'>
            <button
              onClick={handleAddCategory}
              className='bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded'
            >
              Add Category
            </button>
          </div>
        </div>
      </div>

      {/* Category List */}
      <div className='bg-white rounded-lg shadow overflow-hidden'>
        {loading ? (
          <div className='px-6 py-8 text-center text-gray-500'>
            <div className='text-xl'>Loading categories...</div>
          </div>
        ) : categories.length === 0 ? (
          <div className='px-6 py-4 text-center text-gray-500'>
            No categories available.
          </div>
        ) : (
          <ul className='divide-y divide-gray-200'>
            {categories.map((category) => (
              <li key={category._id} className='px-6 py-4'>
                <div className='flex items-center justify-between'>
                  <div>
                    <p className='text-lg font-medium text-gray-900'>
                      {category.name}
                    </p>
                    <p className='text-sm text-gray-500'>
                      {category.description}
                    </p>
                    <p className='text-xs text-gray-400 mt-1'>
                      Status:{' '}
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          category.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {category.status || 'active'}
                      </span>
                    </p>
                  </div>
                  <div className='space-x-2'>
                    <button
                      onClick={() => handleDeleteCategory(category._id)}
                      className='text-red-600 hover:text-red-900'
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default Categories
