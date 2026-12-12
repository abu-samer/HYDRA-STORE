import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { submitDemoOrder } from "../services/checkoutApi";
import type { CardDemoFields, CheckoutErrors, DemoOrder, PaymentMethod } from "../types/checkout";
import useCart from "../hooks/useCart";

const fieldClass =
  "mt-2 w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/40";
const initialOrder: DemoOrder = { fullName: "", phone: "", city: "", address: "", zip: "", paymentMethod: "card" };
const initialCard: CardDemoFields = { cardName: "", cardNumber: "", expiry: "", cvv: "" };

export default function Checkout() {
  const cart = useCart();
  const [order, setOrder] = useState<DemoOrder>(initialOrder);
  const [card, setCard] = useState<CardDemoFields>(initialCard);
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function validate(): CheckoutErrors {
    const next: CheckoutErrors = {};
    if (order.fullName.trim().length < 2) next.fullName = "Enter your full name.";
    if (!/^\+?[\d\s()-]{7,20}$/.test(order.phone.trim())) next.phone = "Enter a valid phone number.";
    if (!order.city) next.city = "Select your city.";
    if (order.address.trim().length < 5) next.address = "Enter a complete delivery address.";
    if (order.zip.trim() && !/^[\w\s-]{3,12}$/.test(order.zip.trim())) next.zip = "Enter a valid postal code or leave this field empty.";
    if (order.paymentMethod === "card") {
      if (card.cardName.trim().length < 2) next.cardName = "Enter the demo cardholder name.";
      if (!/^0{4}[ -]?0{4}[ -]?0{4}[ -]?0{4}$/.test(card.cardNumber.trim())) next.cardNumber = "Use the demo number 0000 0000 0000 0000.";
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry.trim())) next.expiry = "Use a valid MM/YY date, such as 12/30.";
      if (!/^000$/.test(card.cvv.trim())) next.cvv = "Use the demo security code 000.";
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess(null);
    setSubmitError(null);
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setLoading(true);
    try {
      const result = await submitDemoOrder(order);
      cart.clearCart();
      setSuccess(`Demo order ${result.orderId} confirmed. No payment was processed.`);
    } catch {
      setSubmitError("We couldn’t submit the demo order. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function updateOrder<K extends keyof DemoOrder>(key: K, value: DemoOrder[K]) {
    setOrder((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }
  function updateCard<K extends keyof CardDemoFields>(key: K, value: CardDemoFields[K]) {
    setCard((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }
  const errorFor = (key: keyof CheckoutErrors) =>
    errors[key] && (
      <p id={`${key}-error`} role="alert" className="mt-1 text-sm text-red-600 dark:text-red-400">
        {errors[key]}
      </p>
    );

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 px-4 py-10 text-gray-800 dark:text-gray-100 sm:px-6 transition-colors">
      <div className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400">
          HYDRA STORE
        </p>
        <h1 className="mb-2 mt-4 text-3xl font-bold text-gray-900 dark:text-white">Checkout</h1>
        <p className="mb-8 text-gray-500 dark:text-gray-400">
          Complete your order by providing your delivery and payment information.
        </p>
        <p className="mb-5 text-sm">
          <Link to="/cart" className="font-medium text-blue-700 dark:text-blue-400 hover:underline">
            ← Back to shopping cart
          </Link>
          <span className="px-2 text-gray-300 dark:text-gray-600">·</span>
          <Link to="/warranty" className="font-medium text-blue-700 dark:text-blue-400 hover:underline">
            Warranty information
          </Link>
        </p>

        <section
          aria-label="Cart order summary"
          className="mb-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm"
        >
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Your Order</h2>
          {cart.loading ? (
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">Loading cart…</p>
          ) : cart.products.length === 0 ? (
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              Your cart is empty.{" "}
              <Link to="/cart" className="font-medium text-blue-700 dark:text-blue-400 hover:underline">
                Return to cart
              </Link>
            </p>
          ) : (
            <>
              <ul className="mt-3 divide-y divide-gray-100 dark:divide-gray-800">
                {cart.products.map((product) => (
                  <li key={product.id} className="flex justify-between gap-4 py-2 text-sm">
                    <span>
                      {product.name}{" "}
                      <span className="text-gray-500 dark:text-gray-400">× {product.quantity}</span>
                    </span>
                    <span>${(product.price * product.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-3 space-y-2 border-t border-gray-200 dark:border-gray-800 pt-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-500 dark:text-gray-400">Subtotal</dt>
                  <dd>${cart.subtotal.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500 dark:text-gray-400">Shipping</dt>
                  <dd>${cart.shipping.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500 dark:text-gray-400">Discount</dt>
                  <dd className="text-emerald-700 dark:text-emerald-400">−${cart.discount.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between border-t border-gray-100 dark:border-gray-800 pt-2 font-semibold text-gray-900 dark:text-white">
                  <dt>Total</dt>
                  <dd>${cart.total.toFixed(2)}</dd>
                </div>
              </dl>
            </>
          )}
        </section>

        <form onSubmit={handleSubmit} noValidate>
          <section className="mb-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
            <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              Delivery Information
            </h2>
            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
              Please enter your recipient details.
            </p>
            <div className="space-y-4">
              <label className="block text-sm font-medium">
                Full Name
                <input
                  className={fieldClass}
                  value={order.fullName}
                  onChange={(e) => updateOrder("fullName", e.target.value)}
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? "fullName-error" : undefined}
                  placeholder="Enter your full name"
                  autoComplete="name"
                />
                {errorFor("fullName")}
              </label>
              <label className="block text-sm font-medium">
                Phone Number
                <input
                  className={fieldClass}
                  type="tel"
                  value={order.phone}
                  onChange={(e) => updateOrder("phone", e.target.value)}
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  placeholder="Enter your phone number"
                  autoComplete="tel"
                />
                {errorFor("phone")}
              </label>
              <label className="block text-sm font-medium">
                City
                <select
                  className={fieldClass}
                  value={order.city}
                  onChange={(e) => updateOrder("city", e.target.value)}
                  aria-invalid={!!errors.city}
                >
                  <option value="">Select your city</option>
                  <option>Nablus</option>
                  <option>Ramallah</option>
                  <option>Jerusalem</option>
                  <option>Hebron</option>
                </select>
                {errorFor("city")}
              </label>
              <label className="block text-sm font-medium">
                Delivery Address
                <textarea
                  className={`${fieldClass} resize-none`}
                  rows={3}
                  value={order.address}
                  onChange={(e) => updateOrder("address", e.target.value)}
                  aria-invalid={!!errors.address}
                  placeholder="Enter your full delivery address"
                  autoComplete="street-address"
                />
                {errorFor("address")}
              </label>
              <label className="block text-sm font-medium">
                ZIP / Postal Code
                <input
                  className={fieldClass}
                  value={order.zip}
                  onChange={(e) => updateOrder("zip", e.target.value)}
                  aria-invalid={!!errors.zip}
                  placeholder="Enter postal code (optional)"
                  autoComplete="postal-code"
                />
                {errorFor("zip")}
              </label>
            </div>
          </section>

          <section className="mb-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
            <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              Payment Method
            </h2>
            <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
              Choose your preferred payment method.
            </p>
            <div className="space-y-3">
              {(
                [
                  ["card", "Credit / Debit Card", "Visa, Mastercard", "VISA"],
                  ["wallet", "Digital Wallet", "Pay using a digital wallet.", "👛"],
                  ["bank", "Bank Transfer", "Transfer payment through your bank.", "🏦"],
                  ["cash", "Cash on Delivery", "Pay when your order arrives.", "💵"],
                ] as const
              ).map(([value, title, description, icon]) => (
                <label
                  key={value}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${
                    order.paymentMethod === value
                      ? "border-blue-500 bg-blue-50/40 dark:bg-blue-950/30"
                      : "border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={value}
                    checked={order.paymentMethod === value}
                    onChange={() => updateOrder("paymentMethod", value as PaymentMethod)}
                    className="h-4 w-4 accent-blue-600"
                  />
                  <span className="flex-1">
                    <span className="block font-medium text-gray-900 dark:text-gray-100">
                      {title}
                    </span>
                    <span className="mt-1 block text-xs text-gray-500 dark:text-gray-400">
                      {description}
                    </span>
                  </span>
                  <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{icon}</span>
                </label>
              ))}
            </div>

            {order.paymentMethod === "card" && (
              <div className="mt-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 p-4">
                <h3 className="mb-2 font-semibold text-gray-900 dark:text-white">
                  Card Information (Demo)
                </h3>
                <p className="mb-4 text-xs text-gray-600 dark:text-gray-400">
                  Demo fields only. Do not enter real payment information. Use the sample values shown in each field.
                </p>
                <div className="space-y-4">
                  <label className="block text-sm font-medium">
                    Cardholder Name
                    <input
                      className={fieldClass}
                      value={card.cardName}
                      onChange={(e) => updateCard("cardName", e.target.value)}
                      placeholder="Demo User"
                      aria-invalid={!!errors.cardName}
                    />
                    {errorFor("cardName")}
                  </label>
                  <label className="block text-sm font-medium">
                    Demo Card Number
                    <input
                      className={fieldClass}
                      inputMode="numeric"
                      autoComplete="off"
                      value={card.cardNumber}
                      onChange={(e) => updateCard("cardNumber", e.target.value)}
                      placeholder="0000 0000 0000 0000"
                      aria-invalid={!!errors.cardNumber}
                    />
                    {errorFor("cardNumber")}
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="block text-sm font-medium">
                      Expiry Date
                      <input
                        className={fieldClass}
                        autoComplete="off"
                        value={card.expiry}
                        onChange={(e) => updateCard("expiry", e.target.value)}
                        placeholder="12/30"
                        aria-invalid={!!errors.expiry}
                      />
                      {errorFor("expiry")}
                    </label>
                    <label className="block text-sm font-medium">
                      Demo Security Code
                      <input
                        className={fieldClass}
                        inputMode="numeric"
                        autoComplete="off"
                        value={card.cvv}
                        onChange={(e) => updateCard("cvv", e.target.value)}
                        placeholder="000"
                        aria-invalid={!!errors.cvv}
                      />
                      {errorFor("cvv")}
                    </label>
                  </div>
                </div>
              </div>
            )}
          </section>

          <section className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
              Please review your information before confirming your order.
            </p>
            {success && (
              <p
                role="status"
                className="mb-4 rounded-lg bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-800/60 p-3 text-sm text-green-800 dark:text-green-300"
              >
                {success}
              </p>
            )}
            {submitError && (
              <p
                role="alert"
                className="mb-4 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800/60 p-3 text-sm text-red-700 dark:text-red-300"
              >
                {submitError}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60"
            >
              {loading ? "Confirming…" : "Confirm Order"}
            </button>
            <p className="mt-4 text-center text-xs text-gray-400 dark:text-gray-500">
              This is a demonstration checkout page. No real payment will be processed.
            </p>
          </section>
        </form>
      </div>
    </main>
  );
}