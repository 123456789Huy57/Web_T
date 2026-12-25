import React, { useRef, useState } from 'react';
import { Activity, Hammer, History, PlusCircle, ShieldCheck, UserCheck } from 'lucide-react';
import { AuditLog, Complaint, ComplaintOutcome, Product } from '../types';
import { SUPPLIERS } from '../data';
import { productName } from '../lib/productCopy';
import { evidenceLevel } from '../lib/lotRules';
import { Action, applyAction, isSessionLog, recordStatus } from '../lib/governance';
import StatusBadge, { STATUS } from './StatusBadge';

interface GovernanceConsoleProps {
  products: Product[];
  logs: AuditLog[];
  complaints: Complaint[];
  onAct: (action: Action) => boolean;
  onOpenRecord: () => void;
}

const eventLabel: Record<string, string> = {
  all: 'Tất cả nhật ký',
  'Claim Created': 'Tạo tuyên bố',
  'Evidence Updated': 'Cập nhật bằng chứng',
  'Dispute Filed': 'Gửi khiếu nại',
  'Correction Logged': 'Ghi nhận chỉnh sửa',
  'Complaint Dismissed': 'Khiếu nại không đúng',
  'Commercial Updated': 'Sửa giá, tồn kho',
};

/** Việc quản trị làm được. Ba việc đầu đóng một khiếu nại, nên chỉ hiện khi sản phẩm có khiếu nại đang mở. */
const CLOSE: Record<ComplaintOutcome, string> = {
  corrected: 'Đóng khiếu nại: hồ sơ đã được sửa',
  evidence_added: 'Đóng khiếu nại: đã bổ sung bằng chứng',
  not_upheld: 'Đóng khiếu nại: khiếu nại không đúng',
};
const RECORD = {
  'Correction Logged': 'Ghi nhận chỉnh sửa',
  'Evidence Updated': 'Cập nhật bằng chứng',
  'Dispute Filed': 'Gửi khiếu nại',
};
type Task = ComplaintOutcome | keyof typeof RECORD;
const isOutcome = (task: Task): task is ComplaintOutcome => task in CLOSE;

const tierLabel: Record<string, string> = {
  Elite: 'Rất tốt',
  Standard: 'Tiêu chuẩn',
  Basic: 'Cơ bản',
  Provisional: 'Tạm duyệt',
};

function displayActor(actor: string) {
  return actor
    .replace('Independent Lead Auditor', 'Kiểm toán viên độc lập')
    .replace('Citizen Auditor', 'Người mua báo cáo')
    .replace('Anonymized', 'ẩn danh')
    .replace('Supplier Manager', 'Quản lý nhà cung cấp')
    .replace('Platform Admin', 'Quản trị viên nền tảng');
}

function displayResponsibleParty(party: string) {
  return party
    .replace('Co-op Leader', 'đại diện hợp tác xã')
    .replace('Chief Inspector', 'phụ trách kiểm tra')
    .replace('Greenhouse Director', 'quản lý nhà kính')
    .replace('Livestock Lead', 'phụ trách chăn nuôi')
    .replace('Mill Administrator', 'quản lý xưởng')
    .replace('Safety Auditor', 'kiểm toán an toàn');
}

export default function GovernanceConsole({
  products,
  logs,
  complaints,
  onAct,
  onOpenRecord,
}: GovernanceConsoleProps) {
  const [logFilter, setLogFilter] = useState<string>('all');
  const underReview = products.filter((p) => p.integrityStatus === 'Under Review');
  const open = complaints.filter((c) => c.state === 'open');
  // Khiếu nại mới nhất đứng đầu: chọn sẵn để xử lý.
  const [selectedProductId, setSelectedProductId] = useState<string>(() => open[0]?.productId ?? products[0]?.id ?? '');
  const [selectedComplaintId, setSelectedComplaintId] = useState<string>(() => open[0]?.id ?? '');
  const formRef = useRef<HTMLFormElement>(null);
  const [task, setTask] = useState<Task>(open.length ? 'corrected' : 'Correction Logged');
  const [note, setNote] = useState('');
  const [actor, setActor] = useState('');
  const [resolved, setResolved] = useState<string | null>(null);

  const withStrongEvidence = products.filter((p) => p.claims.some((c) => evidenceLevel(c.evidence.type) <= 2)).length;
  const strongEvidenceShare = products.length ? Math.round((withStrongEvidence / products.length) * 100) : 0;
  const activeProduct = products.find((p) => p.id === selectedProductId);
  const nameOf = (log: AuditLog) => { const p = products.find((item) => item.id === log.productId); return p ? productName(p, 'vi') : log.productName; };
  const openHere = open.filter((c) => c.productId === selectedProductId);
  const complaint = openHere.find((c) => c.id === selectedComplaintId) ?? openHere[0];
  const filteredLogs = logFilter === 'all' ? logs : logs.filter((log) => log.type === logFilter);

  const buildAction = (text: string, by: string): Action =>
    isOutcome(task) ? { type: 'resolve-complaint', complaintId: complaint?.id ?? '', outcome: task, note: text, actor: by }
      : task === 'Dispute Filed' ? { type: 'file-complaint', productId: selectedProductId, text, actor: by }
        : { type: 'log-record', productId: selectedProductId, kind: task, note: text, actor: by };
  // Chạy thử đúng quy tắc sẽ dùng khi lưu, để dòng báo trước không lệch với kết quả.
  const preview = applyAction({ products, logs, complaints }, buildAction('xem trước', 'xem trước'));
  const nextStatus = recordStatus(selectedProductId, preview);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onAct(buildAction(note, actor))) return;
    setResolved(selectedProductId);
    setNote('');
    setActor('');
    setTask(preview.complaints.some((c) => c.productId === selectedProductId && c.state === 'open') ? 'corrected' : 'Correction Logged');
  };

  const chooseProduct = (id: string, complaintId?: string) => {
    const first = open.find((c) => c.productId === id);
    setSelectedProductId(id);
    setSelectedComplaintId(complaintId ?? first?.id ?? '');
    setTask(first ? 'corrected' : 'Correction Logged');
    setResolved(null);
  };
  const pick = (c: Complaint) => {
    chooseProduct(c.productId, c.id);
    formRef.current?.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    formRef.current?.querySelector<HTMLElement>('input')?.focus({ preventScroll: true });
  };
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 space-y-6 sm:py-8 sm:space-y-8">
      <section className="bg-[#064E3B] text-white p-6 sm:p-8 rounded-lg shadow-lg">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16A34A]/20 border border-emerald-500/20 text-emerald-200 text-xs font-bold">
            <Activity className="h-3 w-3" />
            <span>Hồ sơ trách nhiệm nền tảng</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Bảng quản trị toàn vẹn và khiếu nại</h1>
          <p className="text-sm text-emerald-100/90 leading-relaxed">
            Khu vực dành cho quản trị viên, nhà cung cấp và đơn vị rà soát: xem lịch sử hồ sơ, ghi nhận chỉnh sửa, tiếp nhận khiếu nại và làm rõ bên chịu trách nhiệm.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
          <span className="text-gray-600 text-xs block font-bold ">Bản ghi nhật ký</span>
          <span className="text-3xl font-black text-gray-900 mt-1 block">{logs.length}</span>
          <span className="text-xs text-emerald-700 font-bold block mt-1">Dữ liệu mô phỏng trong phiên này</span>
        </div>
        <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
          <span className="text-gray-600 text-xs block font-bold ">Đang rà soát</span>
          <span className="text-3xl font-black text-[#BE123C] mt-1 block">
            {underReview.length} sản phẩm
          </span>
          <span className="text-xs text-gray-600 block mt-1">{open.length} khiếu nại đang mở</span>
        </div>
        <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
          <span className="text-gray-600 text-xs block font-bold ">Tỷ lệ có bằng chứng</span>
          <span className="text-3xl font-black text-emerald-800 mt-1 block">{strongEvidenceShare}%</span>
          <span className="text-xs text-emerald-700 font-bold block mt-1">{withStrongEvidence}/{products.length} sản phẩm có bằng chứng cấp 1 hoặc 2</span>
        </div>
      </section>

      <section aria-labelledby="review-title" className="border border-gray-200 bg-white">
        <h2 id="review-title" className="px-5 pt-4 text-lg font-extrabold text-gray-900">Khiếu nại đang mở</h2>
        {open.length === 0 ? (
          <p className="px-5 pb-5 pt-2 text-sm text-gray-600">Không còn khiếu nại nào đang mở.</p>
        ) : (
          <ul className="mt-3 divide-y divide-gray-200 border-t border-gray-200">
            {open.map((c) => {
              const p = products.find((item) => item.id === c.productId);
              if (!p) return null;
              return (
                <li key={c.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-gray-900">{productName(p, 'vi')} <span className="font-medium text-gray-600">({p.supplierName})</span></p>
                    <p className="mt-0.5 break-words text-sm text-gray-600">{c.stage ? `${c.stage}: ${c.text}` : c.text}</p>
                    <p className="mt-0.5 text-sm text-gray-600">{c.filedBy}, {c.filedAt}</p>
                  </div>
                  <StatusBadge status={p.integrityStatus} />
                  <button onClick={() => pick(c)} aria-label={`Xử lý khiếu nại về ${productName(p, 'vi')}`} className="min-h-11 shrink-0 bg-[#064E3B] px-5 text-sm font-bold text-white hover:bg-emerald-950">Xử lý</button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-white rounded-lg border border-gray-100 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <h3 className="font-extrabold text-lg text-gray-900 flex items-center gap-1.5">
                <History className="h-5 w-5 text-[#15803D]" />
                <span>Nhật ký trách nhiệm GreenChain</span>
              </h3>
              <p className="text-xs text-gray-600">Lịch sử theo thời gian của tuyên bố, cập nhật bằng chứng, khiếu nại và chỉnh sửa.</p>
            </div>
            <div className="flex flex-wrap gap-1">
              {['all', 'Claim Created', 'Evidence Updated', 'Dispute Filed', 'Correction Logged', 'Commercial Updated'].map((type) => (
                <button
                  key={type}
                  onClick={() => setLogFilter(type)}
                  className={`px-2.5 py-1 text-xs font-bold rounded-md border transition-colors ${
                    logFilter === type ? 'bg-gray-800 text-white border-gray-800' : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {eventLabel[type]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredLogs.map((log, idx) => {
              const typeColor =
                log.type === 'Dispute Filed'
                  ? 'bg-rose-50 border-rose-200 text-rose-800'
                  : log.type === 'Correction Logged'
                    ? 'bg-amber-50 border-amber-200 text-amber-800'
                    : log.type === 'Evidence Updated'
                      ? 'bg-blue-50 border-blue-200 text-blue-800'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-800';

              return (
                <div key={log.id} className={`relative flex items-start gap-4 ${isSessionLog(log) ? 'animate-rise' : ''}`}>
                  {idx !== filteredLogs.length - 1 && <div className="absolute left-3 top-6 bottom-[-24px] w-0.5 bg-gray-100" />}
                  <div className={`h-6 w-6 shrink-0 rounded-full flex items-center justify-center font-bold text-xs z-10 ${typeColor}`}>
                    {filteredLogs.length - idx}
                  </div>
                  <div className="flex-1 bg-gray-50/50 p-4 rounded-lg border border-gray-100">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2 py-0.5 text-xs font-black rounded border ${typeColor}`}>
                          {eventLabel[log.type]}
                        </span>
                        <strong className="text-xs text-gray-900">{nameOf(log)}</strong>
                      </div>
                      <span className="text-xs text-gray-600">{log.date}</span>
                    </div>
                    <p className="mt-2 break-words text-sm leading-relaxed text-gray-700">{log.description}</p>
                    {log.change && <p className="animate-status mt-2 text-sm text-gray-700">Trạng thái chuyển từ <strong>{STATUS[log.change.from].vi}</strong> thành <strong>{STATUS[log.change.to].vi}</strong>.</p>}
                    <div className="mt-3 flex flex-wrap items-center justify-between text-xs text-gray-600 pt-2 border-t border-dashed border-gray-200">
                      <span>Người ghi nhận: <strong className="text-gray-700">{displayActor(log.actor)}</strong></span>
                      <span className="bg-white px-1.5 py-0.5 rounded border border-gray-200">record:{log.hash.slice(0, 16)}...</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-lg border border-gray-100 p-5 space-y-4">
            <h3 className="font-extrabold text-sm text-gray-900 flex items-center gap-1.5">
              <Hammer className="h-4 w-4 text-amber-800" />
              <span>Cổng xử lý khiếu nại và chỉnh sửa</span>
            </h3>
            <p className="text-xs text-gray-600">
              Chỉ quản trị đóng được khiếu nại, và phải chọn kết quả kèm lý do. Nhà cung cấp không tự đóng được. Dữ liệu mô phỏng.
            </p>
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-3.5">
              <label className="block">
                <span className="block text-xs font-bold text-gray-600 mb-1">Chọn sản phẩm</span>
                <select value={selectedProductId} onChange={(e) => chooseProduct(e.target.value)} className="w-full p-2 text-xs rounded-md border border-gray-200 bg-gray-50 font-semibold">
                  {products.map((p) => <option key={p.id} value={p.id}>{productName(p, 'vi')} ({p.supplierName})</option>)}
                </select>
              </label>
              {isOutcome(task) && openHere.length > 1 && (
                <label className="block">
                  <span className="block text-xs font-bold text-gray-600 mb-1">Khiếu nại cần đóng</span>
                  <select value={complaint?.id} onChange={(e) => setSelectedComplaintId(e.target.value)} className="w-full p-2 text-xs rounded-md border border-gray-200 bg-gray-50 font-semibold">
                    {openHere.map((c) => <option key={c.id} value={c.id}>{c.filedAt}: {c.text.slice(0, 60)}</option>)}
                  </select>
                </label>
              )}
              <label className="block">
                <span className="block text-xs font-bold text-gray-600 mb-1">Loại thao tác</span>
                <select value={task} onChange={(e) => { setTask(e.target.value as Task); setResolved(null); }} className="w-full p-2 text-xs rounded-md border border-gray-200 bg-gray-50 font-semibold">
                  {openHere.length > 0 && Object.entries(CLOSE).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                  {Object.entries(RECORD).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="block text-xs font-bold text-gray-600 mb-1">Người ghi</span>
                <input required value={actor} onChange={(e) => setActor(e.target.value)} placeholder="Ví dụ: Bộ phận quản trị" className="w-full p-2 text-xs rounded-md border border-gray-200 bg-white" />
              </label>
              <label className="block">
                <span className="block text-xs font-bold text-gray-600 mb-1">Nội dung ghi nhận</span>
                <textarea required value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ví dụ: Bổ sung biên bản nhận kho cho lô xoài BATCH-MANGO-20260615-001." className="w-full p-2 text-xs rounded-md border border-gray-200 bg-white" rows={3} />
              </label>
              {activeProduct && (
                <p className="text-sm text-gray-700">
                  {activeProduct.integrityStatus === nextStatus
                    ? <>Trạng thái giữ nguyên: <strong>{STATUS[nextStatus].vi}</strong>.</>
                    : <>Trạng thái sẽ chuyển từ <strong>{STATUS[activeProduct.integrityStatus].vi}</strong> thành <strong>{STATUS[nextStatus].vi}</strong>.</>}
                </p>
              )}
              <button type="submit" className="w-full bg-gray-800 hover:bg-gray-900 text-white font-bold text-xs py-2.5 rounded-md flex items-center justify-center gap-1" id="auditor-submit-btn">
                <PlusCircle className="h-4 w-4" />
                <span>{isOutcome(task) ? 'Đóng khiếu nại' : 'Thêm nhật ký'}</span>
              </button>
              <div role="status">
                {resolved && (
                  <div className="animate-rise space-y-2 border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
                    <p className="font-bold">Đã ghi vào nhật ký.</p>
                    {resolved === 'p1' && (
                      <button type="button" onClick={onOpenRecord} className="min-h-11 font-bold underline underline-offset-4">Xem lại hồ sơ như người mua</button>
                    )}
                  </div>
                )}
              </div>
            </form>
          </div>

          <div className="bg-white rounded-lg border border-gray-100 p-5 space-y-4">
            <div>
              <h3 className="font-extrabold text-sm text-gray-900 flex items-center gap-1.5">
                <UserCheck className="h-4 w-4 text-emerald-700" />
                <span>Xếp hạng trách nhiệm nhà cung cấp</span>
              </h3>
              <p className="text-xs text-gray-600">Dựa trên lịch sử bằng chứng, chỉnh sửa và khiếu nại.</p>
            </div>
            <div className="space-y-3.5">
              {Object.values(SUPPLIERS).map((sup) => (
                <div key={sup.id} className="p-3 bg-gray-50 rounded-lg border border-gray-100 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900 text-xs">{sup.name}</span>
                    <span className="text-xs font-black px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      {tierLabel[sup.governanceTier] || sup.governanceTier}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-gray-600">
                    <span>Điểm trách nhiệm: <strong className="text-gray-800">{sup.reputationScore}%</strong></span>
                    <span>Khiếu nại đang mở: <strong className="text-gray-800">{open.filter((c) => products.find((p) => p.id === c.productId)?.supplierId === sup.id).length}</strong></span>
                  </div>
                  <p className="text-xs text-gray-600 ">Bên chịu trách nhiệm: {displayResponsibleParty(sup.responsibleParty)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200/50 space-y-2">
            <h4 className="text-xs font-bold text-amber-900 flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-amber-700" />
              <span>Lưu ý quản trị nền tảng</span>
            </h4>
            <p className="text-xs text-amber-800 leading-relaxed">
              GreenChain không chứng minh sự thật tuyệt đối. Hệ thống giúp người mua nhìn thấy ai đã tuyên bố, bằng chứng nào đi kèm, giới hạn của bằng chứng và lịch sử chỉnh sửa sau khi hồ sơ được công bố.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}
