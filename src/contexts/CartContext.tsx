import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Product } from '../data/products';

export interface CartProduct {
  product: Product;
  quantity: number;
}

interface CartContextValue {
  products: CartProduct[];
  addProductToCart: (product: Product) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  removeProduct: (id: string) => void;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function readCart(): CartProduct[] {
  try {
    const saved = localStorage.getItem('hydra_cart');
    if (!saved) return [];
    const parsed: unknown = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is CartProduct =>
      typeof item?.product?.id === 'string' && typeof item.product.name === 'string' &&
      typeof item.product.price === 'number' && Number.isInteger(item.quantity) && item.quantity > 0
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<CartProduct[]>(readCart);

  useEffect(() => {
    localStorage.setItem('hydra_cart', JSON.stringify(products));
  }, [products]);

  const addProductToCart = useCallback((product: Product) => setProducts((current) => {
    const existing = current.find((item) => item.product.id === product.id);
    return existing
      ? current.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...current, { product, quantity: 1 }];
  }), []);
  const increaseQuantity = useCallback((id: string) => setProducts((current) => current.map((item) => item.product.id === id ? { ...item, quantity: item.quantity + 1 } : item)), []);
  const decreaseQuantity = useCallback((id: string) => setProducts((current) => current.map((item) => item.product.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item)), []);
  const removeProduct = useCallback((id: string) => setProducts((current) => current.filter((item) => item.product.id !== id)), []);

  const subtotal = products.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = products.length ? 10 : 0;
  const discount = Math.min(15, subtotal);
  const total = Math.max(0, subtotal + shipping - discount);
  const value = useMemo(() => ({ products, addProductToCart, increaseQuantity, decreaseQuantity, removeProduct, subtotal, shipping, discount, total }), [products, addProductToCart, increaseQuantity, decreaseQuantity, removeProduct, subtotal, shipping, discount, total]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart must be used within CartProvider.');
  return value;
}
