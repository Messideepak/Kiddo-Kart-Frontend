import axios from 'axios'
import { createContext, useEffect, useState, useCallback } from 'react'
import { toast } from 'react-toastify'

// eslint-disable-next-line react-refresh/only-export-components
export const VendorContext = createContext()

export const VendorProvider = ({ children }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL
  axios.defaults.withCredentials = true

  const [isVendorLoggedIn, setIsVendorLoggedIn] = useState(false)
  const [vendorData, setVendorData] = useState(null)

  const getVendorData = useCallback(async () => {
    try {
      console.log('getVendorData called')
      const { data } = await axios.get(`${backendUrl}/api/vendor/data`)
      console.log('getVendorData response:', data)
      if (data.success) {
        setVendorData(data.vendorData)
      } else {
        console.log('getVendorData failed:', data.message)
        toast.error(data.message || 'Failed to fetch vendor data')
      }
    } catch (error) {
      console.log('getVendorData error:', error)
      toast.error(error?.response?.data?.message || error.message)
    }
  }, [backendUrl])

  const getVendorAuthState = useCallback(async () => {
    try {
      // Don't run vendor auth check on non-vendor routes
      const currentPath = window.location.pathname
      if (!currentPath.startsWith('/vendor')) {
        setIsVendorLoggedIn(false)
        setVendorData(null)
        return
      }

      console.log('getVendorAuthState called on vendor route')
      const { data } = await axios.get(
        `${backendUrl}/api/vendor/is-authenticated`,
        {
          withCredentials: true, // Use cookies instead of localStorage token
        },
      )
      console.log('getVendorAuthState response:', data)
      if (data.success) {
        setIsVendorLoggedIn(true)
        await getVendorData()
      } else {
        setIsVendorLoggedIn(false)
        setVendorData(null)
      }
    } catch (error) {
      setIsVendorLoggedIn(false)
      setVendorData(null)
      // Only show console error on vendor routes
      const currentPath = window.location.pathname
      if (currentPath.startsWith('/vendor')) {
        console.error(
          'Vendor not authenticated:',
          error?.response?.data?.message || error.message,
        )
      }
    }
  }, [backendUrl, getVendorData])

  useEffect(() => {
    getVendorAuthState()
  }, [getVendorAuthState])

  const vendorLogout = useCallback(async () => {
    try {
      await axios.get(`${backendUrl}/api/vendor/logout`)
      setIsVendorLoggedIn(false)
      setVendorData(null)
      toast.success('Logged out successfully')
    } catch (error) {
      console.error('Logout error:', error)
      // Still clear local state even if API call fails
      setIsVendorLoggedIn(false)
      setVendorData(null)
    }
  }, [backendUrl])

  return (
    <VendorContext.Provider
      value={{
        isVendorLoggedIn,
        setIsVendorLoggedIn,
        vendorData,
        setVendorData,
        getVendorData,
        vendorLogout,
        backendUrl,
      }}
    >
      {children}
    </VendorContext.Provider>
  )
}
