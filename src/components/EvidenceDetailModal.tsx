import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, CheckCircle2, ChevronDown, ChevronUp, ClipboardList, Database, FileText, MapPin, Truck } from 'lucide-react';
import { Product } from '../types';
import { Language } from '../lib/translation';
import MarketImage from './MarketImage';

interface EvidenceDetailModalProps {
  product: Product;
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
  icon: React.ReactNode;
  tone: 'green' | 'amber';
};

export default function EvidenceDetailModal({ product, onBack, language = 'vi' }: EvidenceDetailModalProps) {
  const [isTechOpen, setIsTechOpen] = useState(false);
  const isVi = language === 'vi';
  const isDemoProduct = product.id === 'p1';

  const stages: EvidenceStage[] = [
    {
      key: 'registration',
      stage: isVi ? 'Đăng ký lô' : 'Registration',
      claim: 'Green Farm khai báo lô xoài thuộc hồ sơ nhà cung cấp Green Farm tại Đồng Tháp Farm Area A.',
      evidence: ['Ảnh hồ sơ khu vườn', 'Thông tin đăng ký nhà cung cấp', 'Mã vùng trồng nội bộ'],
      level: 'Cấp 2 (Level 2) — Bằng chứng cấp nhà cung cấp/vùng trồng',
      assurance: 'A1 — Tải lên thủ công',
      fit: 'Khớp một phần',
      limitation: 'Bằng chứng này hỗ trợ bối cảnh nhà cung cấp và khu vườn, nhưng không tự chứng minh từng quả xoài của lô này đến từ đúng khu vực đó.',
      integrity: 'Không phát hiện thay đổi',
      correctionHistory: 'Không có chỉnh sửa cho bước này.',
      responsibleParty: 'Green Farm',
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80',
      icon: <MapPin className="h-4 w-4" />,
      tone: 'green',
    },
    {
      key: 'harvest',
      stage: isVi ? 'Thu hoạch' : 'Harvest',
      claim: 'Lô BATCH-MANGO-20260615-001 được nhà cung cấp khai báo là thu hoạch ngày 15/06/2026 tại Đồng Tháp Farm Area A.',
      evidence: ['Ảnh thu hoạch có mã lô', 'Nhật ký thu hoạch', 'Phiếu cân 100kg'],
      level: 'Cấp 4 (Level 4) — Bằng chứng cấp lô/sự kiện',
      assurance: 'A3 — Siêu dữ liệu đã kiểm tra',
      fit: 'Khớp mạnh',
      limitation: 'Bằng chứng này hỗ trợ tuyên bố về thời gian và địa điểm thu hoạch, nhưng không chứng minh sản phẩm hữu cơ hoặc kết quả kiểm định thuốc bảo vệ thực vật.',
      integrity: 'Không phát hiện thay đổi',
      correctionHistory: 'Có chỉnh sửa về khối lượng: giá trị cũ 120kg, giá trị mới 100kg, được GreenChain Admin duyệt ngày 16/06/2026.',
      responsibleParty: 'Green Farm',
      image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=900&q=80',
      icon: <ClipboardList className="h-4 w-4" />,
      tone: 'green',
    },
    {
      key: 'inspection',
      stage: isVi ? 'Kiểm nghiệm nội bộ' : 'Inspection',
      claim: 'Green Farm khai báo lô hàng đã được kiểm tra nội bộ trước khi vận chuyển.',
      evidence: ['Biên bản tự kiểm tra nội bộ', 'Ảnh kiểm tra chất lượng xoài'],
      level: 'Cấp 4 (Level 4) — Bằng chứng cấp lô/sự kiện',
      assurance: 'A1 — Tải lên thủ công',
      fit: 'Khớp một phần',
      limitation: 'Bằng chứng này cho thấy có ghi nhận kiểm tra nội bộ, nhưng không phải là kết quả kiểm nghiệm từ phòng lab độc lập.',
      integrity: 'Không phát hiện thay đổi',
      correctionHistory: 'Không có chỉnh sửa cho bước này.',
      responsibleParty: 'Green Farm',
      image: 'https://images.unsplash.com/photo-1581093458791-9d15482442f6?auto=format&fit=crop&w=900&q=80',
      icon: <FileText className="h-4 w-4" />,
      tone: 'green',
    },
    {
      key: 'transportation',
      stage: isVi ? 'Vận chuyển' : 'Transportation',
      claim: 'Nhà cung cấp khai báo lô hàng được vận chuyển lạnh từ khu vực thu hoạch về kho GreenChain.',
      evidence: ['Ảnh xe giao hàng lạnh', 'Tuyến giao nhận được khai báo', 'Chưa có log cảm biến nhiệt liên tục'],
      level: 'Cấp 4 (Level 4) — Bằng chứng cấp lô/sự kiện',
      assurance: 'A1 — Tải lên thủ công',
      fit: 'Khớp một phần',
      limitation: 'Bằng chứng này hỗ trợ bối cảnh vận chuyển, nhưng chưa chứng minh nhiệt độ được duy trì liên tục trong toàn bộ chuyến đi.',
      integrity: 'Không phát hiện thay đổi',
      correctionHistory: 'Không có chỉnh sửa cho bước này.',
      responsibleParty: 'Green Farm',
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=80',
      icon: <Truck className="h-4 w-4" />,
      tone: 'amber',
    },
    {
      key: 'delivery',
      stage: isVi ? 'Giao nhận' : 'Delivery',
      claim: 'Lô hàng được kho GreenChain tiếp nhận ngày 16/06/2026.',
      evidence: ['Phiếu nhận kho chi tiết', 'Ảnh đối soát nhận hàng'],
      level: 'Cấp 4 (Level 4) — Bằng chứng cấp lô/sự kiện',
      assurance: 'A2 — Có siêu dữ liệu',
      fit: 'Khớp mạnh',
      limitation: 'Bằng chứng này hỗ trợ việc nhập kho, nhưng không chứng minh tình trạng sản phẩm sau quá trình lưu kho.',
      integrity: 'Không phát hiện thay đổi',
      correctionHistory: 'Không có chỉnh sửa cho bước này.',
      responsibleParty: 'Kho GreenChain',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
      icon: <CheckCircle2 className="h-4 w-4" />,
      tone: 'green',
    },
  ];

  const summary = [
    [isVi ? 'Sản phẩm' : 'Product', 'Xoài Cát Chu'],
    [isVi ? 'Mã lô (Batch ID)' : 'Batch ID', 'BATCH-MANGO-20260615-001'],
    [isVi ? 'Nhà cung cấp' : 'Supplier', 'Green Farm'],
    [isVi ? 'Ngày thu hoạch khai báo' : 'Harvest date claim', '15/06/2026'],
    [isVi ? 'Xuất xứ khai báo' : 'Origin claim', 'Đồng Tháp Farm Area A'],
    [isVi ? 'Giá bán' : 'Price', '69.000đ/kg'],
  ];

  const detailLabels = [
    [isVi ? 'Cấp bằng chứng' : 'Evidence Level', 'level'],
    [isVi ? 'Mức bảo đảm bằng chứng' : 'Evidence Assurance', 'assurance'],
    [isVi ? 'Độ khớp tuyên bố - bằng chứng' : 'Claim-Evidence Fit', 'fit'],
    [isVi ? 'Trạng thái toàn vẹn' : 'Integrity Status', 'integrity'],
    [isVi ? 'Lịch sử chỉnh sửa' : 'Correction History', 'correctionHistory'],
    [isVi ? 'Bên chịu trách nhiệm' : 'Responsible Party', 'responsibleParty'],
  ] as const;

  return (
    <div className="bg-[#faf8f3] min-h-screen py-6 sm:py-10 animate-fade-in">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between gap-3">
          <button
            onClick={() => {
              if (window.location.pathname.includes('/traceability')) window.history.pushState(null, '', '/');
              onBack();
            }}
            className="flex items-center gap-2 text-xs font-extrabold text-slate-600 hover:text-[#064E3B] uppercase"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{isVi ? 'Quay lại sản phẩm' : 'Back to product'}</span>
          </button>
          <span className="record-code text-[11px] font-bold text-slate-500 bg-white border border-slate-200 px-3 py-1">BATCH-MANGO-20260615-001</span>
        </div>

        {isDemoProduct ? (
          <div className="space-y-6">
            <section className="bg-white border border-slate-200 shadow-sm">
              <div className="bg-[#064E3B] text-white px-5 sm:px-6 py-5">
                <p className="text-xs font-extrabold text-emerald-100 uppercase">{isVi ? 'Hồ sơ bằng chứng theo lô' : 'Batch Evidence Profile'}</p>
                <h1 className="text-2xl sm:text-3xl font-black mt-1">Xoài Cát Chu Đồng Tháp</h1>
                <p className="text-sm text-emerald-100 mt-2 max-w-2xl">
                  {isVi ? 'Hồ sơ này hiển thị tuyên bố, bằng chứng đi kèm, giới hạn bằng chứng và bên chịu trách nhiệm cho từng bước.' : 'This profile shows claims, attached evidence, evidence limits, and responsible parties for each stage.'}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-200 text-sm">
                {summary.map(([label, value]) => (
                  <div key={label} className="bg-white p-4">
                    <p className="text-[11px] font-extrabold text-slate-400 uppercase">{label}</p>
                    <p className="font-extrabold text-slate-900 mt-1">{value}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-black text-slate-900">
                  {isVi ? 'Đăng ký lô → Thu hoạch → Kiểm nghiệm → Vận chuyển → Giao nhận' : 'Registration → Harvest → Inspection → Transportation → Delivery'}
                </h2>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-3 py-1">{isVi ? '5 bước' : '5 stages'}</span>
              </div>

              {stages.map((stage, index) => (
                <article key={stage.key} className="bg-white border border-slate-200 shadow-sm overflow-hidden">
                  <div className={`px-5 py-4 border-l-4 ${stage.tone === 'amber' ? 'border-l-amber-500' : 'border-l-emerald-700'}`}>
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                      <div className="flex gap-3 min-w-0">
                        <div className={`h-8 w-8 flex items-center justify-center shrink-0 ${stage.tone === 'amber' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-800'}`}>
                          {stage.icon}
                        </div>
                        <div>
                          <p className="text-[11px] font-extrabold text-slate-400 uppercase">{isVi ? `Bước ${index + 1}` : `Stage ${index + 1}`}</p>
                          <h3 className="text-base font-black text-slate-950">{stage.stage}</h3>
                        </div>
                      </div>
                      <div className="text-left md:text-right">
                        <p className="text-[11px] font-extrabold text-slate-400 uppercase">{isVi ? 'Cấp bằng chứng' : 'Evidence Level'}</p>
                        <p className="text-sm font-extrabold text-[#064E3B]">{stage.level}</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 p-5">
                    <div className="lg:col-span-4">
                      <MarketImage src={stage.image} alt={`${stage.stage} evidence image`} fallbackLabel={`${stage.stage} bằng chứng`} className="h-40 w-full object-cover border border-slate-200" tone="evidence" />
                    </div>
                    <div className="lg:col-span-8 space-y-4">
                      <div>
                        <p className="text-[11px] font-extrabold text-slate-400 uppercase">{isVi ? 'Tuyên bố' : 'Claim'}</p>
                        <p className="text-sm font-semibold text-slate-800 leading-relaxed mt-1">{stage.claim}</p>
                      </div>
                      <div>
                        <p className="text-[11px] font-extrabold text-slate-400 uppercase">{isVi ? 'Bằng chứng' : 'Evidence'}</p>
                        <ul className="mt-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {stage.evidence.map((item) => (
                            <li key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-3 py-2">
                              <FileText className="h-4 w-4 text-emerald-700 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {detailLabels.map(([label, key]) => (
                          <div key={label} className="bg-slate-50 border border-slate-200 p-3">
                            <p className="text-[10px] font-extrabold text-slate-400 uppercase">{label}</p>
                            <p className="text-sm font-extrabold text-slate-900 mt-1">{stage[key]}</p>
                          </div>
                        ))}
                      </div>
                      <div className="bg-rose-50 border border-rose-100 p-3">
                        <p className="text-[11px] font-extrabold text-rose-800 uppercase">{isVi ? 'Giới hạn của bằng chứng' : 'Evidence Limitation'}</p>
                        <p className="text-sm font-semibold text-slate-700 mt-1 leading-relaxed">{stage.limitation}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </section>

            <section className="bg-white border border-slate-200 shadow-sm">
              <button onClick={() => setIsTechOpen(!isTechOpen)} className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-50">
                <span className="flex items-center gap-2 text-sm font-black text-slate-900">
                  <Database className="h-4 w-4 text-slate-500" />
                  {isVi ? 'Xem bản ghi kỹ thuật' : 'View technical record'}
                </span>
                {isTechOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
              {isTechOpen && (
                <div className="border-t border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <TechBox label={isVi ? 'Mã bản ghi' : 'Record ID'} value="REC-20260615-001" />
                  <TechBox label={isVi ? 'Thời điểm neo hồ sơ' : 'Anchor timestamp'} value="15/06/2026, 09:32" />
                  <div className="sm:col-span-2 bg-slate-50 border border-slate-200 p-3">
                    <p className="text-[10px] font-extrabold text-slate-400 uppercase">{isVi ? 'Dấu vân tay hồ sơ đã công bố' : 'Published record fingerprint'}</p>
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
            <p className="text-sm text-slate-500 max-w-md mx-auto">{isVi ? 'GreenChain Market hiện chỉ mở hồ sơ QR chi tiết cho sản phẩm thí điểm Xoài Cát Chu Đồng Tháp.' : 'GreenChain Market currently opens the full QR evidence profile only for the Dong Thap Mango pilot product.'}</p>
            <button onClick={onBack} className="bg-[#064E3B] text-white px-5 py-2.5 text-xs font-black uppercase">{isVi ? 'Quay lại' : 'Back'}</button>
          </div>
        )}
      </div>
    </div>
  );
}

function TechBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-slate-50 border border-slate-200 p-3">
      <p className="text-[10px] font-extrabold text-slate-400 uppercase">{label}</p>
      <p className="record-code font-bold text-slate-900 mt-1">{value}</p>
    </div>
  );
}
