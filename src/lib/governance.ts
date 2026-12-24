import type { AuditLog, IntegrityStatus, Product } from '../types';

/** Mỗi loại thao tác đưa sản phẩm về trạng thái nào. */
export const NEXT_STATUS: Partial<Record<AuditLog['type'], IntegrityStatus>> = {
  'Dispute Filed': 'Under Review',
  'Correction Logged': 'Corrected',
  'Evidence Updated': 'No changes',
};

export type AuditInput = Pick<AuditLog, 'productId' | 'productName' | 'type' | 'description' | 'actor'>;

export interface RecordState {
  products: Product[];
  logs: AuditLog[];
}

const pad = (n: number) => String(n).padStart(2, '0');
const mockHash = () => Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('');

/** Ghi nhật ký và đổi trạng thái trong cùng một bước, để nhật ký luôn khớp với trạng thái đang hiện. */
export function applyAudit({ products, logs }: RecordState, input: AuditInput, now = new Date()): RecordState {
  const from = products.find((p) => p.id === input.productId)?.integrityStatus;
  const to = NEXT_STATUS[input.type];
  const log: AuditLog = {
    ...input,
    id: `log-${now.getTime()}`,
    date: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`,
    hash: mockHash(),
    change: from && to && from !== to ? { from, to } : undefined,
  };
  return {
    logs: [log, ...logs],
    products: to ? products.map((p) => (p.id === input.productId ? { ...p, integrityStatus: to } : p)) : products,
  };
}
