import type { Product } from '../data/products';

const PRODUCTS_API_URL = 'https://6b197f65024dcaf4a4c25202.mockapi.io/products';

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(PRODUCTS_API_URL);
  if (!response.ok) {
    throw new Error('Failed to load products from MockAPI');
  }
  return response.json();
}