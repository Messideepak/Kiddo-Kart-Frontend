import React, { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

const Vendors = () => {
  const [vendors, setVendors] = useState([])
  const [pendingVendors, setPendingVendors] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all') // 'all' or 'pending'

  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const fetchVendors = useCallback(async () => {
    try {
      setLoading(true)
      const { data } = await axios.get(`${backendUrl}/api/admin/vendors`, {
        withCredentials: true,
      })

      if (data.success) {
        setVendors(data.data)
      } else {
        toast.error(data.message || 'Failed to fetch vendors')
      }
    } catch (error) {
      console.error('Error fetching vendors:', error)
      toast.error(error?.response?.data?.message || 'Failed to fetch vendors')
    } finally {
      setLoading(false)
    }
  }, [backendUrl])

  const fetchPendingVendors = useCallback(async () => {
    try {
      const { data } = await axios.get(
        `${backendUrl}/api/admin/vendors/pending`,
        {
          withCredentials: true,
        },
      )

      if (data.success) {
        setPendingVendors(data.data)
      } else {
        toast.error(data.message || 'Failed to fetch pending vendors')
      }
    } catch (error) {
      console.error('Error fetching pending vendors:', error)
      toast.error(
        error?.response?.data?.message || 'Failed to fetch pending vendors',
      )
    }
  }, [backendUrl])

  useEffect(() => {
    fetchVendors()
    fetchPendingVendors()
  }, [fetchVendors, fetchPendingVendors])

  const handleStatusToggle = async (vendorId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'inactive' : 'active'

    try {
      const { data } = await axios.put(
        `${backendUrl}/api/admin/vendors/${vendorId}/status`,
        { status: newStatus },
        { withCredentials: true },
      )

      if (data.success) {
        toast.success('Vendor status updated successfully')
        fetchVendors() // Refresh the vendor list
      } else {
        toast.error(data.message || 'Failed to update vendor status')
      }
    } catch (error) {
      console.error('Error updating vendor status:', error)
      toast.error(
        error?.response?.data?.message || 'Failed to update vendor status',
      )
    }
  }

  const handleApproveVendor = async (vendorId, reason = '') => {
    try {
      const { data } = await axios.put(
        `${backendUrl}/api/admin/vendors/${vendorId}/approve`,
        { reason },
        { withCredentials: true },
      )

      if (data.success) {
        toast.success('Vendor approved successfully')
        fetchVendors()
        fetchPendingVendors()
      } else {
        toast.error(data.message || 'Failed to approve vendor')
      }
    } catch (error) {
      console.error('Error approving vendor:', error)
      toast.error(error?.response?.data?.message || 'Failed to approve vendor')
    }
  }

  const handleRejectVendor = async (vendorId, reason) => {
    if (!reason.trim()) {
      toast.error('Please provide a reason for rejection')
      return
    }

    try {
      const { data } = await axios.put(
        `${backendUrl}/api/admin/vendors/${vendorId}/reject`,
        { reason },
        { withCredentials: true },
      )

      if (data.success) {
        toast.success('Vendor rejection email sent successfully')
        fetchPendingVendors()
      } else {
        toast.error(data.message || 'Failed to reject vendor')
      }
    } catch (error) {
      console.error('Error rejecting vendor:', error)
      toast.error(error?.response?.data?.message || 'Failed to reject vendor')
    }
  }

  const handleVerificationToggle = async (
    vendorId,
    currentVerificationStatus,
  ) => {
    try {
      const endpoint = currentVerificationStatus
        ? `${backendUrl}/api/admin/vendors/${vendorId}/reject`
        : `${backendUrl}/api/admin/vendors/${vendorId}/approve`

      const { data } = await axios.put(
        endpoint,
        {
          reason: currentVerificationStatus
            ? 'Admin revoked verification'
            : 'Admin approved via toggle',
        },
        { withCredentials: true },
      )

      if (data.success) {
        toast.success(
          currentVerificationStatus
            ? 'Vendor verification revoked successfully'
            : 'Vendor approved successfully',
        )
        fetchVendors()
        fetchPendingVendors()
      } else {
        toast.error(data.message || 'Failed to update verification status')
      }
    } catch (error) {
      console.error('Error updating verification status:', error)
      toast.error(
        error?.response?.data?.message ||
          'Failed to update verification status',
      )
    }
  }

  if (loading) {
    return (
      <div className='container mx-auto px-4 py-6'>
        <div className='flex justify-center items-center h-64'>
          <div className='text-xl'>Loading vendors...</div>
        </div>
      </div>
    )
  }

  return (
    <div className='container mx-auto px-4 py-6'>
      <h1 className='text-3xl font-bold text-gray-800 mb-6'>
        Vendor Management
      </h1>

      {/* Tab Navigation */}
      <div className='mb-6'>
        <div className='border-b border-gray-200'>
          <nav className='-mb-px flex space-x-8'>
            <button
              onClick={() => setActiveTab('all')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'all'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              All Vendors ({vendors.length})
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'pending'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Pending Approval ({pendingVendors.length})
            </button>
          </nav>
        </div>
      </div>

      {/* All Vendors Tab */}
      {activeTab === 'all' && (
        <div className='bg-white rounded-lg shadow overflow-hidden'>
          <table className='min-w-full divide-y divide-gray-200'>
            <thead className='bg-gray-50'>
              <tr>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Company
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Name
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Email
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Phone
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Status
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Admin Verified
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className='bg-white divide-y divide-gray-200'>
              {vendors.length === 0 ? (
                <tr>
                  <td
                    colSpan='7'
                    className='px-6 py-4 text-center text-gray-500'
                  >
                    No vendors found
                  </td>
                </tr>
              ) : (
                vendors.map((vendor) => (
                  <tr key={vendor._id}>
                    <td className='px-6 py-4 text-sm font-medium text-gray-900'>
                      {vendor.companyName}
                    </td>
                    <td className='px-6 py-4 text-sm text-gray-500'>
                      {vendor.name}
                    </td>
                    <td className='px-6 py-4 text-sm text-gray-500'>
                      {vendor.email}
                    </td>
                    <td className='px-6 py-4 text-sm text-gray-500'>
                      {vendor.phoneNumber}
                    </td>
                    <td className='px-6 py-4'>
                      <span
                        className={`px-2 inline-flex text-xs font-semibold rounded-full ${
                          vendor.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {vendor.status === 'active' ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center space-x-2'>
                        <span
                          className={`px-2 inline-flex text-xs font-semibold rounded-full ${
                            vendor.adminVerified
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {vendor.adminVerified ? 'Verified' : 'Pending'}
                        </span>
                        {/* Toggle Switch */}
                        <label className='relative inline-flex items-center cursor-pointer'>
                          <input
                            type='checkbox'
                            className='sr-only peer'
                            checked={vendor.adminVerified}
                            onChange={() =>
                              handleVerificationToggle(
                                vendor._id,
                                vendor.adminVerified,
                              )
                            }
                          />
                          <div className='relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600'></div>
                        </label>
                      </div>
                    </td>
                    <td className='px-6 py-4 text-sm font-medium'>
                      <button
                        className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                          vendor.status === 'active'
                            ? 'bg-red-100 text-red-800 hover:bg-red-200'
                            : 'bg-green-100 text-green-800 hover:bg-green-200'
                        }`}
                        onClick={() =>
                          handleStatusToggle(vendor._id, vendor.status)
                        }
                      >
                        {vendor.status === 'active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Pending Vendors Tab */}
      {activeTab === 'pending' && (
        <div className='bg-white rounded-lg shadow overflow-hidden'>
          <table className='min-w-full divide-y divide-gray-200'>
            <thead className='bg-gray-50'>
              <tr>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Company
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Name
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Email
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Phone
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Address
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Registration Date
                </th>
                <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase'>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className='bg-white divide-y divide-gray-200'>
              {pendingVendors.length === 0 ? (
                <tr>
                  <td
                    colSpan='7'
                    className='px-6 py-4 text-center text-gray-500'
                  >
                    No pending vendors
                  </td>
                </tr>
              ) : (
                pendingVendors.map((vendor) => (
                  <tr key={vendor._id}>
                    <td className='px-6 py-4 text-sm font-medium text-gray-900'>
                      {vendor.companyName}
                    </td>
                    <td className='px-6 py-4 text-sm text-gray-500'>
                      {vendor.name}
                    </td>
                    <td className='px-6 py-4 text-sm text-gray-500'>
                      {vendor.email}
                    </td>
                    <td className='px-6 py-4 text-sm text-gray-500'>
                      {vendor.phoneNumber}
                    </td>
                    <td className='px-6 py-4 text-sm text-gray-500'>
                      {vendor.address}
                    </td>
                    <td className='px-6 py-4 text-sm text-gray-500'>
                      {new Date(vendor.createdAt).toLocaleDateString()}
                    </td>
                    <td className='px-6 py-4 text-sm font-medium space-x-2'>
                      <button
                        className='bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700'
                        onClick={() => handleApproveVendor(vendor._id)}
                      >
                        Approve
                      </button>
                      <button
                        className='bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700'
                        onClick={() => {
                          const reason = prompt(
                            'Please provide a reason for rejection:',
                          )
                          if (reason) {
                            handleRejectVendor(vendor._id, reason)
                          }
                        }}
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Vendors
