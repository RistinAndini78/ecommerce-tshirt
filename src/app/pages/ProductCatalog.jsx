/**
 * Product Catalog Page
 * 
 * RENDERING STRATEGY: Client-Side Rendering (CSR)
 * 
 * This page demonstrates CSR by fetching product data on the client side
 * using useEffect and fetch API. Data is loaded after the component mounts,
 * which is visible through the loading state.
 * 
 * Key CSR Characteristics:
 * - Data fetching happens in useEffect (client-side only)
 * - Loading state is visible to users
 * - Page renders immediately, then populates with data
 * - Good for dynamic content that changes frequently
 */

import { useState, useEffect } from 'react';
import { ProductGrid } from '../components/ProductGrid';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { fetchProducts } from '../services/apiService';

export const ProductCatalog = () => {
  // Local state management using useState
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Client-Side Data Fetching
   * useEffect runs after component mounts, fetching data from API
   */
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch products from API (client-side)
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message || 'Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []); // Empty dependency array = run once on mount

  /**
   * Retry handler for error state
   */
  const handleRetry = () => {
    setLoading(true);
    setError(null);
    // Re-run effect by forcing component update
    fetchProducts()
      .then(setProducts)
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  // Loading State
  if (loading) {
    return <LoadingSpinner message="Loading products..." />;
  }

  // Error State
  if (error) {
    return <ErrorMessage message={error} onRetry={handleRetry} />;
  }

  // Success State
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            All Products
          </h1>
          <p className="text-gray-600">
            Browse our complete collection of products
          </p>
          <p className="text-sm text-gray-500 mt-1">
            {products.length} products available
          </p>
        </div>

        {/* Product Grid */}
        <ProductGrid products={products} />
      </div>
    </div>
  );
};
