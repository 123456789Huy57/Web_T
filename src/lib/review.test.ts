import { describe, expect, it } from 'vitest';
import { INITIAL_AUDIT_LOGS, INITIAL_COMPLAINTS, PRODUCTS } from '../data';
import type { ProductData } from '../types';
import { Action, applyAction, RecordState, withStatus } from './governance';
import { waitingClaims } from './lotRules';

const start: RecordState = { products: PRODUCTS, complaints: INITIAL_COMPLAINTS, logs: INITIAL_AUDIT_LOGS };
/** Đúng ca lỗi: tên tài liệu là biên bản nội bộ nhưng người bán chọn loại giấy nhà nước, và tự ghi là khớp mạnh. */
const lot: ProductData = {
  ...PRODUCTS[0], id: 'moi', name: 'Bưởi thử',
  claims: [{ ...PRODUCTS[0].claims[0], id: 'c-moi', claimEvidenceFit: 'Strong', evidence: { type: 'Government Certificate', assurance: 'Biên bản kiểm tra nội bộ', documentUrl: 'X', date: '2026-12-29' } }],
};
const published = applyAction(start, { type: 'publish-lot', product: lot, note: 'Đăng lô', actor: 'Green Farm' });
const review = (over: Partial<Extract<Action, { type: 'review-evidence' }>> = {}): Action =>
  ({ type: 'review-evidence', productId: 'moi', claimId: 'c-moi', fit: 'Strong', note: 'Đã xem bản gốc', actor: 'Quản trị', role: 'admin', ...over });
const level = (s: RecordState, id = 'moi') => withStatus(s).find((p) => p.id === id)!.evidenceLevel;

describe('bằng chứng nhà cung cấp nộp', () => {
  it('tính là tự khai tới khi quản trị đối chiếu, dù người bán chọn loại gì và ghi khớp ra sao', () => {
    expect(level(published)).toBe(4);
    expect(waitingClaims(published.products).map((w) => w.claim.id)).toEqual(['c-moi']);
  });

  it.each([['Strong', 1], ['Partial', 1], ['Not relevant', 4]] as const)('quản trị ghi %s thì cấp là %i', (fit, expected) => {
    const next = applyAction(published, review({ fit }));
    expect(level(next)).toBe(expected);
    expect(waitingClaims(next.products)).toEqual([]);
    expect(next.logs[0]).toMatchObject({ type: 'Evidence Reviewed', productId: 'moi', actor: 'Quản trị' });
    expect(next.logs[0].description).toContain('Đã xem bản gốc');
  });

  it('nhà cung cấp không tự đối chiếu được, và phải có lý do', () => {
    expect(applyAction(published, review({ role: 'supplier' }))).toBe(published);
    expect(applyAction(published, review({ note: ' ' }))).toBe(published);
  });

  it('không đối chiếu lại tuyên bố đã có kết quả hoặc không tồn tại', () => {
    const done = applyAction(published, review());
    expect(applyAction(done, review({ fit: 'Not relevant' }))).toBe(done);
    expect(applyAction(published, review({ claimId: 'khong-co' }))).toBe(published);
  });

  it('11 sản phẩm mẫu giữ nguyên cấp', () => {
    expect(withStatus(start).map((p) => p.evidenceLevel)).toEqual([3, 2, 3, 4, 1, 4, 2, 1, 4, 2, 1]);
  });
});
