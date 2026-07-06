import React, { useState } from 'react';
import { Activity, Hammer, History, PlusCircle, ShieldCheck, UserCheck } from 'lucide-react';
import { AuditLog, Product } from '../types';
import { SUPPLIERS } from '../data';
import { productName } from '../lib/productCopy';

interface GovernanceConsoleProps {
  products: Product[];
  auditLogs: AuditLog[];
  onAddAuditLog: (log: Omit<AuditLog, 'id' | 'date' | 'hash'>) => void;
  onUpdateProductStatus: (productId: string, status: 'No changes' | 'Corrected' | 'Under Review') => void;
}

const eventLabel: Record<string, string> = {
  all: 'Tất cả nhật ký',
  'Claim Created': 'Tạo tuyên bố',
  'Evidence Updated': 'Cập nhật bằng chứng',
  'Dispute Filed': 'Gửi khiếu nại',
  'Correction Logged': 'Ghi nhận chỉnh sửa',
  'Status Changed': 'Đổi trạng thái',
};

const tierLabel: Record<string, string> = {
  Elite: 'Rất tốt',
  Standard: 'Tiêu chuẩn',
  Basic: 'Cơ bản',
  Provisional: 'Tạm duyệt',
};

const productNameByRaw: Record<string, string> = {
  'Free-Range Herbal Eggs': 'Trứng gà thả vườn ăn thảo mộc',
  'Đà Lạt Sweet Strawberries': 'Dâu tây ngọt Đà Lạt',
  'Đồng Tháp Cat Chu Mangoes': 'Xoài Cát Chu Đồng Tháp',
  'Organic Fragrant Brown Rice Pack': 'Gạo lứt thơm hữu cơ',
};

function displayLogProductName(name: string) {
  return productNameByRaw[name] || name;
}

function displayActor(actor: string) {
  return actor
    .replace('Independent Lead Auditor', 'Kiểm toán viên độc lập')
    .replace('Citizen Auditor', 'Người mua báo cáo')
    .replace('Anonymized', 'ẩn danh')
    .replace('Supplier Manager', 'Quản lý nhà cung cấp')
    .replace('Platform Admin', 'Quản trị viên nền tảng');
}

function displayLogDescription(log: AuditLog) {
  const product = displayLogProductName(log.productName);
  if (log.type === 'Dispute Filed') {
    return `Có khiếu nại về hồ sơ của ${product}. Lô hàng được chuyển sang trạng thái cần rà soát để đối chiếu tuyên bố, bằng chứng và bên chịu trách nhiệm.`;
  }
  if (log.type === 'Correction Logged') {
    return `Đã ghi nhận chỉnh sửa cho ${product}. Giá trị cũ vẫn được giữ trong lịch sử để đảm bảo trách nhiệm giải trình.`;
  }
  if (log.type === 'Evidence Updated') {
    return `Đã cập nhật bằng chứng cho ${product}. Hồ sơ mới cần được đối chiếu với tuyên bố đang hiển thị cho người mua.`;
  }
  if (log.type === 'Claim Created') {
    return `Đã tạo tuyên bố mới cho ${product} và gắn vào hồ sơ trách nhiệm của nền tảng.`;
  }
  return log.description;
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
  auditLogs,
  onAddAuditLog,
  onUpdateProductStatus,
}: GovernanceConsoleProps) {
  const [logFilter, setLogFilter] = useState<string>('all');
  const [selectedProductId, setSelectedProductId] = useState<string>(products[0]?.id || '');
  const [newLogType, setNewLogType] = useState<AuditLog['type']>('Correction Logged');
  const [newLogDesc, setNewLogDesc] = useState('');
  const [newLogActor, setNewLogActor] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const activeProduct = products.find((p) => p.id === selectedProductId);
  const filteredLogs = logFilter === 'all' ? auditLogs : auditLogs.filter((log) => log.type === logFilter);

  const handleCreateLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogDesc.trim() || !newLogActor.trim() || !activeProduct) return;

    onAddAuditLog({
      productId: activeProduct.id,
      productName: activeProduct.name,
      type: newLogType,
      description: newLogDesc,
      actor: newLogActor,
    });

    if (newLogType === 'Dispute Filed') onUpdateProductStatus(activeProduct.id, 'Under Review');
    if (newLogType === 'Correction Logged') onUpdateProductStatus(activeProduct.id, 'Corrected');
    if (newLogType === 'Evidence Updated') onUpdateProductStatus(activeProduct.id, 'No changes');

    setSuccessMsg('Đã thêm nhật ký quản trị vào hồ sơ.');
    setNewLogDesc('');
    setNewLogActor('');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-in">
      <section className="bg-[#064E3B] text-white p-6 sm:p-8 rounded-lg shadow-lg">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16A34A]/20 border border-emerald-500/20 text-emerald-200 text-xs font-bold">
            <Activity className="h-3 w-3 animate-pulse" />
            <span>Hồ sơ trách nhiệm nền tảng</span>
          </div>
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Bảng quản trị toàn vẹn và khiếu nại</h2>
          <p className="text-sm text-emerald-100/90 leading-relaxed">
            Khu vực dành cho quản trị viên, nhà cung cấp và đơn vị rà soát: xem lịch sử hồ sơ, ghi nhận chỉnh sửa, tiếp nhận khiếu nại và làm rõ bên chịu trách nhiệm.
          </p>
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
          <span className="text-gray-400 text-xs block font-bold uppercase">Bản ghi mô phỏng</span>
          <span className="text-3xl font-black text-gray-900 mt-1 block">#{184900 + auditLogs.length}</span>
          <span className="text-[10px] text-emerald-600 font-bold block mt-1">Đã đồng bộ và chốt hồ sơ</span>
        </div>
        <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
          <span className="text-gray-400 text-xs block font-bold uppercase">Đang rà soát</span>
          <span className="text-3xl font-black text-[#E11D48] mt-1 block">
            {products.filter((p) => p.integrityStatus === 'Under Review').length} sản phẩm
          </span>
          <span className="text-[10px] text-gray-500 block mt-1">Được chuyển vào quy trình kiểm tra</span>
        </div>
        <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
          <span className="text-gray-400 text-xs block font-bold uppercase">Tỷ lệ có bằng chứng</span>
          <span className="text-3xl font-black text-emerald-800 mt-1 block">88.5%</span>
          <span className="text-[10px] text-emerald-600 font-bold block mt-1">Tỷ lệ hồ sơ có Level 1 & 2</span>
        </div>
        <div className="bg-white p-5 rounded-lg border border-gray-100 shadow-sm">
          <span className="text-gray-400 text-xs block font-bold uppercase">Quy trình quản trị</span>
          <span className="text-3xl font-black text-amber-600 mt-1 block">v3.4-G</span>
          <span className="text-[10px] text-gray-500 block mt-1">Cơ chế xử lý chỉnh sửa và khiếu nại</span>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-white rounded-lg border border-gray-100 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
            <div>
              <h3 className="font-extrabold text-lg text-gray-900 flex items-center gap-1.5">
                <History className="h-5 w-5 text-[#16A34A]" />
                <span>Nhật ký trách nhiệm GreenChain</span>
              </h3>
              <p className="text-xs text-gray-500">Lịch sử theo thời gian của tuyên bố, cập nhật bằng chứng, khiếu nại và chỉnh sửa.</p>
            </div>
            <div className="flex flex-wrap gap-1">
              {['all', 'Claim Created', 'Evidence Updated', 'Dispute Filed', 'Correction Logged'].map((type) => (
                <button
                  key={type}
                  onClick={() => setLogFilter(type)}
                  className={`px-2.5 py-1 text-[10px] font-bold rounded-md border transition-colors ${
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
                <div key={log.id} className="relative flex gap-4 items-start">
                  {idx !== filteredLogs.length - 1 && <div className="absolute left-3 top-6 bottom-[-24px] w-0.5 bg-gray-100" />}
                  <div className={`h-6 w-6 shrink-0 rounded-full flex items-center justify-center font-bold text-[10px] z-10 ${typeColor}`}>
                    {idx + 1}
                  </div>
                  <div className="flex-1 bg-gray-50/50 p-4 rounded-lg border border-gray-100">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2 py-0.5 text-[9px] font-black uppercase rounded border ${typeColor}`}>
                          {eventLabel[log.type]}
                        </span>
                        <strong className="text-xs text-gray-900">{displayLogProductName(log.productName)}</strong>
                      </div>
                      <span className="text-[10px] text-gray-400">{log.date}</span>
                    </div>
                    <p className="text-xs text-gray-600 mt-2 leading-relaxed">{displayLogDescription(log)}</p>
                    <div className="mt-3 flex flex-wrap items-center justify-between text-[10px] text-gray-400 pt-2 border-t border-dashed border-gray-200">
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
              <Hammer className="h-4 w-4 text-amber-600" />
              <span>Cổng xử lý khiếu nại và chỉnh sửa</span>
            </h3>
            <p className="text-xs text-gray-500">
              Dùng form này để ghi nhận chỉnh sửa, cập nhật bằng chứng hoặc đánh dấu lô hàng cần rà soát. Đây là mô phỏng thao tác quản trị trên hồ sơ đang công bố.
            </p>
            <form onSubmit={handleCreateLog} className="space-y-3.5">
              <label className="block">
                <span className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Chọn sản phẩm</span>
                <select value={selectedProductId} onChange={(e) => setSelectedProductId(e.target.value)} className="w-full p-2 text-xs rounded-md border border-gray-200 bg-gray-50 font-semibold">
                  {products.map((p) => <option key={p.id} value={p.id}>{productName(p, 'vi')} ({p.supplierName})</option>)}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label>
                  <span className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Loại thao tác</span>
                  <select value={newLogType} onChange={(e) => setNewLogType(e.target.value as AuditLog['type'])} className="w-full p-2 text-xs rounded-md border border-gray-200 bg-gray-50 font-semibold">
                    <option value="Correction Logged">Ghi nhận chỉnh sửa</option>
                    <option value="Evidence Updated">Cập nhật bằng chứng</option>
                    <option value="Dispute Filed">Gửi khiếu nại</option>
                  </select>
                </label>
                <label>
                  <span className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Bên gửi</span>
                  <input required value={newLogActor} onChange={(e) => setNewLogActor(e.target.value)} placeholder="Ví dụ: Bộ phận quản trị" className="w-full p-2 text-xs rounded-md border border-gray-200 bg-white" />
                </label>
              </div>
              <label className="block">
                <span className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Nội dung ghi nhận</span>
                <textarea required value={newLogDesc} onChange={(e) => setNewLogDesc(e.target.value)} placeholder="Ví dụ: Bổ sung biên bản nhận kho cho lô xoài BATCH-MANGO-20260615-001." className="w-full p-2 text-xs rounded-md border border-gray-200 bg-white" rows={3} />
              </label>
              <button type="submit" className="w-full bg-gray-800 hover:bg-gray-900 text-white font-bold text-xs py-2.5 rounded-md flex items-center justify-center gap-1" id="auditor-submit-btn">
                <PlusCircle className="h-4 w-4" />
                <span>Thêm nhật ký quản trị</span>
              </button>
              {successMsg && <div className="p-2 bg-emerald-100 text-emerald-800 text-xs rounded-md font-bold text-center animate-fade-in">{successMsg}</div>}
            </form>
          </div>

          <div className="bg-white rounded-lg border border-gray-100 p-5 space-y-4">
            <div>
              <h3 className="font-extrabold text-sm text-gray-900 flex items-center gap-1.5">
                <UserCheck className="h-4 w-4 text-emerald-600" />
                <span>Xếp hạng trách nhiệm nhà cung cấp</span>
              </h3>
              <p className="text-[11px] text-gray-400">Dựa trên lịch sử bằng chứng, chỉnh sửa và khiếu nại.</p>
            </div>
            <div className="space-y-3.5">
              {Object.values(SUPPLIERS).map((sup) => (
                <div key={sup.id} className="p-3 bg-gray-50 rounded-lg border border-gray-100 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-gray-900 text-xs">{sup.name}</span>
                    <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      {tierLabel[sup.governanceTier] || sup.governanceTier}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-gray-500">
                    <span>Điểm trách nhiệm: <strong className="text-gray-800">{sup.reputationScore}%</strong></span>
                    <span>Khiếu nại: <strong className="text-gray-800">{sup.disputesCount}</strong></span>
                  </div>
                  <p className="text-[9px] text-gray-400 italic">Bên chịu trách nhiệm: {displayResponsibleParty(sup.responsibleParty)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200/50 space-y-2">
            <h4 className="text-xs font-bold text-amber-900 flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-amber-700" />
              <span>Lưu ý quản trị nền tảng</span>
            </h4>
            <p className="text-[11px] text-amber-800 leading-relaxed">
              GreenChain không chứng minh sự thật tuyệt đối. Hệ thống giúp người mua nhìn thấy ai đã tuyên bố, bằng chứng nào đi kèm, giới hạn của bằng chứng và lịch sử chỉnh sửa sau khi hồ sơ được công bố.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
}
