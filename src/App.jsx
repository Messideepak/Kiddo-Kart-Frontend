import Navbar from './Components/Navbar'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Footer from './Components/Footer'
import VendorPage from './pages/vendor/VendorPage'
import Payment from './pages/Payment'
import Home from './pages/Home'
import Product from './pages/Product'
import Contact from './pages/Contact'
import LoginSignup from './pages/LoginSignUp'
import EmailVerify from './pages/EmailVerify'
import ResetPassword from './pages/ResetPassword'
import Cart from './pages/Cart'
import AdminLogin from './pages/AdminLogin'
import AdminPanel from './pages/AdminPanel'
import VendorLoginSignup from './pages/vendor/VendorLoginSignup'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useContext } from 'react'
import { VendorContext } from './context/VendorContext'
import { AdminContext } from './context/AdminContex'

function App() {
  const location = useLocation()

  // Admin login state from context
  const { isAdminLoggedIn } = useContext(AdminContext)

  // Vendor login state
  const { isVendorLoggedIn } = useContext(VendorContext)

  // Paths where Navbar and Footer should NOT be displayed
  const isAdminRoute = location.pathname.startsWith('/admin')
  const isVendorRoute = location.pathname.startsWith('/vendor')
  const noHeaderFooterPaths = ['/login']

  // Show header/footer except on admin routes, vendor login page, and login page
  const shouldShowHeaderAndFooter =
    !isAdminRoute &&
    !isVendorRoute &&
    !noHeaderFooterPaths.includes(location.pathname)

  return (
    <div className='min-h-screen flex flex-col'>
      {shouldShowHeaderAndFooter && <Navbar />}

      <main className='flex-grow'>
        <ToastContainer />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/home' element={<Home />} />
          <Route path='/product' element={<Product />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/login' element={<LoginSignup />} />
          <Route path='/verify-email' element={<EmailVerify />} />
          <Route path='/reset-password' element={<ResetPassword />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/payment' element={<Payment />} />

          {/* Vendor Routes */}
          <Route
            path='/vendor/login'
            element={
              !isVendorLoggedIn ? (
                <VendorLoginSignup />
              ) : (
                <Navigate to='/vendor' />
              )
            }
          />
          <Route
            path='/vendor'
            element={
              isVendorLoggedIn ? (
                <VendorPage />
              ) : (
                <Navigate to='/vendor/login' />
              )
            }
          />

          {/* Admin routes */}
          <Route
            path='/admin/*'
            element={!isAdminLoggedIn ? <AdminLogin /> : <AdminPanel />}
          />
        </Routes>
      </main>

      {shouldShowHeaderAndFooter && <Footer />}
    </div>
  )
}

export default App
