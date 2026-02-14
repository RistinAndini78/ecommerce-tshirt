/**
 * API Service Layer
 * Centralized service for all API calls to Fake Store API
 * https://fakestoreapi.com
 */

const API_BASE_URL = 'https://fakestoreapi.com';

/**
 * Fetch all products from the API
 * Used for Client-Side Rendering (CSR) demonstration
 */
export const fetchProducts = async () => {
  const response = await fetch(`${API_BASE_URL}/products`);
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  return response.json();
};

/**
 * Fetch a single product by ID
 * Used for Server-Side Rendering (SSR) pattern demonstration
 */
export const fetchProductById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }
  return response.json();
};

/**
 * Fetch products by category
 * Used for Static Site Generation (SSG) pattern demonstration
 */
export const fetchProductsByCategory = async (category) => {
  const response = await fetch(`${API_BASE_URL}/products/category/${category}`);
  if (!response.ok) {
    throw new Error('Failed to fetch products by category');
  }
  return response.json();
};

/**
 * Fetch all available categories
 * Used to generate static paths for categories
 */
export const fetchCategories = async () => {
  const response = await fetch(`${API_BASE_URL}/products/categories`);
  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }
  return response.json();
};
