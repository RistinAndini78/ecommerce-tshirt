/**
 * Product Card Component
 * Reusable card for displaying product information
 */

import { Link } from 'react-router';
import { ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigation when clicking add to cart
    addToCart(product);
  };

  return (
    <Link 
      to={`/product/${product.id}`}
      className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
    >
      {/* Product Image */}
      <div className="relative h-64 bg-gray-100 flex items-center justify-center p-4 overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 flex items-center justify-center">
          <Eye className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 flex-1 flex flex-col">
        {/* Category Badge */}
        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">
          {product.category}
        </span>

        {/* Product Title */}
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 flex-1">
          {product.title}
        </h3>

        {/* Product Description */}
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center space-x-2 mb-3">
            <div className="flex items-center">
              <span className="text-yellow-500 text-sm">★</span>
              <span className="text-sm text-gray-700 ml-1">
                {product.rating.rate}
              </span>
            </div>
            <span className="text-xs text-gray-500">
              ({product.rating.count} reviews)
            </span>
          </div>
        )}

        {/* Price and Action */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-200">
          <span className="text-2xl font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>
          
          <button
            onClick={handleAddToCart}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2 text-sm font-semibold"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </Link>
  );
};
