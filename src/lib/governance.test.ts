import { describe, expect, it } from 'vitest';
import { INITIAL_AUDIT_LOGS, INITIAL_COMPLAINTS, PRODUCTS } from '../data';
import { MANGO_LOT } from '../lots';
import { Action, applyAction, recordStatus, RecordState, withStatus } from './governance';

// Lô xoài p1 có sẵn một sự kiện bị thay, nên các ca cần hồ sơ chưa từng sửa dùng p2.
const start: RecordState = { products: PRODUCTS, complaints: INITIAL_COMPLAINTS, logs: INITIAL_AUDIT_LOGS };
const run = (state: RecordState, ...actions: Action[]) => actions.reduce((s, a) => applyAction(s, a, new Date(2026, 11, 25, 1)), state);
const file = (text = 'thiếu số đo nhiệt độ', productId = 'p1'): Action => ({ type: 'file-complaint', productId, stage: 'Vận chuyển', text, actor: 'Người mua' });
const resolve = (complaintId: string, outcome: 'corrected' | 'evidence_added' | 'not_upheld' = 'corrected'): Action =>
  ({ type: 'resolve-complaint', complaintId, outcome, note: 'Đã đối chiếu', actor: 'Quản trị' });
const price = (over: Partial<Extract<Action, { type: 'update-commercial' }>> = {}): Action =>
  ({ type: 'update-commercial', productId: 'p1', supplierId: 's1', price: 72000, stock: PRODUCTS.find((p) => p.id === 'p1')!.stock, note: 'Theo giá thị trường', actor: 'Green Farm', ...over });
const status = (s: RecordState, id = 'p1') => recordStatus(id, s);

describe('trạng thái hồ sơ', () => {
  it('trạng thái ban đầu của cả 11 sản phẩm', () => {
    expect(Object.fromEntries(withStatus(start).map((p) => [p.id, p.integrityStatus]))).toEqual({
      p1: 'Corrected', p2: 'No changes', p3: 'Corrected', p4: 'Under Review', p5: 'No changes', p6: 'No changes',
      p7: 'No changes', p8: 'No changes', p9: 'No changes', p10: 'Under Review', p11: 'No changes',
    });
  });

  it('khiếu nại đưa sản phẩm sang "Đang rà soát" và giữ nguyên lời người gửi', () => {
    const next = run(start, file());
    expect(status(next)).toBe('Under Review');
    expect(next.complaints[0]).toMatchObject({ state: 'open', text: 'thiếu số đo nhiệt độ', filedAt: '2026-12-25' });
    expect(next.logs[0]).toMatchObject({ description: 'Vận chuyển: thiếu số đo nhiệt độ', change: { from: 'Corrected', to: 'Under Review' } });
  });

  it.each([
    ['corrected', 'Corrected', 'Correction Logged'],
    ['evidence_added', 'No changes', 'Evidence Updated'],
    ['not_upheld', 'No changes', 'Complaint Dismissed'],
  ] as const)('đóng khiếu nại với kết quả %s thì trạng thái là %s', (outcome, expected, type) => {
    const filed = run(start, file(undefined, 'p2'));
    const next = run(filed, resolve(filed.complaints[0].id, outcome));
    expect(status(next, 'p2')).toBe(expected);
    expect(next.complaints[0]).toMatchObject({ state: 'resolved', outcome, resolvedBy: 'Quản trị', note: 'Đã đối chiếu' });
    expect(next.logs[0]).toMatchObject({ type, complaintId: next.complaints[0].id, change: { from: 'Under Review', to: expected } });
  });

  it('lô có sự kiện đã khai báo lỗi thì là "Có hiệu chỉnh", kể cả khi nhật ký không có dòng nào', () => {
    expect(MANGO_LOT.errors).not.toHaveLength(0);
    expect(recordStatus('p1', { complaints: [], logs: [] })).toBe('Corrected');
    expect(recordStatus('p2', { complaints: [], logs: [] })).toBe('No changes');
  });

  it('bổ sung bằng chứng không che lần hiệu chỉnh trước', () => {
    const filed = run(start, file('ảnh không mở được', 'p3'));
    expect(status(run(filed, resolve(filed.complaints[0].id, 'evidence_added')), 'p3')).toBe('Corrected');
  });

  it('hai khiếu nại cùng mở thì phải đóng từng cái', () => {
    const two = run(start, file('điểm thứ nhất', 'p2'), file('điểm thứ hai', 'p2'));
    const [second, first] = two.complaints;
    const one = run(two, resolve(first.id, 'not_upheld'));
    expect(status(one, 'p2')).toBe('Under Review');
    expect(one.logs[0].change).toBeUndefined();
    expect(status(run(one, resolve(second.id, 'not_upheld')), 'p2')).toBe('No changes');
  });

  it('ghi nhận chỉnh sửa riêng không đóng khiếu nại đang mở', () => {
    const next = run(start, file(), { type: 'log-record', productId: 'p1', kind: 'Correction Logged', note: 'Sửa mô tả', actor: 'Quản trị' });
    expect(status(next)).toBe('Under Review');
  });

  it('không đóng được khiếu nại đã đóng hoặc không có lý do', () => {
    const filed = run(start, file());
    const id = filed.complaints[0].id;
    const closed = run(filed, resolve(id));
    expect(run(closed, resolve(id, 'not_upheld'))).toBe(closed);
    expect(run(filed, { ...resolve(id), note: '  ' } as Action)).toBe(filed);
  });
});

describe('nhà cung cấp sửa giá và tồn kho', () => {
  it('không đóng khiếu nại, không đổi trạng thái, ghi đúng một dòng có giá trị cũ', () => {
    const filed = run(start, file());
    const next = run(filed, price());
    expect(status(next)).toBe('Under Review');
    expect(next.complaints).toEqual(filed.complaints);
    expect(next.logs).toHaveLength(filed.logs.length + 1);
    expect(next.logs[0]).toMatchObject({ type: 'Commercial Updated' });
    expect(next.logs[0].change).toBeUndefined();
    expect(next.logs[0].description).toMatch(/69\.000đ thành 72\.000đ\. Lý do: Theo giá thị trường/);
    expect(next.products.find((p) => p.id === 'p1')?.price).toBe(72000);
    expect(status(run(start, price()))).toBe(status(start));
  });

  it('lưu mà không sửa gì, hoặc không có lý do, thì không ghi nhật ký', () => {
    expect(run(start, price({ price: 69000 }))).toBe(start);
    expect(run(start, price({ note: '' }))).toBe(start);
    expect(run(start, price({ price: 0 }))).toBe(start);
    expect(run(start, price({ stock: -1 }))).toBe(start);
  });

  it('không sửa được lô của nhà cung cấp khác', () => {
    expect(run(start, price({ productId: 'p3' }))).toBe(start);
  });
});

it('nhật ký chỉ thêm, mã không trùng, dữ liệu gốc không đổi', () => {
  const before = JSON.stringify(start);
  const next = run(start, file(), price(), file('điểm khác', 'p3'), price({ price: 70000 }));
  expect(next.logs.slice(-start.logs.length)).toEqual(start.logs);
  expect(new Set(next.logs.map((l) => l.id)).size).toBe(next.logs.length);
  expect(new Set(next.complaints.map((c) => c.id)).size).toBe(next.complaints.length);
  expect(JSON.stringify(start)).toBe(before);
});
