import type { Evidence, EvidenceCoverage, EvidenceType } from '../types';
import { LOTS, type Lot, type LotEvent } from '../lots';

/** Cấp bằng chứng chỉ phụ thuộc loại bằng chứng. 1 là cao nhất. Người đăng không tự chấm được. */
const LEVEL: Record<EvidenceType, 1 | 2 | 3 | 4> = {
  'Government Certificate': 1,
  'Third-Party Lab Test': 1,
  'Soil/Water Sample': 2,
  'Geotagged Photo/Video': 3,
  'Supplier Self-Declaration': 4,
};
export const evidenceLevel = (type: EvidenceType) => LEVEL[type];

const COVERAGE: Record<1 | 2 | 3 | 4, EvidenceCoverage> = { 1: 'Highest', 2: 'Medium', 3: 'Basic', 4: 'Self-declared' };
/** Độ phủ của sản phẩm là bằng chứng tốt nhất trong các tuyên bố. */
export const coverageOf = (claims: Array<{ evidence: Pick<Evidence, 'type'> }>): EvidenceCoverage =>
  COVERAGE[Math.min(4, ...claims.map((c) => evidenceLevel(c.evidence.type))) as 1 | 2 | 3 | 4];

/** Hồ sơ lô của một sản phẩm. undefined khi sản phẩm chưa có hồ sơ. */
export const lotOf = (productId: string): Lot | undefined => LOTS.find((l) => l.productId === productId);

/** Sự kiện còn hiệu lực, theo thứ tự xảy ra. Sự kiện đã khai báo lỗi vẫn nằm trong lot.events. */
export function activeEvents(lot: Lot): LotEvent[] {
  const wrong = new Set(lot.errors.map((e) => e.eventId));
  return lot.events.filter((e) => !wrong.has(e.id)).sort((a, b) => a.happenedAt.localeCompare(b.happenedAt));
}

/** Lượng kho đã nhận. undefined khi lô chưa có hồ sơ. */
export function receivedQuantity(lot: Lot): number | undefined {
  return activeEvents(lot).find((e) => e.stage === 'delivery')?.quantity.value;
}
export const stockLimit = (productId: string): number | undefined => {
  const lot = lotOf(productId);
  return lot && receivedQuantity(lot);
};

/** Danh sách điểm sai của một lô. Rỗng nghĩa là lô nhất quán. */
export function checkLot(lot: Lot, stock?: number): string[] {
  const problems: string[] = [];
  const events = activeEvents(lot);
  const byId = new Map(lot.events.map((e) => [e.id, e]));

  if (byId.size !== lot.events.length) problems.push('Trùng mã sự kiện');
  for (const e of lot.events) {
    if (!(e.quantity.value > 0) || !e.quantity.unit) problems.push(`${e.id}: thiếu số lượng hoặc đơn vị`);
    if (!e.from || !e.to) problems.push(`${e.id}: thiếu bên giao hoặc bên nhận`);
    if (e.recordedAt < e.happenedAt) problems.push(`${e.id}: ghi trước khi xảy ra`);
  }
  for (const error of lot.errors) {
    if (!byId.has(error.eventId)) problems.push(`Khai báo lỗi trỏ tới sự kiện không có: ${error.eventId}`);
    if (error.reason === 'incorrect_data' && !byId.has(error.replacedBy ?? '')) problems.push(`${error.eventId}: ghi sai số liệu nhưng không có sự kiện thay thế`);
  }
  events.slice(1).forEach((e, i) => {
    const before = events[i];
    if (e.quantity.unit !== before.quantity.unit) problems.push(`${e.id}: đổi đơn vị so với ${before.id}`);
    else if (e.quantity.value > before.quantity.value) problems.push(`${e.id}: số lượng lớn hơn ${before.id}`);
  });
  const order = lot.stages.map((s) => events.findIndex((e) => e.stage === s.key));
  if (order.some((at) => at < 0)) problems.push('Có bước chưa có sự kiện');
  else if (order.some((at, i) => i > 0 && at < order[i - 1])) problems.push('Các bước không theo thứ tự thời gian');

  const harvest = events.find((e) => e.stage === 'harvest');
  for (const { key, sample } of lot.stages) {
    // Mẫu lấy ở vườn trước thu hoạch là bình thường. Mẫu gắn với lô thì không thể có trước lô.
    if (sample?.of === 'lot' && harvest && sample.takenOn < harvest.happenedAt.slice(0, 10)) problems.push(`${key}: mẫu của lô lấy trước ngày thu hoạch`);
  }
  const received = receivedQuantity(lot);
  if (stock !== undefined && received !== undefined && stock > received) problems.push(`Tồn kho ${stock} lớn hơn số đã nhận ${received}`);
  return problems;
}
