import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import useCart from "../hooks/useCart";

export default function Cart() {
  const {
    products,
    loading,
    error,
    increaseQuantity,
    decreaseQuantity,
    removeProduct,
    subtotal,
    shipping,
    discount,
    total,
  } = useCart();

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-gray-950 px-4 py-10 text-slate-900 dark:text-gray-100 sm:px-6 lg:py-14 transition-colors">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-400">
          HYDRA STORE
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Shopping Cart
        </h1>
        <p className="mt-2 text-slate-500 dark:text-gray-400">
          Review your items before checkout.{" "}
          <Link
            className="font-medium text-cyan-700 dark:text-cyan-400 hover:underline"
            to="/warranty"
          >
            Warranty information
          </Link>
        </p>

        {loading ? (
          <p className="mt-8 rounded-2xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-8 text-center text-slate-700 dark:text-gray-300">
            Loading your cart…
          </p>
        ) : error ? (
          <p
            role="alert"
            className="mt-8 rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/50 p-6 text-rose-700 dark:text-rose-300"
          >
            {error}
          </p>
        ) : products.length === 0 ? (
          <section className="mt-8 rounded-2xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-10 text-center">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Your cart is empty
            </h2>
            <p className="mt-2 text-slate-500 dark:text-gray-400">
              You haven’t added any products to your cart yet.
            </p>
          </section>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
            <section className="space-y-4" aria-label="Cart products">
              <h2 className="font-semibold text-slate-900 dark:text-gray-100">
                Your products ({products.length})
              </h2>
              {products.map((product) => (
                <CartItem
                  key={product.id}
                  product={product}
                  onIncrease={increaseQuantity}
                  onDecrease={decreaseQuantity}
                  onRemove={removeProduct}
                />
              ))}
            </section>

            <aside className="h-fit rounded-2xl border border-slate-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Order summary
              </h2>
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-gray-400">Subtotal</span>
                  <span className="text-slate-900 dark:text-gray-100">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-gray-400">Shipping</span>
                  <span className="text-slate-900 dark:text-gray-100">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 dark:text-gray-400">Discount</span>
                  <span className="text-emerald-700 dark:text-emerald-400">
                    −${discount.toFixed(2)}
                  </span>
                </div>
              </div>
              <div className="my-5 border-t border-slate-200 dark:border-gray-800" />
              <div className="flex justify-between text-lg font-bold text-slate-900 dark:text-white">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Link
                to="/checkout"
                className="mt-6 block w-full rounded-xl bg-cyan-700 px-4 py-3 text-center font-semibold text-white transition hover:bg-cyan-800"
              >
                Proceed to checkout
              </Link>
              <p className="mt-3 text-center text-xs text-slate-500 dark:text-gray-400">
                Secure checkout · Demo storefront
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}