import type { EvidenceType } from './types';

/** Chữ hiện trên hồ sơ lô, luôn có đủ hai thứ tiếng. */
export interface Text { vi: string; en: string }

export type StageKey = 'registration' | 'harvest' | 'inspection' | 'transportation' | 'delivery';

/**
 * Một việc đã xảy ra với lô hàng. Sự kiện đã ghi thì không sửa và không xóa.
 * Ghi sai thì thêm sự kiện mới và một khai báo lỗi trỏ tới sự kiện cũ.
 */
export interface LotEvent {
  id: string;
  stage: StageKey;
  happenedAt: string; // giờ Việt Nam
  recordedAt: string;
  place: Text;
  quantity: { value: number; unit: string };
  from: string;
  to: string;
}

export interface ErrorDeclaration {
  eventId: string;
  reason: 'did_not_occur' | 'incorrect_data';
  replacedBy?: string;
  declaredAt: string;
  declaredBy: string;
  note: Text;
}

export type Fit = 'Strong' | 'Partial';

/** Tuyên bố và bằng chứng để riêng, không trộn vào sự kiện. */
export interface StageRecord {
  key: StageKey;
  name: Text;
  claim: Text;
  evidence: Text[];
  evidenceType: EvidenceType;
  fit: Fit;
  limitation: Text;
  responsible: string;
  image: string;
  /** Mẫu kiểm tra lấy từ lô hay từ vườn, và ngày lấy. */
  sample?: { of: 'lot' | 'orchard'; takenOn: string };
}

export interface Lot {
  id: string;
  productId: string;
  origin: Text;
  events: LotEvent[];
  errors: ErrorDeclaration[];
  stages: StageRecord[];
}

const FARM = 'Green Farm';
const WAREHOUSE = 'Kho GreenChain';
const ORCHARD: Text = { vi: 'Vườn khu A, Đồng Tháp', en: 'Orchard area A, Dong Thap' };
const PACKING: Text = { vi: 'Nhà sơ chế Green Farm', en: 'Green Farm packing house' };
const DEPOT: Text = { vi: 'Kho GreenChain', en: 'GreenChain warehouse' };
const kg = (value: number) => ({ value, unit: 'kg' });
const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

/** Lô thí điểm. Toàn bộ là dữ liệu mẫu. */
export const MANGO_LOT: Lot = {
  id: 'BATCH-MANGO-20260615-001',
  productId: 'p1',
  origin: ORCHARD,
  events: [
    { id: 'sk-1', stage: 'registration', happenedAt: '2026-06-14 08:00', recordedAt: '2026-06-14 08:10', place: ORCHARD, quantity: kg(120), from: FARM, to: FARM },
    { id: 'sk-2', stage: 'harvest', happenedAt: '2026-06-15 06:30', recordedAt: '2026-06-15 09:32', place: ORCHARD, quantity: kg(120), from: FARM, to: FARM },
    { id: 'sk-3', stage: 'inspection', happenedAt: '2026-06-15 10:00', recordedAt: '2026-06-15 10:20', place: PACKING, quantity: kg(100), from: FARM, to: FARM },
    { id: 'sk-4', stage: 'transportation', happenedAt: '2026-06-15 15:00', recordedAt: '2026-06-15 15:10', place: PACKING, quantity: kg(100), from: FARM, to: WAREHOUSE },
    { id: 'sk-5', stage: 'delivery', happenedAt: '2026-06-16 07:40', recordedAt: '2026-06-16 08:00', place: DEPOT, quantity: kg(100), from: FARM, to: WAREHOUSE },
    { id: 'sk-6', stage: 'harvest', happenedAt: '2026-06-15 06:30', recordedAt: '2026-06-16 08:15', place: ORCHARD, quantity: kg(100), from: FARM, to: FARM },
  ],
  errors: [
    {
      eventId: 'sk-2', reason: 'incorrect_data', replacedBy: 'sk-6', declaredAt: '2026-06-16 08:15', declaredBy: 'GreenChain Admin',
      note: { vi: 'Lúc thu hoạch ghi theo sản lượng dự kiến. Phiếu cân là 100 kg.', en: 'The harvest was logged from the estimate. The weigh slip says 100 kg.' },
    },
  ],
  stages: [
    {
      key: 'registration',
      name: { vi: 'Đăng ký lô', en: 'Registration' },
      claim: { vi: 'Green Farm đăng ký lô xoài tại vườn khu A, Đồng Tháp, sản lượng dự kiến 120 kg.', en: 'Green Farm registered the mango batch at orchard area A, Dong Thap, with an estimate of 120 kg.' },
      evidence: [{ vi: 'Ảnh hồ sơ khu vườn', en: 'Orchard record photo' }, { vi: 'Thông tin đăng ký nhà cung cấp', en: 'Supplier registration details' }, { vi: 'Mã vùng trồng nội bộ', en: 'Internal growing-area code' }],
      evidenceType: 'Supplier Self-Declaration',
      fit: 'Partial',
      limitation: { vi: 'Bằng chứng cho biết nhà cung cấp và khu vườn, chưa chứng minh từng quả xoài của lô đến từ đúng khu đó.', en: 'It shows the supplier and the orchard. It does not prove that every mango in the batch came from there.' },
      responsible: FARM,
      image: photo('photo-1500937386664-56d1dfef3854'),
    },
    {
      key: 'harvest',
      name: { vi: 'Thu hoạch', en: 'Harvest' },
      claim: { vi: 'Lô được thu hoạch ngày 15/06/2026 tại vườn khu A, Đồng Tháp.', en: 'The batch was harvested on 15 June 2026 at orchard area A, Dong Thap.' },
      evidence: [{ vi: 'Ảnh thu hoạch có mã lô, vị trí và giờ chụp', en: 'Harvest photo with batch code, location and time' }, { vi: 'Nhật ký thu hoạch', en: 'Harvest log' }, { vi: 'Phiếu cân 100 kg', en: 'Weigh slip, 100 kg' }],
      evidenceType: 'Geotagged Photo/Video',
      fit: 'Strong',
      limitation: { vi: 'Bằng chứng hỗ trợ thời gian và địa điểm thu hoạch, không chứng minh sản phẩm hữu cơ hay dư lượng thuốc bảo vệ thực vật.', en: 'It supports the time and place of harvest. It does not prove organic status or pesticide residue levels.' },
      responsible: FARM,
      image: photo('photo-1553279768-865429fa0078'),
    },
    {
      key: 'inspection',
      name: { vi: 'Kiểm tra nội bộ', en: 'Internal check' },
      claim: { vi: 'Green Farm tự kiểm tra lô hàng trước khi vận chuyển.', en: 'Green Farm checked the batch itself before shipping.' },
      evidence: [{ vi: 'Biên bản tự kiểm tra', en: 'Self-check report' }, { vi: 'Ảnh kiểm tra chất lượng xoài', en: 'Quality check photo' }],
      evidenceType: 'Supplier Self-Declaration',
      fit: 'Partial',
      limitation: { vi: 'Đây là kiểm tra nội bộ, không phải kết quả từ phòng kiểm nghiệm độc lập.', en: 'This is an internal check, not a result from an independent lab.' },
      responsible: FARM,
      image: photo('photo-1581093458791-9d15482442f6'),
      sample: { of: 'lot', takenOn: '2026-06-15' },
    },
    {
      key: 'transportation',
      name: { vi: 'Vận chuyển', en: 'Transportation' },
      claim: { vi: 'Lô được vận chuyển lạnh từ nhà sơ chế về kho GreenChain.', en: 'The batch travelled in a cold truck from the packing house to the GreenChain warehouse.' },
      evidence: [{ vi: 'Ảnh xe giao hàng lạnh', en: 'Cold truck photo' }, { vi: 'Tuyến giao nhận do nhà cung cấp khai', en: 'Route declared by the supplier' }, { vi: 'Chưa có số đo nhiệt độ liên tục', en: 'No continuous temperature log yet' }],
      evidenceType: 'Supplier Self-Declaration',
      fit: 'Partial',
      limitation: { vi: 'Bằng chứng cho thấy có xe lạnh, chưa chứng minh nhiệt độ được giữ suốt chuyến đi.', en: 'It shows that a cold truck was used. It does not prove the temperature was kept for the whole trip.' },
      responsible: FARM,
      image: photo('photo-1601584115197-04ecc0da31d7'),
    },
    {
      key: 'delivery',
      name: { vi: 'Giao nhận', en: 'Delivery' },
      claim: { vi: 'Kho GreenChain nhận lô hàng ngày 16/06/2026.', en: 'The GreenChain warehouse received the batch on 16 June 2026.' },
      evidence: [{ vi: 'Phiếu nhận kho', en: 'Warehouse receipt' }, { vi: 'Ảnh đối soát nhận hàng có vị trí và giờ chụp', en: 'Receiving photo with location and time' }],
      evidenceType: 'Geotagged Photo/Video',
      fit: 'Strong',
      limitation: { vi: 'Bằng chứng hỗ trợ việc nhập kho, không chứng minh tình trạng sản phẩm sau khi lưu kho.', en: 'It supports the receipt. It does not prove the condition of the product after storage.' },
      responsible: WAREHOUSE,
      image: photo('photo-1586528116311-ad8dd3c8310d'),
    },
  ],
};

export const LOTS = [MANGO_LOT];
export const FIT: Record<Fit, Text> = { Strong: { vi: 'Khớp mạnh', en: 'Strong' }, Partial: { vi: 'Khớp một phần', en: 'Partial' } };
export const ERROR_REASON: Record<ErrorDeclaration['reason'], Text> = {
  did_not_occur: { vi: 'việc này không xảy ra', en: 'this did not happen' },
  incorrect_data: { vi: 'số liệu ghi sai', en: 'the data was wrong' },
};
