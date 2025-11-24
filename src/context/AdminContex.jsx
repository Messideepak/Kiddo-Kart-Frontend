import axios from 'axios'
import { createContext, useEffect, useState, useCallback } from 'react'
import { toast } from 'react-toastify'

// eslint-disable-next-line react-refresh/only-export-components
export const AdminContext = createContext()

export const AdminProvider = ({ children }) => {
  axios.defaults.withCredentials = true
  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false)
  const [adminData, setAdminData] = useState(null)

  const getAdminAuthState = useCallback(async () => {
    try {
      // Don't run admin auth check on non-admin routes
      const currentPath = window.location.pathname
      if (!currentPath.startsWith('/admin')) {
        setIsAdminLoggedIn(false)
        setAdminData(null)
        return
      }

      const { data } = await axios.get(
        `${backendUrl}/api/admin/is-authenticated`,
      )
      if (data.success) {
        setIsAdminLoggedIn(true)
        // await getAdminData();
      } else {
        setIsAdminLoggedIn(false)
        setAdminData(null)
      }
    } catch (error) {
      setIsAdminLoggedIn(false)
      setAdminData(null)
      // Only show console log on admin routes
      const currentPath = window.location.pathname
      if (currentPath.startsWith('/admin')) {
        console.log(
          'Admin not authenticated:',
          error?.response?.data?.message || error.message,
        )
      }
    }
  }, [backendUrl])

  const getAdminData = useCallback(async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/admin/data`)
      if (data.success) {
        setAdminData(data.adminData)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }, [backendUrl])

  useEffect(() => {
    getAdminAuthState()
  }, [getAdminAuthState])

  const adminLogout = useCallback(async () => {
    try {
      await axios.get(`${backendUrl}/api/admin/logout`)
      setIsAdminLoggedIn(false)
      setAdminData(null)
      toast.success('Logged out successfully')
    } catch (error) {
      console.error('Logout error:', error)
      // Still clear local state even if API call fails
      setIsAdminLoggedIn(false)
      setAdminData(null)
    }
  }, [backendUrl])

  return (
    <AdminContext.Provider
      value={{
        isAdminLoggedIn,
        setIsAdminLoggedIn,
        adminData,
        setAdminData,
        getAdminData,
        adminLogout,
      }}
    >
      {children}
    </AdminContext.Provider>
  )
}
