import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';
import { useCart } from '../contexts/CartContext';

export default function Cart() {
  const { products, increaseQuantity, decreaseQuantity, removeProduct, subtotal, shipping, discount, total } = useCart();
  return <main className="flex-grow px-4 py-10 sm:px-6 lg:py-14"><div className="mx-auto max-w-6xl">
    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">HYDRA STORE</p>
    <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Shopping Cart</h1>
    <p className="mt-2 text-gray-500 dark:text-gray-400">Review your items before checkout. <Link className="font-medium text-blue-700 dark:text-blue-400 hover:underline" to="/warranty">Warranty information</Link></p>
    {products.length === 0 ? <section className="mt-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-10 text-center"><h2 className="text-xl font-semibold">Your cart is empty</h2><p className="mt-2 text-gray-500 dark:text-gray-400">You haven’t added any products to your cart yet.</p><Link to="/products" className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white">Browse products</Link></section> : <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
      <section className="space-y-4" aria-label="Cart products"><h2 className="font-semibold">Your products ({products.length})</h2>{products.map((item) => <CartItem key={item.product.id} item={item} onIncrease={increaseQuantity} onDecrease={decreaseQuantity} onRemove={removeProduct} />)}</section>
      <aside className="h-fit rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6"><h2 className="text-lg font-semibold">Order summary</h2><div className="mt-5 space-y-3 text-sm"><div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>${subtotal.toFixed(2)}</span></div><div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>${shipping.toFixed(2)}</span></div><div className="flex justify-between"><span className="text-gray-500">Discount</span><span className="text-emerald-700 dark:text-emerald-400">−${discount.toFixed(2)}</span></div></div><div className="my-5 border-t border-gray-200 dark:border-gray-800" /><div className="flex justify-between text-lg font-bold"><span>Total</span><span>${total.toFixed(2)}</span></div><Link to="/checkout" className="mt-6 block w-full rounded-xl bg-blue-600 px-4 py-3 text-center font-semibold text-white transition hover:bg-blue-700">Proceed to checkout</Link><p className="mt-3 text-center text-xs text-gray-500">Demo storefront</p></aside>
    </div>}
  </div></main>;
}
