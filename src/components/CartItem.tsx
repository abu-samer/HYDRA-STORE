import { useState } from 'react';
import type { CartProduct } from '../contexts/CartContext';

type CartItemProps = {
  item: CartProduct;
  onIncrease: (id: string) => void;
  onDecrease: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function CartItem({ item, onIncrease, onDecrease, onRemove }: CartItemProps) {
  const [imageUnavailable, setImageUnavailable] = useState(false);
  const { product, quantity } = item;
  return <article className="flex flex-col gap-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 sm:flex-row sm:items-center">
    <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50 dark:bg-gray-800">
      {imageUnavailable ? <span className="px-2 text-center text-xs text-gray-400">Image unavailable</span> : <img src={product.image} alt={product.name} onError={() => setImageUnavailable(true)} className="h-full w-full object-contain" />}
    </div>
    <div className="min-w-0 flex-1"><h3 className="font-semibold text-gray-900 dark:text-white">{product.name}</h3><p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{product.description}</p><p className="mt-2 font-semibold text-blue-700 dark:text-blue-400">${product.price.toFixed(2)} each</p></div>
    <div className="flex items-center gap-3" aria-label={`Quantity for ${product.name}`}>
      <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => onDecrease(product.id)} className="h-9 w-9 rounded-lg border border-gray-200 dark:border-gray-700 text-lg disabled:cursor-not-allowed disabled:opacity-40">−</button>
      <span className="min-w-6 text-center font-medium">{quantity}</span>
      <button type="button" aria-label="Increase quantity" onClick={() => onIncrease(product.id)} className="h-9 w-9 rounded-lg border border-gray-200 dark:border-gray-700 text-lg">+</button>
    </div>
    <div className="flex items-center justify-between gap-4 sm:w-28 sm:flex-col sm:items-end"><strong>${(product.price * quantity).toFixed(2)}</strong><button type="button" onClick={() => onRemove(product.id)} className="text-sm text-rose-600 hover:text-rose-800">Remove</button></div>
  </article>;
}
