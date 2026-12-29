import type { CartItem, Product } from '../types';
import type { RecordState } from './governance';

export interface Shortage { productId: string; left: number }

/** Thêm vào giỏ, nhiều nhất bằng số còn trong kho. */
export function addToCart(cart: CartItem[], product: Product, quantity: number): CartItem[] {
  const inCart = cart.find((item) => item.product.id === product.id)?.quantity ?? 0;
  const next = Math.min(product.stock, inCart + quantity);
  if (next <= 0) return cart.filter((item) => item.product.id !== product.id);
  return inCart
    ? cart.map((item) => (item.product.id === product.id ? { product, quantity: next } : item))
    : [...cart, { product, quantity: next }];
}

/** Trừ kho cho cả đơn. Có món thiếu hàng thì không trừ món nào và trả lại đúng state cũ. */
export function placeOrder(state: RecordState, items: Array<{ product: Pick<Product, 'id'>; quantity: number }>): { state: RecordState; short: Shortage[] } {
  if (!items.length || items.some(({ quantity }) => !Number.isInteger(quantity) || quantity < 1)) return { state, short: [] };
  const left = (id: string) => state.products.find((p) => p.id === id)?.stock ?? 0;
  const short = items.filter(({ product, quantity }) => quantity > left(product.id)).map(({ product }) => ({ productId: product.id, left: left(product.id) }));
  if (short.length) return { state, short };
  const bought = new Map(items.map(({ product, quantity }) => [product.id, quantity]));
  const sold = { ...state.sold };
  for (const [id, quantity] of bought) sold[id] = (sold[id] ?? 0) + quantity;
  return { state: { ...state, sold, products: state.products.map((p) => (bought.has(p.id) ? { ...p, stock: p.stock - bought.get(p.id)! } : p)) }, short };
}

/** Số Việt Nam: di động 10 số, máy bàn 02 và 11 số. Nhận 0 hoặc +84 ở đầu. */
export const validPhone = (value: string) => /^(?:0|\+84)(?:[35789]\d{8}|2\d{9})$/.test(value.replace(/[\s.()-]/g, ''));
