import { describe, expect, it } from 'vitest';
import { INITIAL_AUDIT_LOGS, INITIAL_COMPLAINTS, PRODUCTS } from '../data';
import { applyAction, type RecordState } from './governance';
import { addToCart, placeOrder, validPhone } from './orders';

const start: RecordState = { products: PRODUCTS, complaints: INITIAL_COMPLAINTS, logs: INITIAL_AUDIT_LOGS };
const stock = (s: RecordState, id = 'p1') => s.products.find((p) => p.id === id)!.stock;
const buy = (s: RecordState, quantity: number, id = 'p1') => placeOrder(s, [{ product: { id }, quantity }]);

describe('đặt hàng', () => {
  it('mua hết 96 kg xoài thì kho còn 0, mua thêm thì bị từ chối', () => {
    const first = buy(start, 96);
    expect(first.short).toEqual([]);
    expect(stock(first.state)).toBe(0);
    const second = buy(first.state, 1);
    expect(second.short).toEqual([{ productId: 'p1', left: 0 }]);
    expect(second.state).toBe(first.state);
  });

  it('một món thiếu hàng thì cả đơn không ghi, món còn lại không bị trừ kho', () => {
    const { state, short } = placeOrder(start, [{ product: { id: 'p1' }, quantity: 97 }, { product: { id: 'p3' }, quantity: 1 }]);
    expect(short).toEqual([{ productId: 'p1', left: 96 }]);
    expect(state).toBe(start);
  });

  it('số lượng không hợp lệ hoặc đơn trống thì không ghi gì', () => {
    for (const q of [0, -5, 1.5, Number.NaN]) expect(buy(start, q).state).toBe(start);
    expect(placeOrder(start, []).state).toBe(start);
  });

  it('bán xong rồi thì nhà cung cấp không nhập lại được số đã bán', () => {
    const { state } = buy(start, 96);
    const set = (n: number) => applyAction(state, { type: 'update-commercial', productId: 'p1', supplierId: 's1', price: 69000, stock: n, note: 'Kiểm kho', actor: 'Green Farm' });
    expect(set(100)).toBe(state);
    expect(set(5)).toBe(state);
    expect(stock(set(4))).toBe(4);
  });

  it('đặt hàng không đổi trạng thái hồ sơ và không thêm nhật ký', () => {
    const { state } = buy(start, 10);
    expect(state.logs).toBe(start.logs);
    expect(state.complaints).toBe(start.complaints);
  });
});

it('giỏ không nhận quá số còn trong kho', () => {
  const product = { ...PRODUCTS[0], stock: 3 } as never;
  expect(addToCart([], product, 5)).toMatchObject([{ quantity: 3 }]);
  expect(addToCart([{ product, quantity: 3 }], product, 1)).toMatchObject([{ quantity: 3 }]);
  expect(addToCart([], { ...PRODUCTS[0], stock: 0 } as never, 1)).toEqual([]);
});

it.each([
  ['+84 901 234 567', true], ['0901234567', true], ['090.123.4567', true], ['(028) 3823 4567', true],
  ['abc', false], ['0901', false], ['1901234567', false], ['09012345678', false], ['+84 0901234567', false], ['', false],
])('số điện thoại %s: %s', (phone, ok) => {
  expect(validPhone(phone)).toBe(ok);
});
