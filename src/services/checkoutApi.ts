import type { DemoOrder } from '../types/checkout';

// Demo only: accepts no payment details and persists no order information.
export async function submitDemoOrder(order: DemoOrder): Promise<{ orderId: string }> {
  void order;
  await new Promise((resolve) => window.setTimeout(resolve, 500));
  return { orderId: `HYD-${Date.now().toString().slice(-6)}` };
}
