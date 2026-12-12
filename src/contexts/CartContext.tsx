import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CartProduct, StoreProduct } from "../types/cart";
import { getCartProducts, storeProducts } from "../services/mockApi";
import { addProduct, calculateCart, changeQuantity, removeProduct } from "../services/cartUtils";
import { CartContext } from "./cartContextValue";

export function CartProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<CartProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getCartProducts()
      .then((initialItems) => {
        if (active) setProducts((current) => current.length ? current : initialItems);
      })
      .catch(() => {
        if (active) setError("We couldn’t load your cart. Please refresh and try again.");
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const addProductToCart = useCallback((product: StoreProduct) => {
    setProducts((current) => addProduct(current, product));
  }, []);

  const addCatalogProductToCart = useCallback((productId: number) => {
    const product = storeProducts.find((item) => item.id === productId);
    if (product) addProductToCart(product);
  }, [addProductToCart]);

  const increaseQuantity = useCallback((id: number) => {
    setProducts((current) => changeQuantity(current, id, 1));
  }, []);
  const decreaseQuantity = useCallback((id: number) => {
    setProducts((current) => changeQuantity(current, id, -1));
  }, []);
  const removeCartProduct = useCallback((id: number) => {
    setProducts((current) => removeProduct(current, id));
  }, []);

  const summary = useMemo(() => calculateCart(products), [products]);
  const value = useMemo(() => ({
    products,
    loading,
    error,
    addProductToCart,
    addCatalogProductToCart,
    increaseQuantity,
    decreaseQuantity,
    removeProduct: removeCartProduct,
    ...summary,
  }), [products, loading, error, addProductToCart, addCatalogProductToCart, increaseQuantity, decreaseQuantity, removeCartProduct, summary]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
