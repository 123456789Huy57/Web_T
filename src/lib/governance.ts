import type { AuditLog, AuditType, Complaint, ComplaintOutcome, IntegrityStatus, Product, ProductData } from '../types';
import { lotOf, productLevel, stockLimit } from './lotRules';

/** Loại nhật ký ghi lại khi đóng khiếu nại, theo kết quả. */
const OUTCOME_LOG: Record<ComplaintOutcome, AuditType> = {
  corrected: 'Correction Logged',
  evidence_added: 'Evidence Updated',
  not_upheld: 'Complaint Dismissed',
};

const FIT_LOG = { Strong: 'bằng chứng khớp', Partial: 'bằng chứng khớp một phần', 'Not relevant': 'bằng chứng không khớp, giữ là tự khai' };

export interface RecordState {
  products: ProductData[];
  complaints: Complaint[];
  /** Chỉ thêm, dòng mới đứng đầu. */
  logs: AuditLog[];
  /** Số đã bán trong phiên, theo mã sản phẩm. */
  sold?: Record<string, number>;
}

export type Action =
  | { type: 'file-complaint'; productId: string; stage?: string; text: string; actor: string }
  | { type: 'resolve-complaint'; complaintId: string; outcome: ComplaintOutcome; note: string; actor: string }
  /** Quản trị ghi một thay đổi của hồ sơ, không gắn với khiếu nại nào. */
  | { type: 'log-record'; productId: string; kind: 'Correction Logged' | 'Evidence Updated'; note: string; actor: string }
  /** Nhà cung cấp sửa giá, tồn kho. Không đụng tới trạng thái hồ sơ. */
  | { type: 'update-commercial'; productId: string; supplierId: string; price: number; stock: number; note: string; actor: string }
  /** Quản trị đối chiếu giấy tờ nhà cung cấp nộp. Vai nhà cung cấp bị từ chối. */
  | { type: 'review-evidence'; productId: string; claimId: string; fit: 'Strong' | 'Partial' | 'Not relevant'; note: string; actor: string; role: 'admin' | 'supplier' }
  | { type: 'publish-lot'; product: ProductData; note: string; actor: string };

type Records = Pick<RecordState, 'complaints' | 'logs'>;

/**
 * Trạng thái hồ sơ được suy ra, không ai đặt trực tiếp.
 * Còn khiếu nại mở thì "Đang rà soát". Không thì xem hồ sơ đã từng được sửa chưa:
 * trong nhật ký, hoặc trong sự kiện của lô đã khai báo ghi sai.
 */
export function recordStatus(productId: string, { complaints, logs }: Records): IntegrityStatus {
  if (complaints.some((c) => c.productId === productId && c.state === 'open')) return 'Under Review';
  if (logs.some((l) => l.productId === productId && l.type === 'Correction Logged')) return 'Corrected';
  if (lotOf(productId)?.errors.length) return 'Corrected';
  return 'No changes';
}

export const withStatus = (state: RecordState): Product[] =>
  state.products.map((p) => ({ ...p, integrityStatus: recordStatus(p.id, state), evidenceLevel: productLevel(p) }));

const pad = (n: number) => String(n).padStart(2, '0');
const day = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const mockHash = () => Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
const vnd = (n: number) => `${n.toLocaleString('vi-VN')}đ`;

/** Nhật ký tạo trong phiên có mã "log-", nhật ký mẫu thì không. */
export const isSessionLog = (log: AuditLog) => log.id.startsWith('log-');

/** Mọi thay đổi đi qua đây, nên nhật ký luôn khớp với trạng thái đang hiện. Thao tác không hợp lệ trả lại đúng state cũ. */
export function applyAction(state: RecordState, action: Action, now = new Date()): RecordState {
  const productId = action.type === 'resolve-complaint'
    ? state.complaints.find((c) => c.id === action.complaintId)?.productId
    : action.type === 'publish-lot' ? action.product.id : action.productId;
  const product = action.type === 'publish-lot' ? action.product : state.products.find((p) => p.id === productId);
  const text = (action.type === 'file-complaint' ? action.text : action.note).trim();
  if (!product || !text) return state;

  let { products, complaints } = state;
  let type: AuditType;
  let description = text;
  let complaintId: string | undefined;

  switch (action.type) {
    case 'file-complaint':
      type = 'Dispute Filed';
      complaintId = `kn-${complaints.length + 1}`;
      description = action.stage ? `${action.stage}: ${text}` : text;
      complaints = [{ id: complaintId, productId: product.id, stage: action.stage, text, filedBy: action.actor, filedAt: day(now), state: 'open' }, ...complaints];
      break;
    case 'resolve-complaint': {
      const target = complaints.find((c) => c.id === action.complaintId);
      if (target?.state !== 'open') return state;
      type = OUTCOME_LOG[action.outcome];
      complaintId = target.id;
      complaints = complaints.map((c) => (c.id === target.id
        ? { ...c, state: 'resolved', outcome: action.outcome, note: text, resolvedBy: action.actor, resolvedAt: day(now) }
        : c));
      break;
    }
    case 'log-record':
      type = action.kind;
      break;
    case 'update-commercial': {
      if (product.supplierId !== action.supplierId || !(action.price > 0) || !(action.stock >= 0)) return state;
      // Kho đã nhận trừ số đã bán. Không trừ thì bán hết rồi nhập lại là bán vượt lô.
      if (action.stock > (stockLimit(product.id) ?? Infinity) - (state.sold?.[product.id] ?? 0)) return state;
      const changes = [
        product.price !== action.price && `Đơn giá từ ${vnd(product.price)} thành ${vnd(action.price)}`,
        product.stock !== action.stock && `Tồn kho từ ${product.stock} thành ${action.stock}`,
      ].filter(Boolean);
      if (!changes.length) return state;
      type = 'Commercial Updated';
      description = `${changes.join('. ')}. Lý do: ${text}`;
      products = products.map((p) => (p.id === product.id ? { ...p, price: action.price, stock: action.stock } : p));
      break;
    }
    case 'review-evidence': {
      const claim = product.claims.find((c) => c.id === action.claimId);
      if (action.role !== 'admin' || claim?.claimEvidenceFit !== 'Pending') return state;
      type = 'Evidence Reviewed';
      description = `${claim.title}: ${FIT_LOG[action.fit]}. Lý do: ${text}`;
      products = products.map((p) => (p.id === product.id ? { ...p, claims: p.claims.map((c) => (c.id === claim.id ? { ...c, claimEvidenceFit: action.fit } : c)) } : p));
      break;
    }
    case 'publish-lot':
      if (products.some((p) => p.id === product.id)) return state;
      type = 'Claim Created';
      // Người đăng không tự ghi kết quả đối chiếu được.
      products = [{ ...action.product, claims: action.product.claims.map((c) => ({ ...c, claimEvidenceFit: 'Pending' as const })) }, ...products];
      break;
  }

  const from = recordStatus(product.id, state);
  const log: AuditLog = {
    id: `log-${state.logs.length + 1}`,
    productId: product.id,
    productName: product.name,
    date: day(now),
    type,
    description,
    actor: action.actor,
    hash: mockHash(),
    complaintId,
  };
  const logs = [log, ...state.logs];
  const to = recordStatus(product.id, { complaints, logs });
  if (from !== to) log.change = { from, to };
  return { ...state, products, complaints, logs };
}
