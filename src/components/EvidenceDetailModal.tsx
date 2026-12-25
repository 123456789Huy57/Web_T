import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, CheckCircle2, ChevronDown, ClipboardList, Database, FileText, Flag, MapPin, Truck, type LucideIcon } from 'lucide-react';
import { AuditLog, AuditType, Complaint, ComplaintOutcome, Product } from '../types';
import { isSessionLog } from '../lib/governance';
import { Language } from '../lib/translation';
import MarketImage from './MarketImage';
import StatusBadge, { STATUS } from './StatusBadge';

interface EvidenceDetailModalProps {
  product: Product;
  /** Nhật ký của riêng sản phẩm này, mới nhất đứng trước. */
  logs: AuditLog[];
  complaints: Complaint[];
  onReport: () => void;
  onOpenGovernance: () => void;
  onBack: () => void;
  language?: Language;
}

type EvidenceStage = {
  key: string;
  stage: string;
  claim: string;
  evidence: string[];
  level: string;
  assurance: string;
  fit: string;
  limitation: string;
  integrity: string;
  correctionHistory: string;
  responsibleParty: string;
  image: string;
  icon: LucideIcon;
  tone: 'green' | 'amber';
};

const EVENT: Partial<Record<AuditType, { vi: string; en: string }>> = {
  'Correction Logged': { vi: 'Đã ghi nhận chỉnh sửa', en: 'Correction logged' },
  'Evidence Updated': { vi: 'Đã cập nhật bằng chứng', en: 'Evidence updated' },
  'Commercial Updated': { vi: 'Nhà cung cấp sửa giá hoặc tồn kho', en: 'Supplier changed price or stock' },
};
const OUTCOME: Record<ComplaintOutcome, { vi: string; en: string }> = {
  corrected: { vi: 'Hồ sơ đã được sửa', en: 'The record was corrected' },
  evidence_added: { vi: 'Đã bổ sung bằng chứng', en: 'Evidence was added' },
  not_upheld: { vi: 'Khiếu nại không đúng, hồ sơ giữ nguyên', en: 'Not upheld, the record is unchanged' },
};
const STAGE_KEYS = ['registration', 'harvest', 'inspection', 'transportation', 'delivery'];

export default function EvidenceDetailModal({ product, logs, complaints, onReport, onOpenGovernance, onBack, language = 'vi' }: EvidenceDetailModalProps) {
  const [isTechOpen, setIsTechOpen] = useState(false);
  const isVi = language === 'vi';
  const isDemoProduct = product.id === 'p1';
  // Màn hình rộng mở sẵn cả 5 bước. Điện thoại chỉ mở bước đầu để không phải cuộn quá dài.
  const [open, setOpen] = useState<string[]>(() =>
    window.matchMedia('(min-width: 768px)').matches ? STAGE_KEYS : STAGE_KEYS.slice(0, 1));
  const toggle = (key: string) => setOpen((keys) => (keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key]));
  const goTo = (key: string) => {
    setOpen((keys) => (keys.includes(key) ? keys : [...keys, key]));
    requestAnimationFrame(() => document.getElementById(`stage-${key}`)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start',
    }));
  };
  // Chỉ kể những việc xảy ra trong phiên xem này: nhật ký mẫu ban đầu nằm ở trang quản trị.
  const otherChanges = logs.filter((log) => isSessionLog(log) && !log.complaintId);

  const stages: EvidenceStage[] = [
    {
      key: 'registration',
      stage: isVi ? 'Đăng ký lô' : 'Registration',
      claim: 'Green Farm khai báo lô xoài thuộc hồ sơ nhà cung cấp Green Farm tại Đồng Tháp Farm Area A.',
      evidence: ['Ảnh hồ sơ khu vườn', 'Thông tin đăng ký nhà cung cấp', 'Mã vùng trồng nội bộ'],
      level: 'Theo nhà cung cấp và vùng trồng',
      assurance: 'A1 — Tải lên thủ công',
      fit: 'Khớp một phần',
      limitation: 'Bằng chứng này hỗ trợ bối cảnh nhà cung cấp và khu vườn, nhưng không tự chứng minh từng quả xoài của lô này đến từ đúng khu vực đó.',
      integrity: 'Không phát hiện thay đổi',
      correctionHistory: 'Không có chỉnh sửa cho bước này.',
      responsibleParty: 'Green Farm',
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80',
      icon: MapPin,
      tone: 'green',
    },
    {
      key: 'harvest',
      stage: isVi ? 'Thu hoạch' : 'Harvest',
      claim: 'Lô BATCH-MANGO-20260615-001 được nhà cung cấp khai báo là thu hoạch ngày 15/06/2026 tại Đồng Tháp Farm Area A.',
      evidence: ['Ảnh thu hoạch có mã lô', 'Nhật ký thu hoạch', 'Phiếu cân 100kg'],
      level: 'Theo lô và sự kiện',
      assurance: 'A3 — Siêu dữ liệu đã kiểm tra',
      fit: 'Khớp mạnh',
      limitation: 'Bằng chứng này hỗ trợ tuyên bố về thời gian và địa điểm thu hoạch, nhưng không chứng minh sản phẩm hữu cơ hoặc kết quả kiểm định thuốc bảo vệ thực vật.',
      integrity: 'Không phát hiện thay đổi',
      correctionHistory: 'Có chỉnh sửa về khối lượng: giá trị cũ 120kg, giá trị mới 100kg, được GreenChain Admin duyệt ngày 16/06/2026.',
      responsibleParty: 'Green Farm',
      image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80',
      icon: ClipboardList,
      tone: 'green',
    },
    {
      key: 'inspection',
      stage: isVi ? 'Kiểm nghiệm nội bộ' : 'Inspection',
      claim: 'Green Farm khai báo lô hàng đã được kiểm tra nội bộ trước khi vận chuyển.',
      evidence: ['Biên bản tự kiểm tra nội bộ', 'Ảnh kiểm tra chất lượng xoài'],
      level: 'Theo lô và sự kiện',
      assurance: 'A1 — Tải lên thủ công',
      fit: 'Khớp một phần',
      limitation: 'Bằng chứng này cho thấy có ghi nhận kiểm tra nội bộ, nhưng không phải là kết quả kiểm nghiệm từ phòng lab độc lập.',
      integrity: 'Không phát hiện thay đổi',
      correctionHistory: 'Không có chỉnh sửa cho bước này.',
      responsibleParty: 'Green Farm',
      image: 'https://images.unsplash.com/photo-1581093458791-9d15482442f6?auto=format&fit=crop&w=900&q=80',
      icon: FileText,
      tone: 'green',
    },
    {
      key: 'transportation',
      stage: isVi ? 'Vận chuyển' : 'Transportation',
      claim: 'Nhà cung cấp khai báo lô hàng được vận chuyển lạnh từ khu vực thu hoạch về kho GreenChain.',
      evidence: ['Ảnh xe giao hàng lạnh', 'Tuyến giao nhận được khai báo', 'Chưa có log cảm biến nhiệt liên tục'],
      level: 'Theo lô và sự kiện',
      assurance: 'A1 — Tải lên thủ công',
      fit: 'Khớp một phần',
      limitation: 'Bằng chứng này hỗ trợ bối cảnh vận chuyển, nhưng chưa chứng minh nhiệt độ được duy trì liên tục trong toàn bộ chuyến đi.',
      integrity: 'Không phát hiện thay đổi',
      correctionHistory: 'Không có chỉnh sửa cho bước này.',
      responsibleParty: 'Green Farm',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80',
      icon: Truck,
      tone: 'amber',
    },
    {
      key: 'delivery',
      stage: isVi ? 'Giao nhận' : 'Delivery',
      claim: 'Lô hàng được kho GreenChain tiếp nhận ngày 16/06/2026.',
      evidence: ['Phiếu nhận kho chi tiết', 'Ảnh đối soát nhận hàng'],
      level: 'Theo lô và sự kiện',
      assurance: 'A2 — Có siêu dữ liệu',
      fit: 'Khớp mạnh',
      limitation: 'Bằng chứng này hỗ trợ việc nhập kho, nhưng không chứng minh tình trạng sản phẩm sau quá trình lưu kho.',
      integrity: 'Không phát hiện thay đổi',
      correctionHistory: 'Không có chỉnh sửa cho bước này.',
      responsibleParty: 'Kho GreenChain',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
      icon: CheckCircle2,
      tone: 'green',
    },
  ];

  const statusText = isVi ? {
    'No changes': 'Chưa có khiếu nại nào đang mở.',
    'Under Review': 'Có khiếu nại đang mở. Quản trị cần đối chiếu tuyên bố với bằng chứng.',
    Corrected: 'Hồ sơ từng được sửa. Không còn khiếu nại đang mở.',
  } : {
    'No changes': 'No open complaint.',
    'Under Review': 'A complaint is open. An admin needs to check the claim against the evidence.',
    Corrected: 'This record was corrected before. No open complaint.',
  };

  const summary = [
    [isVi ? 'Sản phẩm' : 'Product', 'Xoài Cát Chu'],
    [isVi ? 'Mã lô (Batch ID)' : 'Batch ID', 'BATCH-MANGO-20260615-001'],
    [isVi ? 'Nhà cung cấp' : 'Supplier', 'Green Farm'],
    [isVi ? 'Ngày thu hoạch khai báo' : 'Harvest date claim', '15/06/2026'],
    [isVi ? 'Xuất xứ khai báo' : 'Origin claim', 'Đồng Tháp Farm Area A'],
    [isVi ? 'Giá bán' : 'Price', `${product.price.toLocaleString('vi-VN')}đ/${product.unit}`],
  ];

  const detailLabels = [
    [isVi ? 'Phạm vi bằng chứng' : 'Evidence Scope', 'level'],
    [isVi ? 'Mức bảo đảm bằng chứng' : 'Evidence Assurance', 'assurance'],
    [isVi ? 'Độ khớp tuyên bố - bằng chứng' : 'Claim-Evidence Fit', 'fit'],
    [isVi ? 'Trạng thái toàn vẹn' : 'Integrity Status', 'integrity'],
    [isVi ? 'Lịch sử chỉnh sửa' : 'Correction History', 'correctionHistory'],
    [isVi ? 'Bên chịu trách nhiệm' : 'Responsible Party', 'responsibleParty'],
  ] as const;

  return (
    <div className="bg-[#faf8f3] min-h-screen py-6 sm:py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-extrabold text-slate-600 hover:text-[#064E3B] "
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{isVi ? 'Quay lại sản phẩm' : 'Back to product'}</span>
          </button>
          <span className="record-code text-xs font-bold text-slate-600 bg-white border border-slate-200 px-3 py-1">BATCH-MANGO-20260615-001</span>
        </div>

        {isDemoProduct ? (
          <div className="space-y-6">
            <section className="bg-white border border-slate-200 shadow-sm">
              <div className="bg-[#064E3B] text-white px-5 sm:px-6 py-5">
                <p className="text-xs font-extrabold text-emerald-100 ">{isVi ? 'Hồ sơ bằng chứng theo lô' : 'Batch Evidence Profile'}</p>
                <h1 className="text-2xl sm:text-3xl font-black mt-1">Xoài Cát Chu Đồng Tháp</h1>
                <p className="text-sm text-emerald-100 mt-2 max-w-2xl">
                  {isVi ? 'Hồ sơ này hiển thị tuyên bố, bằng chứng đi kèm, giới hạn bằng chứng và bên chịu trách nhiệm cho từng bước.' : 'This profile shows claims, attached evidence, evidence limits, and responsible parties for each stage.'}
                </p>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 text-sm">
                {summary.map(([label, value]) => (
                  <div key={label} className="min-w-0 break-words bg-white p-3 sm:p-4">
                    <p className="text-xs font-extrabold text-slate-600 ">{label}</p>
                    <p className="font-extrabold text-slate-900 mt-1">{value}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="status-title" className="animate-rise border border-slate-200 bg-white p-5" style={{ animationDelay: '40ms' }}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <h2 id="status-title" className="text-sm font-bold text-slate-600">{isVi ? 'Trạng thái hồ sơ' : 'Record status'}</h2>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2" role="status">
                    <StatusBadge status={product.integrityStatus} language={language} />
                    <p className="text-sm text-slate-700">{statusText[product.integrityStatus]}</p>
                  </div>
                </div>
                {product.integrityStatus === 'Under Review' ? (
                  <button onClick={onOpenGovernance} className="min-h-11 shrink-0 bg-[#064E3B] px-5 text-sm font-bold text-white hover:bg-emerald-950">
                    {isVi ? 'Xử lý ở trang quản trị' : 'Resolve as an admin'}
                  </button>
                ) : (
                  <button onClick={onReport} className="flex min-h-11 shrink-0 items-center justify-center gap-2 border border-rose-300 px-5 text-sm font-bold text-rose-800 hover:bg-rose-50">
                    <Flag className="h-4 w-4" aria-hidden="true" />
                    {isVi ? 'Báo cáo điểm nghi vấn' : 'Report a concern'}
                  </button>
                )}
              </div>
              {complaints.length > 0 && (
                <div className="mt-4 border-t border-slate-200 pt-4">
                  <h3 className="text-sm font-bold text-slate-900">{isVi ? 'Khiếu nại' : 'Complaints'}</h3>
                  <ol className="mt-2 space-y-3">
                    {complaints.map((c) => (
                      <li key={c.id} className="animate-rise border-l-2 border-rose-300 pl-3 text-sm">
                        <p className="break-words text-slate-900">{c.stage ? `${c.stage}: ${c.text}` : c.text}</p>
                        <p className="mt-0.5 text-slate-600">{c.filedBy}, {c.filedAt}</p>
                        {c.outcome ? (
                          <div key="done" className="animate-status mt-1.5">
                            <p className="font-bold text-slate-900">{isVi ? 'Kết quả' : 'Outcome'}: {OUTCOME[c.outcome][language]}</p>
                            <p className="break-words text-slate-700">{c.note}</p>
                            <p className="text-slate-600">{c.resolvedBy}, {c.resolvedAt}</p>
                          </div>
                        ) : <p className="mt-1.5 font-bold text-rose-800">{isVi ? 'Đang mở, chưa có kết quả' : 'Open, no outcome yet'}</p>}
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {otherChanges.length > 0 && (
                <div className="mt-4 border-t border-slate-200 pt-4">
                  <h3 className="text-sm font-bold text-slate-900">{isVi ? 'Thay đổi khác' : 'Other changes'}</h3>
                  <ol className="mt-2 space-y-3">
                    {otherChanges.map((log) => (
                      <li key={log.id} className="animate-rise border-l-2 border-slate-300 pl-3 text-sm">
                        <p className="font-bold text-slate-900">{EVENT[log.type]?.[language] ?? log.type}</p>
                        <p className="mt-0.5 break-words text-slate-700">{log.description}</p>
                        <p className="mt-0.5 text-slate-600">{log.actor}, {log.date}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </section>

            <section className="space-y-4">
              <h2 className="text-lg font-black text-slate-900">{isVi ? 'Bằng chứng theo 5 bước' : 'Evidence in 5 stages'}</h2>
              <nav aria-label={isVi ? 'Các bước của lô hàng' : 'Batch stages'} className="hidden border border-slate-200 bg-white md:grid md:grid-cols-5">
                {stages.map((stage, index) => (
                  <button key={stage.key} onClick={() => goTo(stage.key)} className="border-r border-slate-200 px-4 py-3 text-left last:border-r-0 hover:bg-slate-50">
                    <span className="block text-sm font-bold text-slate-900">{index + 1}. {stage.stage}</span>
                    <span className={`mt-0.5 block text-sm font-medium ${stage.tone === 'amber' ? 'text-amber-800' : 'text-slate-600'}`}>{stage.fit}</span>
                  </button>
                ))}
              </nav>

              {stages.map((stage, index) => {
                const isOpen = open.includes(stage.key);
                const Icon = stage.icon;
                return (
                <article key={stage.key} id={`stage-${stage.key}`} className="animate-rise scroll-mt-4 md:scroll-mt-44 overflow-hidden border border-slate-200 bg-white shadow-sm" style={{ animationDelay: `${80 + index * 40}ms` }}>
                  <h3>
                    <button
                      onClick={() => toggle(stage.key)}
                      aria-expanded={isOpen}
                      aria-controls={`stage-${stage.key}-body`}
                      className={`flex w-full items-center gap-3 border-l-4 px-4 py-4 text-left hover:bg-slate-50 sm:px-5 ${stage.tone === 'amber' ? 'border-l-amber-500' : 'border-l-emerald-700'}`}
                    >
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center ${stage.tone === 'amber' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-800'}`}>
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-slate-600">{isVi ? `Bước ${index + 1}` : `Stage ${index + 1}`}</span>
                        <span className="block text-base font-black text-slate-950">{stage.stage}</span>
                      </span>
                      <span className={`text-right text-sm font-bold ${stage.tone === 'amber' ? 'text-amber-800' : 'text-[#064E3B]'}`}>{stage.fit}</span>
                      <ChevronDown className={`h-5 w-5 shrink-0 text-slate-600 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                  </h3>
                  {isOpen && (
                  <div id={`stage-${stage.key}-body`} className="animate-rise grid grid-cols-1 gap-5 border-t border-slate-200 p-4 sm:p-5 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                      <MarketImage src={stage.image} alt={isVi ? `Ảnh minh họa bước ${stage.stage}` : `Illustration for ${stage.stage}`} fallbackLabel={isVi ? 'Ảnh minh họa' : 'Illustration'} icon={stage.icon} className="h-32 w-full border border-slate-200 lg:h-40" tone="evidence" />
                    </div>
                    <div className="space-y-4 lg:col-span-8">
                      <div>
                        <p className="text-sm font-bold text-slate-600">{isVi ? 'Tuyên bố' : 'Claim'}</p>
                        <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-800">{stage.claim}</p>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-600">{isVi ? 'Bằng chứng' : 'Evidence'}</p>
                        <ul className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {stage.evidence.map((item) => (
                            <li key={item} className="flex items-center gap-2 border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">
                              <FileText className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="border border-rose-100 bg-rose-50 p-3">
                        <p className="text-sm font-bold text-rose-800">{isVi ? 'Giới hạn của bằng chứng' : 'Evidence limitation'}</p>
                        <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-700">{stage.limitation}</p>
                      </div>
                      <dl className="grid grid-cols-2 gap-x-5 gap-y-3 lg:grid-cols-3">
                        {detailLabels.map(([label, key]) => (
                          <div key={label} className={key === 'correctionHistory' ? 'max-lg:col-span-2' : ''}>
                            <dt className="text-sm text-slate-600">{label}</dt>
                            <dd className="mt-0.5 text-sm font-bold text-slate-900">{stage[key]}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                  )}
                </article>
                );
              })}
            </section>

            <section className="bg-white border border-slate-200 shadow-sm">
              <button onClick={() => setIsTechOpen(!isTechOpen)} aria-expanded={isTechOpen} className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50">
                <span className="flex items-center gap-2 text-sm font-black text-slate-900">
                  <Database className="h-4 w-4 text-slate-600" />
                  {isVi ? 'Xem bản ghi kỹ thuật' : 'View technical record'}
                </span>
                <ChevronDown className={`h-5 w-5 text-slate-600 transition-transform duration-200 ${isTechOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {isTechOpen && (
                <div className="animate-rise border-t border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <TechBox label={isVi ? 'Mã bản ghi' : 'Record ID'} value="REC-20260615-001" />
                  <TechBox label={isVi ? 'Thời điểm neo hồ sơ' : 'Anchor timestamp'} value="15/06/2026, 09:32" />
                  <div className="sm:col-span-2 bg-slate-50 border border-slate-200 p-3">
                    <p className="text-xs font-extrabold text-slate-600 ">{isVi ? 'Dấu vân tay hồ sơ đã công bố' : 'Published record fingerprint'}</p>
                    <p className="record-code text-xs font-bold text-emerald-800 break-all mt-1">8f3ab293e819b167a3f3a888c3fbc8293d01f92c10928a3f76901c27e8d121c2</p>
                  </div>
                </div>
              )}
            </section>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 p-8 text-center space-y-4">
            <AlertCircle className="h-10 w-10 text-slate-300 mx-auto" />
            <h1 className="text-lg font-black text-slate-900">{isVi ? 'Chưa có hồ sơ chi tiết' : 'Detailed profile unavailable'}</h1>
            <p className="text-sm text-slate-600 max-w-md mx-auto">{isVi ? 'GreenChain Market hiện chỉ mở hồ sơ QR chi tiết cho sản phẩm thí điểm Xoài Cát Chu Đồng Tháp.' : 'GreenChain Market currently opens the full QR evidence profile only for the Dong Thap Mango pilot product.'}</p>
            <button onClick={onBack} className="bg-[#064E3B] text-white px-5 py-2.5 text-xs font-black ">{isVi ? 'Quay lại' : 'Back'}</button>
          </div>
        )}
      </div>
    </div>
  );
}

function TechBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-50 border border-slate-200 p-3">
      <p className="text-xs font-extrabold text-slate-600 ">{label}</p>
      <p className="record-code font-bold text-slate-900 mt-1">{value}</p>
    </div>
  );
}
