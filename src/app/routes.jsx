/**
 * Application Routes Configuration
 * Using React Router for client-side routing
 */

import { createBrowserRouter } from 'react-router';
import { RootLayout } from './RootLayout';
import { ProductCatalog } from './pages/ProductCatalog';
import { ProductDetail } from './pages/ProductDetail';
import { CategoryPage } from './pages/CategoryPage';
import { CartPage } from './pages/CartPage';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: ProductCatalog,
      },
      {
        path: 'product/:id',
        Component: ProductDetail,
      },
      {
        path: 'category/:category',
        Component: CategoryPage,
      },
      {
        path: 'cart',
        Component: CartPage,
      },
      {
        path: '*',
        Component: NotFound,
      },
    ],
  },
]);
