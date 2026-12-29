/// <reference types="node" />
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { INITIAL_AUDIT_LOGS, INITIAL_COMPLAINTS, PRODUCTS } from '../data';
import { type Lot, MANGO_LOT } from '../lots';
import type { EvidenceType } from '../types';
import { applyAction } from './governance';
import { activeEvents, batchLabel, checkLot, evidenceLevel, productLevel, provenStages, receivedQuantity, stockLimit } from './lotRules';

const mango = PRODUCTS.find((p) => p.id === 'p1')!;
const change = (edit: (lot: Lot) => void): Lot => { const lot = structuredClone(MANGO_LOT); edit(lot); return lot; };
const event = (lot: Lot, id: string) => lot.events.find((e) => e.id === id)!;

describe('lô xoài thí điểm', () => {
  it('nhất quán, kể cả với tồn kho đang bán', () => {
    expect(checkLot(MANGO_LOT, mango.stock)).toEqual([]);
    expect(receivedQuantity(MANGO_LOT)).toBe(100);
  });

  it('sự kiện ghi sai vẫn còn trong dữ liệu, chỉ không còn hiệu lực', () => {
    expect(event(MANGO_LOT, 'sk-2').quantity.value).toBe(120);
    expect(MANGO_LOT.errors[0]).toMatchObject({ eventId: 'sk-2', reason: 'incorrect_data', replacedBy: 'sk-6' });
    const active = activeEvents(MANGO_LOT).map((e) => e.id);
    expect(active).not.toContain('sk-2');
    expect(active).toEqual(['sk-1', 'sk-6', 'sk-3', 'sk-4', 'sk-5']);
  });

  it('tuyên bố của sản phẩm không dẫn kết quả phòng kiểm nghiệm, vì lô chỉ có kiểm tra nội bộ', () => {
    expect(mango.claims.map((c) => c.evidence.type)).not.toContain('Third-Party Lab Test');
  });

  it('có đủ tiếng Việt và tiếng Anh', () => {
    for (const s of MANGO_LOT.stages) for (const t of [s.name, s.claim, s.limitation, ...s.evidence]) {
      expect(t.vi && t.en).toBeTruthy();
      expect(t.en).not.toBe(t.vi);
    }
  });
});

describe('mỗi quy tắc bắt được một ca sai', () => {
  it.each<[string, Lot, number | undefined]>([
    ['số lượng lớn hơn', change((l) => { event(l, 'sk-5').quantity.value = 130; }), undefined],
    ['thiếu số lượng', change((l) => { event(l, 'sk-3').quantity.unit = ''; }), undefined],
    ['thiếu bên giao', change((l) => { event(l, 'sk-4').to = ''; }), undefined],
    ['ghi trước khi xảy ra', change((l) => { event(l, 'sk-4').recordedAt = '2026-06-15 14:00'; }), undefined],
    ['không theo thứ tự', change((l) => { event(l, 'sk-5').happenedAt = '2026-06-15 11:00'; }), undefined],
    ['không có sự kiện thay thế', change((l) => { l.errors[0].replacedBy = undefined; }), undefined],
    ['sự kiện không có', change((l) => { l.errors[0].eventId = 'sk-99'; }), undefined],
    ['mẫu của lô lấy trước ngày thu hoạch', change((l) => { l.stages[2].sample = { of: 'lot', takenOn: '2026-06-14' }; }), undefined],
    ['Tồn kho 180 lớn hơn', MANGO_LOT, 180],
  ])('%s', (message, lot, stock) => {
    expect(checkLot(lot, stock).join('; ')).toContain(message);
  });

  it('mẫu lấy ở vườn trước thu hoạch thì hợp lệ', () => {
    expect(checkLot(change((l) => { l.stages[2].sample = { of: 'orchard', takenOn: '2026-05-20' }; }))).toEqual([]);
  });
});

it('nhà cung cấp không đặt được tồn kho lớn hơn số kho đã nhận', () => {
  const start = { products: PRODUCTS, complaints: INITIAL_COMPLAINTS, logs: INITIAL_AUDIT_LOGS };
  const set = (stock: number) => applyAction(start, { type: 'update-commercial', productId: 'p1', supplierId: 's1', price: mango.price, stock, note: 'Kiểm kho', actor: 'Green Farm' });
  expect(set(101)).toBe(start);
  expect(set(100).products.find((p) => p.id === 'p1')?.stock).toBe(100);
  expect(stockLimit('p7')).toBeUndefined();
});

describe('cấp bằng chứng', () => {
  it('suy ra từ loại, theo đúng bảng trong README', () => {
    expect((['Government Certificate', 'Third-Party Lab Test', 'Soil/Water Sample', 'Geotagged Photo/Video', 'Supplier Self-Declaration'] as const).map(evidenceLevel)).toEqual([1, 1, 2, 3, 4]);
    const claims = (...types: EvidenceType[]) => types.map((type) => ({ ...mango.claims[0], evidence: { ...mango.claims[0].evidence, type } }));
    expect(productLevel({ id: 'moi', claims: [] })).toBe(4);
    expect(productLevel({ id: 'moi', claims: claims('Supplier Self-Declaration', 'Soil/Water Sample') })).toBe(2);
  });

  it('sản phẩm có hồ sơ lô thì lấy cấp của lô: giấy của vườn không nâng cấp cho lô xoài', () => {
    expect(mango.claims.map((c) => c.evidence.type)).toContain('Government Certificate');
    expect(productLevel(mango)).toBe(Math.min(...MANGO_LOT.stages.map((s) => evidenceLevel(s.evidenceType))));
    expect(productLevel(mango)).toBe(3);
    expect(provenStages('p1')).toEqual({ done: 2, total: 5 });
    expect(provenStages('p2')).toBeUndefined();
  });

  it('mã lô lấy từ hồ sơ, sản phẩm chưa có hồ sơ thì nói rõ', () => {
    expect(batchLabel('p1', 'vi')).toBe(MANGO_LOT.id);
    expect(batchLabel('p3', 'vi')).toBe('Chưa có hồ sơ lô');
    expect(batchLabel('p3', 'en')).toBe('No batch record yet');
  });

  it('kiểm tra chéo trong nhóm nông hộ không được tính là kiểm nghiệm độc lập', () => {
    expect(evidenceLevel(PRODUCTS.find((p) => p.id === 'p2')!.claims[0].evidence.type)).toBe(4);
  });
});

it('dữ liệu mẫu không dùng tên tổ chức có thật, và chỉ có một thang bằng chứng', () => {
  const root = join(import.meta.dirname, '..', '..');
  const files = [join(root, 'README.md'), ...readdirSync(join(root, 'src'), { recursive: true, encoding: 'utf-8' })
    .filter((f) => /\.tsx?$/.test(f) && !f.endsWith('.test.ts')).map((f) => join(root, 'src', f))];
  expect(files.length).toBeGreaterThan(20);
  const banned = /eurofins|quatest|control union|usda|\bsgs\b|dept of ag|sở nông nghiệp|\bpgs\b|pasteur institute|viện pasteur|level 0-5|\bA[0-5]( |-|–|—)|assurance A/i;
  for (const file of files) expect(readFileSync(file, 'utf-8').match(banned)?.[0], file).toBeUndefined();
});

describe('màn hình không tự ghép mã lô, tự chấm cấp hay viết tay tỷ lệ', () => {
  const root = join(import.meta.dirname, '..');
  const screens = [join(root, 'App.tsx'), ...readdirSync(join(root, 'components')).map((f) => join(root, 'components', f))];
  const code = (file: string) => readFileSync(file, 'utf-8');

  it.each(screens.map((f) => [f.split('/').at(-1)!, code(f)]))('%s', (name, text) => {
    expect(text).not.toMatch(/BATCH-\$|['"`>]\d\/5\b/);
    if (name !== 'EvidenceDetailModal.tsx') expect(text.replace(/evidenceLevel\(stage\./g, '')).not.toMatch(/evidenceLevel\(/);
  });
});
