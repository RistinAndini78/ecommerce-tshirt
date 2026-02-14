/**
 * Root Layout Component
 * Wraps all pages with common layout elements
 */

import { Outlet } from 'react-router';
import { Navbar } from './components/Navbar';
import { CartProvider } from './context/CartContext';

export const RootLayout = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main>
          <Outlet />
        </main>
      </div>
    </CartProvider>
  );
};
