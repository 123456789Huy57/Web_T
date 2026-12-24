import { describe, expect, it } from 'vitest';
import { INITIAL_AUDIT_LOGS, PRODUCTS } from '../data';
import { applyAudit, AuditInput } from './governance';

const start = { products: PRODUCTS, logs: INITIAL_AUDIT_LOGS };
const input = (over: Partial<AuditInput> = {}): AuditInput => ({
  productId: 'p1', productName: 'Xoài', type: 'Dispute Filed', description: 'Vận chuyển: thiếu số đo nhiệt độ', actor: 'Người mua', ...over,
});
const status = (s: typeof start, id = 'p1') => s.products.find((p) => p.id === id)?.integrityStatus;

describe('applyAudit', () => {
  it('khiếu nại đưa sản phẩm sang "Đang rà soát" và giữ nguyên lời người gửi', () => {
    const next = applyAudit(start, input(), new Date(2026, 11, 25, 1));
    expect(status(next)).toBe('Under Review');
    expect(next.logs).toHaveLength(start.logs.length + 1);
    expect(next.logs[0]).toMatchObject({ description: 'Vận chuyển: thiếu số đo nhiệt độ', date: '2026-12-25', change: { from: 'No changes', to: 'Under Review' } });
  });

  it('ghi nhận chỉnh sửa đóng khiếu nại, nhật ký cũ vẫn còn', () => {
    const next = applyAudit(applyAudit(start, input()), input({ type: 'Correction Logged' }));
    expect(status(next)).toBe('Corrected');
    expect(next.logs.slice(0, 2).map((l) => l.type)).toEqual(['Correction Logged', 'Dispute Filed']);
    expect(next.logs[0].change).toEqual({ from: 'Under Review', to: 'Corrected' });
  });

  it('khiếu nại lần hai không ghi là đổi trạng thái', () => {
    const next = applyAudit(applyAudit(start, input()), input());
    expect(next.logs[0].change).toBeUndefined();
    expect(status(next)).toBe('Under Review');
  });

  it('không đụng tới sản phẩm khác và không sửa dữ liệu gốc', () => {
    const next = applyAudit(start, input());
    expect(next.products.filter((p) => p.id !== 'p1')).toEqual(PRODUCTS.filter((p) => p.id !== 'p1'));
    expect(status(start)).toBe('No changes');
  });
});
