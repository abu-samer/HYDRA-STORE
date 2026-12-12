import CartItem from "../components/CartItem";
import useCart from "../hooks/useCart";

export default function Cart() {
  const { products, loading, error, increaseQuantity, decreaseQuantity, removeProduct, subtotal, shipping, discount, total } = useCart();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">HYDRA STORE</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Shopping Cart</h1>
        <p className="mt-2 text-slate-500">Review your items before checkout. <a className="font-medium text-cyan-700 hover:underline" href="#warranty">Warranty information</a></p>
        {loading ? <p className="mt-8 rounded-2xl bg-white p-8 text-center">Loading your cart…</p> : error ? <p role="alert" className="mt-8 rounded-2xl bg-rose-50 p-6 text-rose-700">{error}</p> : products.length === 0 ? (
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <h2 className="text-xl font-semibold">Your cart is empty</h2>
            <p className="mt-2 text-slate-500">You haven’t added any products to your cart yet.</p>
          </section>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
            <section className="space-y-4" aria-label="Cart products">
              <h2 className="font-semibold">Your products ({products.length})</h2>
              {products.map((product) => <CartItem key={product.id} product={product} onIncrease={increaseQuantity} onDecrease={decreaseQuantity} onRemove={removeProduct} />)}
            </section>
            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold">Order summary</h2>
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-slate-500">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Shipping</span><span>${shipping.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Discount</span><span className="text-emerald-700">−${discount.toFixed(2)}</span></div>
              </div>
              <div className="my-5 border-t border-slate-200" />
              <div className="flex justify-between text-lg font-bold"><span>Total</span><span>${total.toFixed(2)}</span></div>
              <a href="#checkout" className="mt-6 block w-full rounded-xl bg-cyan-700 px-4 py-3 text-center font-semibold text-white transition hover:bg-cyan-800">Proceed to checkout</a>
              <p className="mt-3 text-center text-xs text-slate-500">Secure checkout · Demo storefront</p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
