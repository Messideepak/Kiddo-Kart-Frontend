// src/pages/Product.jsx
import React, { useState, useEffect, useContext } from 'react';
import ProductCard from '../Components/ProductCard';
import { UserContext } from '../context/UserContext';

const Product = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { backendUrl } = useContext(UserContext) || {};
  const apiBase = backendUrl || import.meta.env.VITE_BACKEND_URL; // fallback in case context is not ready

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${apiBase}/api/products`, {
          credentials: 'include',
        });

        // ✅ Defensive check before parsing
        if (!response.ok) {
          const text = await response.text();
          throw new Error(`HTTP ${response.status}: ${text}`);
        }

        const data = await response.json();

        if (data.success) {
          setProducts(data.products);
        } else {
          throw new Error(data.message || 'Failed to fetch products');
        }
      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [apiBase]);

  return (
    <div className='min-h-screen bg-white py-12 px-4'>
      <div className='max-w-6xl mx-auto mt-20'>
        <h2 className='text-3xl font-bold mb-8 text-gray-800 text-center'>
          Our Products
        </h2>

        {loading ? (
          <p className='text-center text-gray-500'>Loading products...</p>
        ) : error ? (
          <p className='text-center text-red-500'>Error: {error}</p>
        ) : products.length === 0 ? (
          <p className='text-center text-gray-500'>No products found.</p>
        ) : (
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Product;
