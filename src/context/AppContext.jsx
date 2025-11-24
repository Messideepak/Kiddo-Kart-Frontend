// import axios from 'axios';
// import { createContext, useEffect, useState } from 'react';
// import { toast } from 'react-toastify';

// // ✅ Create the context
// // eslint-disable-next-line react-refresh/only-export-components
// export const AppContent = createContext();

// export const AppContextProvider = ({ children }) => {
//   axios.defaults.withCredentials = true;

//   // ✅ Always define backend URL from env
//   const backendUrl = import.meta.env.VITE_BACKEND_URL;

//   // --------------------------
//   // STATES
//   const [isLoggedin, setIsLoggedin] = useState(false);
//   const [userData, setUserData] = useState(null);

//   const [isVendorLoggedIn, setIsVendorLoggedIn] = useState(false);
//   const [vendorData, setVendorData] = useState(null);

//   const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
//   const [adminData, setAdminData] = useState(null);

//   // --------------------------
//   // USER
//   const getAuthState = async () => {
//     try {
//       const { data } = await axios.get(`${backendUrl}/api/user/is-auth`);
//       if (data.success) {
//         setIsLoggedin(true);
//         await getUserData();
//       } else {
//         setIsLoggedin(false);
//         setUserData(null);
//       }
//     } catch (error) {
//       setIsLoggedin(false);
//       setUserData(null);
//       toast.error(error?.response?.data?.message || error.message);
//     }
//   };

//   const getUserData = async () => {
//     try {
//       const { data } = await axios.get(`${backendUrl}/api/user/data`);
//       if (data.success) {
//         setUserData(data.userData);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message || error.message);
//     }
//   };

//   // --------------------------
//   // VENDOR
//   const getVendorAuthState = async () => {
//     try {
//       const { data } = await axios.get(
//         `${backendUrl}/api/vendor/is-authenticated`,
//       );
//       if (data.success) {
//         setIsVendorLoggedIn(true);
//         await getVendorData();
//       } else {
//         setIsVendorLoggedIn(false);
//         setVendorData(null);
//       }
//     } catch (error) {
//       setIsVendorLoggedIn(false);
//       setVendorData(null);
//       toast.error(error?.response?.data?.message || error.message);
//     }
//   };

//   const getVendorData = async () => {
//     try {
//       const { data } = await axios.get(`${backendUrl}/api/vendor/data`);
//       if (data.success) {
//         setVendorData(data.vendorData);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message || error.message);
//     }
//   };

//   // --------------------------
//   // ADMIN
//   const getAdminAuthState = async () => {
//     try {
//       const { data } = await axios.get(
//         `${backendUrl}/api/admin/is-authenticated`,
//       );
//       if (data.success) {
//         setIsAdminLoggedIn(true);
//         await getAdminData();
//       } else {
//         setIsAdminLoggedIn(false);
//         setAdminData(null);
//       }
//     } catch (error) {
//       setIsAdminLoggedIn(false);
//       setAdminData(null);
//       toast.error(error?.response?.data?.message || error.message);
//     }
//   };

//   const getAdminData = async () => {
//     try {
//       const { data } = await axios.get(`${backendUrl}/api/admin/data`);
//       if (data.success) {
//         setAdminData(data.adminData);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       toast.error(error?.response?.data?.message || error.message);
//     }
//   };

//   // --------------------------
//   // EFFECTS
//   useEffect(() => {
//     getAuthState();
//   }, []);
//   useEffect(() => {
//     getVendorAuthState();
//   }, []);
//   useEffect(() => {
//     getAdminAuthState();
//   }, []);

//   // --------------------------
//   // PROVIDER VALUE
//   const value = {
//     backendUrl,

//     // User
//     isLoggedin,
//     setIsLoggedin,
//     userData,
//     setUserData,
//     getUserData,

//     // Vendor
//     isVendorLoggedIn,
//     setIsVendorLoggedIn,
//     vendorData,
//     setVendorData,
//     getVendorData,

//     // Admin
//     isAdminLoggedIn,
//     setIsAdminLoggedIn,
//     adminData,
//     setAdminData,
//     getAdminData,
//   };

//   return <AppContent.Provider value={value}>{children}</AppContent.Provider>;
// };
