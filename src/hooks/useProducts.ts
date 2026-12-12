import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/mockApi';
import type { Product } from '../data/products';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetchProducts()
      .then((data) => {
        if (!isMounted) return;
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        if (!isMounted) return;
        setError('Failed to load products.');
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return { products, loading, error };
}