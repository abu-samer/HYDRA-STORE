export type StoreProduct = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
};

export type CartProduct = StoreProduct & {
  quantity: number;
};

export type CartSummary = {
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
};
