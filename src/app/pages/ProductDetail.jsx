/**
 * Product Detail Page
 * 
 * RENDERING STRATEGY: Server-Side Rendering (SSR) Pattern
 * 
 * This page demonstrates an SSR-like pattern where data is fetched
 * for each request. In a true Next.js SSR setup, this would use
 * getServerSideProps and data would be fetched on the server.
 * 
 * In this React implementation, we simulate SSR by:
 * - Fetching data immediately when the component mounts
 * - Fetching fresh data on every route parameter change
 * - Not caching data (always fresh)
 * 
 * Key SSR Characteristics:
 * - Data is fetched on every page visit
 * - Always shows latest data
 * - Good for dynamic, personalized, or frequently updated content
 * - In Next.js, would use getServerSideProps
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { ShoppingCart, ArrowLeft, Star } from 'lucide-react';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { useCart } from '../context/CartContext';
import { fetchProductById } from '../services/apiService';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  // Local state for product data
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [addedToCart, setAddedToCart] = useState(false);

  /**
   * SSR-Pattern Data Fetching
   * Fetches product data on every route change (simulates SSR behavior)
   */
  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch product by ID (simulates server-side data fetching)
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]); // Re-fetch when ID changes (SSR-like behavior)

  /**
   * Handle add to cart with visual feedback
   */
  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
    
    // Reset feedback after 2 seconds
    setTimeout(() => {
      setAddedToCart(false);
    }, 2000);
  };

  // Loading State
  if (loading) {
    return <LoadingSpinner message="Loading product details..." />;
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Link>
          <ErrorMessage message={error} />
        </div>
      </div>
    );
  }

  // Success State
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link 
          to="/" 
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </Link>

        {/* Product Detail */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
              <ImageWithFallback
                src={product.image}
                alt={product.title}
                className="max-h-96 object-contain"
              />
            </div>

            {/* Product Information */}
            <div className="flex flex-col">
              {/* Category Badge */}
              <Link
                to={`/category/${product.category}`}
                className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-2 hover:text-blue-700 w-fit"
              >
                {product.category}
              </Link>

              {/* Product Title */}
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {product.title}
              </h1>

              {/* Rating */}
              {product.rating && (
                <div className="flex items-center space-x-3 mb-6">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.round(product.rating.rate)
                            ? 'text-yellow-500 fill-yellow-500'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-700">
                    {product.rating.rate} / 5
                  </span>
                  <span className="text-gray-500">
                    ({product.rating.count} reviews)
                  </span>
                </div>
              )}

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </span>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-2">
                  Description
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className={`w-full py-4 px-6 rounded-lg font-semibold text-lg flex items-center justify-center space-x-3 transition-all ${
                  addedToCart
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-blue-600 hover:bg-blue-700'
                } text-white`}
              >
                <ShoppingCart className="h-6 w-6" />
                <span>{addedToCart ? 'Added to Cart!' : 'Add to Cart'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
