import type { CartProduct, StoreProduct } from "../types/cart";

// Product catalog data is available to the future store page; it is not cart content.
export const storeProducts: StoreProduct[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "Comfortable wireless headphones with clear sound and noise cancellation.",
    price: 149,
    image: "/images/1727175019_1851608.jpg",
  },
  {
    id: 2,
    name: "Mechanical Keyboard",
    description: "Solid aluminum keyboard with smooth switches and soft backlight.",
    price: 219,
    image: "/images/hyperx_alloy_origins_60_us_1_top_down_renamed_6_4ad0353b-41b4-45c9-8ef5-8ee2889bb384.webp",
  },
  {
    id: 3,
    name: "Gaming Microphone",
    description: "High-quality microphone for clear audio capture during gaming sessions.",
    price: 59,
    image: "/images/microphone.jpg",
  },
  {
    id: 4,
    name: "Wool & Felt Desk Mat",
    description: "Soft desk mat with non-slip base to keep your workspace clean and comfortable.",
    price: 42,
    image: "/images/product4.jpg",
  },
  {
    id: 5,
    name: "Titanium Smartwatch",
    description: "Clear OLED display with daily fitness tracking and long battery life.",
    price: 289,
    image: "/images/product5.jpg",
  },
  {
    id: 6,
    name: "Smart Speaker",
    description: "Compact 360-degree room speaker with rich sound and simple controls.",
    price: 189,
    image: "/images/product6.jpg",
  },
  {
    id: 7,
    name: "Ergonomic Precision Mouse",
    description: "Smooth scroll wheel and silent clicks built for long study and work sessions.",
    price: 89,
    image: "/images/product7.jpg",
  },
  {
    id: 8,
    name: "Desk Balance Lamp",
    description: "Minimalist warm LED lamp with adjustable brightness for eye comfort.",
    price: 129,
    image: "/images/product8.jpg",
  },
];

// Local catalog mock; replace this adapter with the real product API during integration.
export async function getStoreProducts(): Promise<StoreProduct[]> {
  await new Promise((resolve) => window.setTimeout(resolve, 350));
  return storeProducts.map((product) => ({ ...product }));
}

// A new visitor has no cart items. Store products are never implicitly added.
export async function getCartProducts(): Promise<CartProduct[]> {
  await new Promise((resolve) => window.setTimeout(resolve, 150));
  return [];
}
