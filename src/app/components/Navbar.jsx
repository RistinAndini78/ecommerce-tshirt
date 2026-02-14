/**
 * Navigation Bar Component
 * Displays main navigation and cart item count
 */

import { Link } from 'react-router';
import { ShoppingCart, Home, Grid3x3 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Navbar = () => {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <Grid3x3 className="h-6 w-6" />
            <span className="text-xl font-bold">Modern Shop</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            <Link 
              to="/" 
              className="flex items-center space-x-1 hover:text-blue-400 transition-colors"
            >
              <Home className="h-5 w-5" />
              <span>Products</span>
            </Link>

            <Link 
              to="/category/men's clothing" 
              className="hover:text-blue-400 transition-colors"
            >
              Men's
            </Link>

            <Link 
              to="/category/women's clothing" 
              className="hover:text-blue-400 transition-colors"
            >
              Women's
            </Link>

            <Link 
              to="/category/electronics" 
              className="hover:text-blue-400 transition-colors"
            >
              Electronics
            </Link>

            <Link 
              to="/category/jewelery" 
              className="hover:text-blue-400 transition-colors"
            >
              Jewelry
            </Link>

            {/* Cart with Badge */}
            <Link 
              to="/cart" 
              className="relative flex items-center space-x-1 hover:text-blue-400 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
