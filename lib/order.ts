import { products } from './products';

export interface CartLine {
  id: string;
  quantity: number;
}

export interface OrderLineItem {
  name: string;
  price: number;
  quantity: number;
}

export interface ComputedOrder {
  lineItems: OrderLineItem[];
  subtotal: number;
  shipping: number;
  total: number;
}

// Free shipping threshold — MUST match the checkout UI (CheckoutForm.tsx).
const FREE_SHIPPING_THRESHOLD = 999;
const SHIPPING_FEE = 99;

/**
 * Recompute an order's line items and total from the server-side product
 * catalogue. The client only supplies product ids + quantities; prices and
 * names are taken from lib/products.ts so a tampered client cannot change what
 * is charged. Throws if any id is unknown.
 */
export function computeOrder(cart: CartLine[]): ComputedOrder {
  const lineItems: OrderLineItem[] = cart.map((line) => {
    const product = products.find((p) => p.id === line.id);
    if (!product) {
      throw new Error(`Unknown product id: ${line.id}`);
    }
    return {
      name: product.name,
      price: product.price,
      quantity: line.quantity,
    };
  });

  const subtotal = lineItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return { lineItems, subtotal, shipping, total };
}
