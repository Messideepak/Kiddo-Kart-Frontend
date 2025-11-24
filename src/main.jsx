import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { AdminProvider } from './context/AdminContex.jsx';
import { VendorProvider } from './context/VendorContext.jsx';
import { UserProvider } from './context/UserContext.jsx';
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AdminProvider>
      <VendorProvider>
        <UserProvider>
          <App />
        </UserProvider>
      </VendorProvider>
    </AdminProvider>
  </BrowserRouter>,
);
