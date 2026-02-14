/**
 * Category Page
 * 
 * RENDERING STRATEGY: Static Site Generation (SSG) Pattern
 * 
 * This page demonstrates an SSG-like pattern where data would ideally
 * be pre-fetched and cached at build time. In Next.js, this would use
 * getStaticProps and getStaticPaths to generate static pages for each category.
 * 
 * In this React implementation, we simulate SSG by:
 * - Fetching category data once on mount
 * - Using a predefined list of categories (like getStaticPaths)
 * - Implementing caching-friendly patterns
 * 
 * Key SSG Characteristics:
 * - Pages are generated for known categories at build time
 * - Optimal performance (pre-rendered HTML)
 * - Good for content that doesn't change frequently
 * - In Next.js, would use getStaticProps + getStaticPaths
 * - Can be regenerated with ISR (Incremental Static Regeneration)
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { ProductGrid } from '../components/ProductGrid';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ErrorMessage } from '../components/ErrorMessage';
import { fetchProductsByCategory } from '../services/apiService';

/**
 * Static category paths (simulates getStaticPaths)
 * In Next.js SSG, these would be pre-generated at build time
 */
const STATIC_CATEGORIES = [
  "men's clothing",
  "women's clothing",
  "electronics",
  "jewelery"
];

export const CategoryPage = () => {
  const { category } = useParams();
  
  // Local state for category products
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * SSG-Pattern Data Fetching
   * In Next.js, this data would be fetched at build time via getStaticProps
   * and the page would be served as static HTML
   */
  useEffect(() => {
    const loadCategoryProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        // Validate category exists in static paths
        if (!STATIC_CATEGORIES.includes(category)) {
          throw new Error('Category not found');
        }
        
        // Fetch products for this category
        // In Next.js SSG, this would happen at build time
        const data = await fetchProductsByCategory(category);
        setProducts(data);
      } catch (err) {
        setError(err.message || 'Failed to load category products');
      } finally {
        setLoading(false);
      }
    };

    loadCategoryProducts();
  }, [category]); // Re-fetch when category changes

  /**
   * Format category name for display
   */
  const formatCategoryName = (cat) => {
    return cat
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // Loading State
  if (loading) {
    return <LoadingSpinner message="Loading category..." />;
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
          Back to All Products
        </Link>

        {/* Category Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {formatCategoryName(category)}
          </h1>
          <p className="text-gray-600">
            Explore our {category} collection
          </p>
          <p className="text-sm text-gray-500 mt-1">
            {products.length} products in this category
          </p>
        </div>

        {/* Category Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link to="/" className="text-blue-600 hover:text-blue-700">
                Home
              </Link>
            </li>
            <li className="text-gray-500">/</li>
            <li>
              <span className="text-gray-700">
                {formatCategoryName(category)}
              </span>
            </li>
          </ol>
        </nav>

        {/* Product Grid */}
        <ProductGrid products={products} />

        {/* Related Categories */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Browse Other Categories
          </h2>
          <div className="flex flex-wrap gap-3">
            {STATIC_CATEGORIES.filter(cat => cat !== category).map((cat) => (
              <Link
                key={cat}
                to={`/category/${cat}`}
                className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors font-medium"
              >
                {formatCategoryName(cat)}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
