import React, { useState } from 'react';
import { History, UploadCloud } from 'lucide-react';
import { Product, ProductData, Claim, AuditLog, AuditType } from '../types';
import { SUPPLIERS } from '../data';
import { Action } from '../lib/governance';
import { Language } from '../lib/translation';
import { productName, productUnit } from '../lib/productCopy';
import MarketImage from './MarketImage';
import StatusBadge from './StatusBadge';

interface SupplierConsoleProps {
  products: Product[];
  logs: AuditLog[];
  /** Trả về false khi không có gì thay đổi. */
  onAct: (action: Action) => boolean;
  language?: Language;
}

/** Bản chạy thử chỉ có một vai nhà cung cấp. Người này chỉ thấy và sửa được lô của mình. */
const ME = SUPPLIERS.s1;
const ACTOR = 'Quản lý lô, Green Farm';

const eventLabel: Record<AuditType, string> = {
  'Claim Created': 'Đã tạo tuyên bố',
  'Evidence Updated': 'Đã cập nhật bằng chứng',
  'Dispute Filed': 'Có khiếu nại',
  'Correction Logged': 'Đã ghi nhận chỉnh sửa',
  'Complaint Dismissed': 'Khiếu nại không đúng',
  'Commercial Updated': 'Đã sửa giá hoặc tồn kho',
};

const localFallbackName: Record<string, string> = {
  'Organic Morning Spinach (Rau Muống)': 'Rau muống hữu cơ buổi sáng',
  'ORGANIC MORNING SPINACH (RAU MUỐNG)': 'Rau muống hữu cơ buổi sáng',
  'Free-Range Herbal Eggs': 'Trứng gà thả vườn ăn thảo mộc',
  'FREE-RANGE HERBAL EGGS': 'Trứng gà thả vườn ăn thảo mộc',
  'Organic Fragrant Brown Rice Pack': 'Gạo lứt thơm hữu cơ',
  'ORGANIC FRAGRANT BROWN RICE PACK': 'Gạo lứt thơm hữu cơ',
  'Chilled Sea Bass Fillet': 'Phi lê cá chẽm ướp lạnh',
  'CHILLED SEA BASS FILLET': 'Phi lê cá chẽm ướp lạnh',
  'Natural Highland Oyster Mushrooms': 'Nấm bào ngư cao nguyên',
  'NATURAL HIGHLAND OYSTER MUSHROOMS': 'Nấm bào ngư cao nguyên',
  'Artisan Fresh Đà Lạt Goat Cheese': 'Phô mai dê tươi Đà Lạt',
  'ARTISAN FRESH ĐÀ LẠT GOAT CHEESE': 'Phô mai dê tươi Đà Lạt',
};

function displayProductName(product: Product) {
  return localFallbackName[product.name] || productName(product, 'vi');
}

export default function SupplierConsole({
  products,
  logs,
  onAct,
  language = 'vi',
}: SupplierConsoleProps) {
  const isVi = language === 'vi';
  const mine = products.filter((p) => p.supplierId === ME.id);
  const myLogs = logs.filter((log) => mine.some((p) => p.id === log.productId));
  const [activeSubTab, setActiveSubTab] = useState<'create' | 'manage' | 'ledger'>('manage');
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState(45000);
  const [newUnit, setNewUnit] = useState('kg');
  const [newCategory, setNewCategory] = useState('viet-fruits');
  const [newStock, setNewStock] = useState(100);
  const [newProvince, setNewProvince] = useState('Đồng Tháp');
  const [newDescription, setNewDescription] = useState('');
  const [newIsOrganic, setNewIsOrganic] = useState(false);
  const [claimTitle, setClaimTitle] = useState('Không dùng chất ép chín hóa học');
  const [claimDesc, setClaimDesc] = useState('Lô hàng được khai báo là chín tự nhiên trên cây, không dùng hormone ép chín.');
  const [claimStage, setClaimStage] = useState('harvest');
  const [evidenceType, setEvidenceType] = useState<Claim['evidence']['type']>('Third-Party Lab Test');
  const [evidenceLevel, setEvidenceLevel] = useState<1 | 2 | 3 | 4>(4);
  const [evidenceAssurance, setEvidenceAssurance] = useState('Biên bản kiểm tra nội bộ #GF-2026-0615');
  const [claimEvidenceFit, setClaimEvidenceFit] = useState<Claim['claimEvidenceFit']>('Strong');
  const [claimLimitations, setClaimLimitations] = useState('Bằng chứng hỗ trợ tuyên bố lô hàng, nhưng không chứng minh sản phẩm hữu cơ.');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editPrice, setEditPrice] = useState(0);
  const [editStock, setEditStock] = useState(0);
  const [correctionReason, setCorrectionReason] = useState('');
  const [message, setMessage] = useState('');

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const initialClaim: Claim = {
      id: `c_mock_${Date.now()}`,
      title: claimTitle,
      description: claimDesc,
      evidence: {
        type: evidenceType,
        level: evidenceLevel,
        assurance: evidenceAssurance,
        documentUrl: `GC-REG-MOCK-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toISOString().split('T')[0],
      },
      claimEvidenceFit,
      fitAnalysis: 'Nhà cung cấp đã đính kèm hồ sơ cho tuyên bố này trong quy trình công bố lô hàng.',
      limitations: claimLimitations,
    };

    const newProductObj: ProductData = {
      id: `p_mock_${Date.now()}`,
      name: newName,
      price: newPrice,
      unit: newUnit,
      category: newCategory,
      stock: newStock,
      rating: 5,
      reviewCount: 0,
      supplierId: ME.id,
      supplierName: ME.name,
      image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=600&q=80',
      description: newDescription || 'Nông sản địa phương được đăng từ khu nhà cung cấp, có hồ sơ theo lô.',
      evidenceCoverage: evidenceLevel <= 2 ? 'Highest' : evidenceLevel === 3 ? 'Medium' : 'Basic',
      originProvince: newProvince,
      isOrganic: newIsOrganic,
      hasPromo: false,
      claims: [initialClaim],
      storageAdvice: 'Bảo quản nơi mát, tránh va đập mạnh.',
      nutritionNotes: 'Nguồn vi chất tự nhiên từ nông sản tươi.',
      relatedProductIds: [],
    };

    onAct({
      type: 'publish-lot',
      product: newProductObj,
      note: `Đăng lô hàng ${newProductObj.name} kèm tuyên bố: ${claimTitle}.`,
      actor: ACTOR,
    });

    setNewName('');
    setNewDescription('');
    setNewIsOrganic(false);
    setActiveSubTab('manage');
    setMessage(isVi ? 'Đã đăng lô hàng và ghi vào nhật ký.' : 'Batch published and logged.');
  };

  const handleStartCorrection = (prod: Product) => {
    setEditingProduct(prod);
    setEditPrice(prod.price);
    setEditStock(prod.stock);
    setCorrectionReason('');
    setMessage('');
  };

  const handleSaveCorrection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !correctionReason.trim()) return;
    const saved = onAct({
      type: 'update-commercial', productId: editingProduct.id, supplierId: ME.id,
      price: editPrice, stock: editStock, note: correctionReason, actor: ACTOR,
    });
    if (!saved) {
      setMessage(isVi ? 'Chưa lưu: giá và tồn kho chưa đổi, hoặc số nhập không hợp lệ.' : 'Not saved: price and stock are unchanged or not valid.');
      return;
    }
    setEditingProduct(null);
    setMessage(isVi ? 'Đã lưu. Giá trị cũ và lý do nằm trong nhật ký, người mua xem được trên hồ sơ lô.' : 'Saved. The old value and the reason are in the log.');
  };

  return (
    <div className="bg-gray-50 min-h-screen py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-[#064E3B] text-white rounded-lg p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-emerald-950 shadow-md">
          <div className="space-y-1">
            <span className="bg-emerald-800 text-emerald-200 text-xs font-black px-2.5 py-1 rounded w-fit block">
              Khu nhà cung cấp
            </span>
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">
              Đăng lô hàng và quản lý bằng chứng
            </h1>
            <p className="text-xs text-emerald-100 max-w-3xl">
              Dành cho hợp tác xã và nhà cung cấp: đăng sản phẩm mới, đính kèm hồ sơ, cập nhật tồn kho và ghi nhận chỉnh sửa minh bạch cho người mua.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              ['manage', 'Quản lý lô hàng'],
              ['create', 'Đăng lô mới'],
              ['ledger', 'Nhật ký hồ sơ'],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveSubTab(key as typeof activeSubTab)}
                className={`px-4 py-2 text-xs font-black rounded-md transition-all ${
                  activeSubTab === key ? 'bg-[#F4B400] text-[#064E3B]' : 'bg-emerald-900/60 text-emerald-100 hover:bg-emerald-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-6 text-sm text-gray-700">
          Bạn đang xem với vai <strong>{ME.name}</strong>, {ME.location}. Khiếu nại do quản trị đóng, sửa giá hay tồn kho không làm đổi trạng thái hồ sơ.
        </p>
        <div role="status">
          {message && <p key={message} className="animate-rise mb-6 border border-emerald-200 bg-emerald-50 p-3 text-sm font-bold text-emerald-900">{message}</p>}
        </div>

        {activeSubTab === 'manage' && (
          <div className="space-y-6">
            {editingProduct ? (
              <form onSubmit={handleSaveCorrection} className="bg-white border-2 border-amber-500 rounded-lg p-6 sm:p-8 space-y-6 max-w-2xl mx-auto shadow-md">
                <div className="border-b border-gray-100 pb-4">
                  <span className="bg-amber-100 text-amber-900 text-xs font-black px-2.5 py-1 rounded">Ghi nhận chỉnh sửa</span>
                  <h3 className="text-lg font-black text-gray-900 mt-2">Sửa giá và tồn kho: {displayProductName(editingProduct)}</h3>
                  <p className="text-xs text-gray-600 mt-1">Mọi thay đổi sau khi công bố đều được lưu vào lịch sử để người mua đối chiếu.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-gray-700">
                  <label className="space-y-1.5">
                    <span className="text-xs font-black text-gray-600">Đơn giá hiện tại (đ)</span>
                    <input type="number" required value={editPrice} onChange={(e) => setEditPrice(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 bg-gray-50 rounded-md focus:outline-none" />
                  </label>
                  <label className="space-y-1.5">
                    <span className="text-xs font-black text-gray-600">Tồn kho hiện tại</span>
                    <input type="number" required value={editStock} onChange={(e) => setEditStock(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 bg-gray-50 rounded-md focus:outline-none" />
                  </label>
                  <label className="sm:col-span-2 space-y-1.5">
                    <span className="text-xs font-black text-amber-800">Lý do chỉnh sửa</span>
                    <textarea required placeholder="Ví dụ: nhập nhầm giá, cập nhật theo biên bản kho..." value={correctionReason} onChange={(e) => setCorrectionReason(e.target.value)} className="w-full p-2.5 border border-amber-300 bg-amber-50/20 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[80px]" />
                  </label>
                </div>
                <div className="flex gap-3 justify-end pt-4 border-t border-gray-100">
                  <button type="button" onClick={() => { setEditingProduct(null); setMessage(''); }} className="px-4 py-2.5 border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-md text-xs font-black ">Hủy</button>
                  <button type="submit" className="px-5 py-2.5 bg-amber-700 hover:bg-amber-800 text-white rounded-md text-xs font-black ">Lưu và ghi nhật ký</button>
                </div>
              </form>
            ) : (
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <h2 className="mb-6 border-b border-gray-100 pb-4 text-sm font-black text-gray-900">Lô hàng của {ME.name} ({mine.length})</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mine.map((prod) => (
                    <div key={prod.id} className="border border-gray-200 rounded-lg p-4 flex gap-4 bg-gray-50/50">
                      <MarketImage src={prod.image} alt={displayProductName(prod)} fallbackLabel="SP" className="h-16 w-16 rounded-md object-cover shrink-0 border" tone="produce" />
                      <div className="flex-1 min-w-0 space-y-1">
                        <StatusBadge status={prod.integrityStatus} />
                        <h3 className="font-bold text-sm text-gray-950 truncate leading-tight mt-1">{displayProductName(prod)}</h3>
                        <p className="text-xs text-gray-600">Tồn kho: {prod.stock} {productUnit(prod, 'vi')}. Giá: {prod.price.toLocaleString('vi-VN')}đ</p>
                        <div className="flex gap-2 pt-2">
                          <button type="button" onClick={() => handleStartCorrection(prod)} className="bg-amber-700 hover:bg-amber-800 text-white font-black text-xs px-3 py-1.5 rounded-md flex items-center gap-1">
                            <History className="h-3 w-3" />
                            Sửa giá, tồn kho
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeSubTab === 'create' && (
          <form onSubmit={handleCreateProduct} className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 shadow-sm space-y-8 max-w-4xl mx-auto">
            <section className="space-y-4">
              <h2 className="text-sm font-black text-gray-900 pb-3 border-b border-gray-100"><span className="text-[#15803D]">A.</span> Thông tin thương mại và vùng trồng</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-gray-700">
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Tên sản phẩm</span><input required placeholder="Ví dụ: Xoài Cát Chu Đồng Tháp" value={newName} onChange={(e) => setNewName(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Giá (đ)</span><input type="number" required value={newPrice} onChange={(e) => setNewPrice(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Đơn vị bán</span><input required placeholder="kg, hộp, bó..." value={newUnit} onChange={(e) => setNewUnit(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Nhóm hàng</span><select value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none text-xs font-bold"><option value="viet-fruits">Trái cây Việt</option><option value="fresh-fruits">Trái cây tươi</option><option value="vegetables">Rau và nấm</option><option value="organic">Thực phẩm hữu cơ</option><option value="meats">Thịt và hải sản</option></select></label>
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Tồn kho ban đầu</span><input type="number" required value={newStock} onChange={(e) => setNewStock(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Tỉnh / vùng trồng</span><input required value={newProvince} onChange={(e) => setNewProvince(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="sm:col-span-3 space-y-1.5"><span className="text-xs font-black text-gray-600">Mô tả sản phẩm</span><textarea placeholder="Mô tả hương vị, thời điểm thu hoạch, cách bảo quản..." value={newDescription} onChange={(e) => setNewDescription(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none min-h-[70px]" /></label>
                <label className="sm:col-span-3 flex items-center gap-2 cursor-pointer select-none font-bold"><input type="checkbox" checked={newIsOrganic} onChange={(e) => setNewIsOrganic(e.target.checked)} className="rounded text-[#064E3B] focus:ring-[#064E3B]" /><span>Có tuyên bố hữu cơ đi kèm?</span></label>
              </div>
            </section>

            <section className="space-y-4 pt-4 border-t border-gray-100">
              <h2 className="text-sm font-black text-gray-900 pb-3 border-b border-gray-100"><span className="text-[#15803D]">B.</span> Tuyên bố và bằng chứng của lô hàng</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-gray-700">
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Tên tuyên bố</span><input required value={claimTitle} onChange={(e) => setClaimTitle(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Nội dung tuyên bố</span><input required value={claimDesc} onChange={(e) => setClaimDesc(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Công đoạn</span><select value={claimStage} onChange={(e) => setClaimStage(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none text-xs font-bold"><option value="registration">Đăng ký lô</option><option value="harvest">Thu hoạch</option><option value="inspection">Kiểm nghiệm</option><option value="transportation">Vận chuyển</option><option value="delivery">Giao nhận</option></select></label>
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Loại bằng chứng</span><select value={evidenceType} onChange={(e) => setEvidenceType(e.target.value as Claim['evidence']['type'])} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none text-xs font-bold"><option value="Government Certificate">Giấy chứng nhận nhà nước</option><option value="Third-Party Lab Test">Kiểm nghiệm bên thứ ba</option><option value="Soil/Water Sample">Mẫu đất / nước</option><option value="Geotagged Photo/Video">Ảnh / video có siêu dữ liệu</option><option value="Supplier Self-Declaration">Nhà cung cấp tự khai báo</option></select></label>
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Cấp bằng chứng</span><select value={evidenceLevel} onChange={(e) => setEvidenceLevel(Number(e.target.value) as 1 | 2 | 3 | 4)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none text-xs font-bold"><option value={1}>Level 1 — Bằng chứng chung</option><option value={2}>Level 2 — Bằng chứng cấp nhà cung cấp/vùng trồng</option><option value={3}>Level 3 — Bằng chứng cấp sản phẩm</option><option value={4}>Level 4 — Bằng chứng cấp lô/sự kiện</option></select></label>
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Mức bảo đảm bằng chứng</span><input required value={evidenceAssurance} onChange={(e) => setEvidenceAssurance(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Độ khớp tuyên bố - bằng chứng</span><select value={claimEvidenceFit} onChange={(e) => setClaimEvidenceFit(e.target.value as Claim['claimEvidenceFit'])} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none text-xs font-bold"><option value="Strong">Khớp mạnh</option><option value="Partial">Khớp một phần</option><option value="Weak">Khớp yếu</option><option value="Not relevant">Không liên quan</option></select></label>
                <label className="space-y-1.5"><span className="text-xs font-black text-gray-600">Giới hạn của bằng chứng</span><input value={claimLimitations} onChange={(e) => setClaimLimitations(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <div className="sm:col-span-2 border-2 border-dashed border-gray-200 hover:border-emerald-700 bg-gray-50/50 rounded-lg p-6 text-center space-y-2 cursor-pointer transition-colors mt-2">
                  <UploadCloud className="h-8 w-8 text-gray-600 mx-auto" />
                  <p className="text-xs font-black text-gray-700">Kéo thả PDF, ảnh hoặc video bằng chứng</p>
                  <p className="text-xs text-gray-600">Khi triển khai thật, hệ thống sẽ tạo dấu vân tay nội dung cho tệp được chọn.</p>
                </div>
              </div>
            </section>

            <div className="pt-6 border-t border-gray-100 flex justify-end">
              <button type="submit" className="bg-[#064E3B] hover:bg-emerald-950 text-white font-black py-3.5 px-8 rounded-md text-xs shadow-md">Đăng lô hàng và tạo mã hồ sơ</button>
            </div>
          </form>
        )}

        {activeSubTab === 'ledger' && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm space-y-6">
            <div className="pb-4 border-b border-gray-100">
              <h3 className="text-sm font-black text-gray-900 ">Nhật ký toàn vẹn hồ sơ</h3>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">Nhật ký này mô phỏng dấu vân tay hồ sơ cho việc đăng lô, cập nhật bằng chứng và chỉnh sửa sau công bố.</p>
            </div>
            <div className="space-y-4 text-xs">
              {myLogs.map((log) => (
                <div key={log.id} className="p-4 rounded-lg border border-gray-100 bg-gray-50/60 flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded text-xs font-black bg-emerald-100 text-emerald-900 border border-emerald-200">{eventLabel[log.type]}</span>
                      <span className="text-xs text-gray-600 font-bold">{log.date}</span>
                      <span className="text-xs text-gray-600 font-bold">bởi {log.actor}</span>
                    </div>
                    <p className="font-bold text-gray-900">{log.description}</p>
                    <p className="text-xs text-gray-600 truncate font-semibold" title={log.hash}>Dấu vân tay hồ sơ: {log.hash}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
