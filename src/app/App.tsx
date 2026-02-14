/**
 * Main Application Component
 * Entry point for the e-commerce demo application
 */

import { RouterProvider } from 'react-router';
import { router } from './routes';

export default function App() {
  return <RouterProvider router={router} />;
}
