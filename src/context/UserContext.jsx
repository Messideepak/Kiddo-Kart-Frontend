// src/context/UserContext.jsx
import { createContext, useEffect, useState, useCallback } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'

// eslint-disable-next-line react-refresh/only-export-components
export const UserContext = createContext()

export const UserProvider = ({ children }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL

  const [isLoggedin, setIsLoggedin] = useState(false)
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)

  axios.defaults.withCredentials = true

  const getUserData = useCallback(async () => {
    try {
      const token = localStorage.getItem('token')
      if (!token) throw new Error('No token found')

      const res = await axios.get(`${backendUrl}/api/user/data`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (res.data.success) {
        setUserData(res.data.userData)
      } else {
        // Don't show toast error here, handle it in getAuthState
        console.error('Failed to fetch user data:', res.data.message)
      }
    } catch (err) {
      setUserData(null)
      // Don't show toast error here, handle it in getAuthState
      console.error('Could not fetch user data:', err?.response?.data?.message)
    }
  }, [backendUrl])

  const getAuthState = useCallback(async () => {
    try {
      // Don't run user auth check on vendor or admin routes
      const currentPath = window.location.pathname
      if (
        currentPath.startsWith('/vendor') ||
        currentPath.startsWith('/admin')
      ) {
        setIsLoggedin(false)
        setUserData(null)
        setLoading(false)
        return
      }

      const token = localStorage.getItem('token')

      if (!token) {
        setIsLoggedin(false)
        setUserData(null)
        setLoading(false)
        return
      }

      const res = await axios.get(`${backendUrl}/api/user/is-auth`, {
        headers: { Authorization: `Bearer ${token}` },
      })

      if (res.data.success) {
        setIsLoggedin(true)
        await getUserData()
      } else {
        setIsLoggedin(false)
        setUserData(null)
      }
    } catch (err) {
      setIsLoggedin(false)
      setUserData(null)
      // Only show toast error on user routes, not vendor/admin routes
      const currentPath = window.location.pathname
      if (
        !currentPath.startsWith('/vendor') &&
        !currentPath.startsWith('/admin')
      ) {
        toast.error(
          err?.response?.data?.message || 'Authentication check failed',
        )
      }
    } finally {
      setLoading(false)
    }
  }, [backendUrl, getUserData])

  useEffect(() => {
    getAuthState()
  }, [getAuthState])

  return (
    <UserContext.Provider
      value={{
        isLoggedin,
        setIsLoggedin,
        userData,
        setUserData,
        getUserData,
        loading,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}
