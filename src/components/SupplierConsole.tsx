import React, { useState } from 'react';
import { History, Lock, UploadCloud } from 'lucide-react';
import { Product, Claim, AuditLog } from '../types';
import { Language } from '../lib/translation';
import { productName, productUnit } from '../lib/productCopy';
import MarketImage from './MarketImage';

interface SupplierConsoleProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  auditLogs: AuditLog[];
  onAddAuditLog: (log: AuditLog) => void;
  language?: Language;
}

const eventLabel: Record<AuditLog['type'], string> = {
  'Claim Created': 'Đã tạo tuyên bố',
  'Evidence Updated': 'Đã cập nhật bằng chứng',
  'Dispute Filed': 'Có khiếu nại',
  'Correction Logged': 'Đã ghi nhận chỉnh sửa',
  'Status Changed': 'Đã đổi trạng thái',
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
  onAddProduct,
  onUpdateProduct,
  auditLogs,
  onAddAuditLog,
  language = 'vi',
}: SupplierConsoleProps) {
  const isVi = language === 'vi';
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
  const [isSavingCorrection, setIsSavingCorrection] = useState(false);

  const supplierCards = [
    {
      name: 'Green Farm',
      location: 'Cao Lãnh, Đồng Tháp',
      role: 'Nhà cung cấp thí điểm cho xoài Cát Chu, có hồ sơ bằng chứng theo từng lô.',
      count: products.filter((p) => p.supplierName === 'Green Farm').length,
    },
    {
      name: 'Highland Fresh',
      location: 'Đà Lạt, Lâm Đồng',
      role: 'Nhóm dâu, nấm và nông sản khí hậu mát, phù hợp cho đơn hàng tươi hằng ngày.',
      count: products.filter((p) => p.supplierName === 'Highland Fresh').length,
    },
    {
      name: 'Mekong Farm',
      location: 'Bến Tre, Đồng bằng sông Cửu Long',
      role: 'Nhóm dừa, trứng và các lô đang cần rà soát hồ sơ minh bạch hơn.',
      count: products.filter((p) => p.supplierName === 'Mekong Farm').length,
    },
  ];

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

    const newProductObj: Product = {
      id: `p_mock_${Date.now().toString().slice(-4)}`,
      name: newName,
      price: newPrice,
      unit: newUnit,
      category: newCategory,
      stock: newStock,
      rating: 5,
      reviewCount: 0,
      supplierId: 's1',
      supplierName: 'Green Farm',
      image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=600&q=80',
      description: newDescription || 'Nông sản địa phương được đăng từ khu nhà cung cấp, có hồ sơ theo lô.',
      evidenceCoverage: evidenceLevel <= 2 ? 'Highest' : evidenceLevel === 3 ? 'Medium' : 'Basic',
      integrityStatus: 'No changes',
      originProvince: newProvince,
      isOrganic: newIsOrganic,
      hasPromo: false,
      claims: [initialClaim],
      storageAdvice: 'Bảo quản nơi mát, tránh va đập mạnh.',
      nutritionNotes: 'Nguồn vi chất tự nhiên từ nông sản tươi.',
      relatedProductIds: [],
    };

    onAddProduct(newProductObj);
    onAddAuditLog({
      id: `log_mock_${Date.now().toString().slice(-4)}`,
      productId: newProductObj.id,
      productName: newProductObj.name,
      date: new Date().toISOString().split('T')[0],
      type: 'Claim Created',
      description: `Đăng lô hàng ${newProductObj.name} kèm tuyên bố: ${claimTitle}.`,
      actor: 'Green Farm Admin',
      hash: `sha256_${Math.random().toString(36).slice(2, 18)}${Math.random().toString(36).slice(2, 18)}`,
    });

    setNewName('');
    setNewDescription('');
    setNewIsOrganic(false);
    setActiveSubTab('manage');
    window.alert(isVi ? 'Đã đăng lô hàng và tạo bản ghi hồ sơ.' : 'Batch published and record prepared.');
  };

  const handleStartCorrection = (prod: Product) => {
    setEditingProduct(prod);
    setEditPrice(prod.price);
    setEditStock(prod.stock);
    setCorrectionReason('');
  };

  const handleSaveCorrection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !correctionReason.trim()) return;
    setIsSavingCorrection(true);

    setTimeout(() => {
      const updatedHistory = editingProduct.correctionHistory ? [...editingProduct.correctionHistory] : [];
      if (editingProduct.price !== editPrice) {
        updatedHistory.push({
          field: 'Đơn giá',
          old: `${editingProduct.price.toLocaleString('vi-VN')}đ`,
          new: `${editPrice.toLocaleString('vi-VN')}đ`,
          reason: correctionReason,
          date: new Date().toLocaleDateString('vi-VN'),
          actor: 'Green Farm Admin',
        });
      }
      if (editingProduct.stock !== editStock) {
        updatedHistory.push({
          field: 'Tồn kho lô hàng',
          old: `${editingProduct.stock} ${editingProduct.unit}`,
          new: `${editStock} ${editingProduct.unit}`,
          reason: correctionReason,
          date: new Date().toLocaleDateString('vi-VN'),
          actor: 'Green Farm Admin',
        });
      }

      const updatedProductObj: Product = {
        ...editingProduct,
        price: editPrice,
        stock: editStock,
        integrityStatus: 'Corrected',
        correctionHistory: updatedHistory,
      };

      onUpdateProduct(updatedProductObj);
      onAddAuditLog({
        id: `log_corr_${Date.now().toString().slice(-4)}`,
        productId: editingProduct.id,
        productName: editingProduct.name,
        date: new Date().toISOString().split('T')[0],
        type: 'Correction Logged',
        description: `Đã ghi nhận chỉnh sửa cho ${editingProduct.name}: ${correctionReason}`,
        actor: 'Green Farm Admin',
        hash: `sha256_${Math.random().toString(36).slice(2, 18)}${Math.random().toString(36).slice(2, 18)}`,
      });
      setIsSavingCorrection(false);
      setEditingProduct(null);
      window.alert(isVi ? 'Đã ghi nhận chỉnh sửa. Lịch sử cũ vẫn được giữ lại.' : 'Correction logged.');
    }, 600);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-[#064E3B] text-white rounded-lg p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border border-emerald-950 shadow-md">
          <div className="space-y-1">
            <span className="bg-emerald-800 text-emerald-200 text-[10px] font-black uppercase px-2.5 py-1 rounded w-fit block">
              Khu nhà cung cấp
            </span>
            <h1 className="text-xl sm:text-2xl font-black uppercase tracking-tight">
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
                className={`px-4 py-2 text-xs font-black uppercase rounded-md transition-all ${
                  activeSubTab === key ? 'bg-[#F4B400] text-[#064E3B]' : 'bg-emerald-900/60 text-emerald-100 hover:bg-emerald-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {supplierCards.map((supplier) => (
            <div key={supplier.name} className="bg-white border border-gray-200 p-4 shadow-xs">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-black text-gray-950">{supplier.name}</h3>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">{supplier.location}</p>
                </div>
                <span className="bg-emerald-50 text-[#064E3B] border border-emerald-100 text-[11px] font-black px-2 py-1">
                  {supplier.count} mặt hàng
                </span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed mt-3">{supplier.role}</p>
            </div>
          ))}
        </div>

        {activeSubTab === 'manage' && (
          <div className="space-y-6">
            {editingProduct ? (
              <form onSubmit={handleSaveCorrection} className="bg-white border-2 border-amber-500 rounded-lg p-6 sm:p-8 space-y-6 max-w-2xl mx-auto shadow-md">
                <div className="border-b border-gray-100 pb-4">
                  <span className="bg-amber-100 text-amber-900 text-[10px] font-black uppercase px-2.5 py-1 rounded">Ghi nhận chỉnh sửa</span>
                  <h3 className="text-lg font-black text-gray-900 uppercase mt-2">Chỉnh sửa lô đã công bố: {editingProduct.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">Mọi thay đổi sau khi công bố đều được lưu vào lịch sử để người mua đối chiếu.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-gray-700">
                  <label className="space-y-1.5">
                    <span className="text-[10px] uppercase font-black text-gray-400">Đơn giá hiện tại (đ)</span>
                    <input type="number" required value={editPrice} onChange={(e) => setEditPrice(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 bg-gray-50 rounded-md focus:outline-none" />
                  </label>
                  <label className="space-y-1.5">
                    <span className="text-[10px] uppercase font-black text-gray-400">Tồn kho hiện tại</span>
                    <input type="number" required value={editStock} onChange={(e) => setEditStock(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 bg-gray-50 rounded-md focus:outline-none" />
                  </label>
                  <label className="sm:col-span-2 space-y-1.5">
                    <span className="text-[10px] uppercase font-black text-amber-800">Lý do chỉnh sửa</span>
                    <textarea required placeholder="Ví dụ: nhập nhầm giá, cập nhật theo biên bản kho..." value={correctionReason} onChange={(e) => setCorrectionReason(e.target.value)} className="w-full p-2.5 border border-amber-300 bg-amber-50/20 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 min-h-[80px]" />
                  </label>
                </div>
                <div className="flex gap-3 justify-end pt-4 border-t border-gray-100">
                  <button type="button" onClick={() => setEditingProduct(null)} className="px-4 py-2.5 border border-gray-200 hover:bg-gray-50 text-gray-500 rounded-md text-xs font-black uppercase">Hủy</button>
                  <button type="submit" disabled={isSavingCorrection} className="px-5 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-md text-xs font-black uppercase">
                    {isSavingCorrection ? 'Đang ghi nhận...' : 'Lưu vào lịch sử'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
                  <h3 className="text-sm font-black text-gray-900 uppercase">Lô hàng của nhà cung cấp ({products.length})</h3>
                  <span className="text-xs text-[#16A34A] font-bold">Đã kết nối máy chủ</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {products.map((prod) => (
                    <div key={prod.id} className="border border-gray-200 rounded-lg p-4 flex gap-4 bg-gray-50/50">
                      <MarketImage src={prod.image} alt={displayProductName(prod)} fallbackLabel="SP" className="h-16 w-16 rounded-md object-cover shrink-0 border" tone="produce" />
                      <div className="flex-1 min-w-0 space-y-1">
                        <span className="text-[10px] font-bold text-[#064E3B] bg-emerald-100 px-2 py-0.5 rounded uppercase">
                          {prod.integrityStatus === 'Corrected' ? 'Đã có chỉnh sửa' : 'Hồ sơ đang niêm phong'}
                        </span>
                        <h4 className="font-bold text-sm text-gray-950 truncate uppercase leading-tight mt-1">{displayProductName(prod)}</h4>
                        <p className="text-xs text-gray-500">Tồn kho: {prod.stock} {productUnit(prod, 'vi')} · Giá: {prod.price.toLocaleString('vi-VN')}đ</p>
                        <div className="flex gap-2 pt-2">
                          <button type="button" onClick={() => handleStartCorrection(prod)} className="bg-amber-600 hover:bg-amber-700 text-white font-black text-[10px] uppercase px-3 py-1.5 rounded-md flex items-center gap-1">
                            <History className="h-3 w-3" />
                            Gửi chỉnh sửa
                          </button>
                          <span className="text-[10px] text-gray-400 flex items-center gap-1">
                            <Lock className="h-3 w-3" /> Đã niêm phong
                          </span>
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
              <h2 className="text-sm font-black text-gray-900 uppercase pb-3 border-b border-gray-100"><span className="text-[#16A34A]">A.</span> Thông tin thương mại và vùng trồng</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-gray-700">
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Tên sản phẩm</span><input required placeholder="Ví dụ: Xoài Cát Chu Đồng Tháp" value={newName} onChange={(e) => setNewName(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Giá (đ)</span><input type="number" required value={newPrice} onChange={(e) => setNewPrice(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Đơn vị bán</span><input required placeholder="kg, hộp, bó..." value={newUnit} onChange={(e) => setNewUnit(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Nhóm hàng</span><select value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none text-xs font-bold"><option value="viet-fruits">Trái cây Việt</option><option value="fresh-fruits">Trái cây tươi</option><option value="vegetables">Rau và nấm</option><option value="organic">Thực phẩm hữu cơ</option><option value="meats">Thịt và hải sản</option></select></label>
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Tồn kho ban đầu</span><input type="number" required value={newStock} onChange={(e) => setNewStock(Number(e.target.value))} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Tỉnh / vùng trồng</span><input required value={newProvince} onChange={(e) => setNewProvince(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="sm:col-span-3 space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Mô tả sản phẩm</span><textarea placeholder="Mô tả hương vị, thời điểm thu hoạch, cách bảo quản..." value={newDescription} onChange={(e) => setNewDescription(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none min-h-[70px]" /></label>
                <label className="sm:col-span-3 flex items-center gap-2 cursor-pointer select-none font-bold"><input type="checkbox" checked={newIsOrganic} onChange={(e) => setNewIsOrganic(e.target.checked)} className="rounded text-[#064E3B] focus:ring-[#064E3B]" /><span>Có tuyên bố hữu cơ đi kèm?</span></label>
              </div>
            </section>

            <section className="space-y-4 pt-4 border-t border-gray-100">
              <h2 className="text-sm font-black text-gray-900 uppercase pb-3 border-b border-gray-100"><span className="text-[#16A34A]">B.</span> Tuyên bố và bằng chứng của lô hàng</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-gray-700">
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Tên tuyên bố</span><input required value={claimTitle} onChange={(e) => setClaimTitle(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Nội dung tuyên bố</span><input required value={claimDesc} onChange={(e) => setClaimDesc(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Công đoạn</span><select value={claimStage} onChange={(e) => setClaimStage(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none text-xs font-bold"><option value="registration">Đăng ký lô</option><option value="harvest">Thu hoạch</option><option value="inspection">Kiểm nghiệm</option><option value="transportation">Vận chuyển</option><option value="delivery">Giao nhận</option></select></label>
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Loại bằng chứng</span><select value={evidenceType} onChange={(e) => setEvidenceType(e.target.value as Claim['evidence']['type'])} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none text-xs font-bold"><option value="Government Certificate">Giấy chứng nhận nhà nước</option><option value="Third-Party Lab Test">Kiểm nghiệm bên thứ ba</option><option value="Soil/Water Sample">Mẫu đất / nước</option><option value="Geotagged Photo/Video">Ảnh / video có siêu dữ liệu</option><option value="Supplier Self-Declaration">Nhà cung cấp tự khai báo</option></select></label>
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Cấp bằng chứng</span><select value={evidenceLevel} onChange={(e) => setEvidenceLevel(Number(e.target.value) as 1 | 2 | 3 | 4)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none text-xs font-bold"><option value={1}>Level 1 — Bằng chứng chung</option><option value={2}>Level 2 — Bằng chứng cấp nhà cung cấp/vùng trồng</option><option value={3}>Level 3 — Bằng chứng cấp sản phẩm</option><option value={4}>Level 4 — Bằng chứng cấp lô/sự kiện</option></select></label>
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Mức bảo đảm bằng chứng</span><input required value={evidenceAssurance} onChange={(e) => setEvidenceAssurance(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Độ khớp tuyên bố - bằng chứng</span><select value={claimEvidenceFit} onChange={(e) => setClaimEvidenceFit(e.target.value as Claim['claimEvidenceFit'])} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none text-xs font-bold"><option value="Strong">Khớp mạnh</option><option value="Partial">Khớp một phần</option><option value="Weak">Khớp yếu</option><option value="Not relevant">Không liên quan</option></select></label>
                <label className="space-y-1.5"><span className="text-[10px] uppercase font-black text-gray-400">Giới hạn của bằng chứng</span><input value={claimLimitations} onChange={(e) => setClaimLimitations(e.target.value)} className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none" /></label>
                <div className="sm:col-span-2 border-2 border-dashed border-gray-200 hover:border-emerald-700 bg-gray-50/50 rounded-lg p-6 text-center space-y-2 cursor-pointer transition-colors mt-2">
                  <UploadCloud className="h-8 w-8 text-gray-400 mx-auto" />
                  <p className="text-xs font-black uppercase text-gray-700">Kéo thả PDF, ảnh hoặc video bằng chứng</p>
                  <p className="text-[10px] text-gray-400">Khi triển khai thật, hệ thống sẽ tạo dấu vân tay nội dung cho tệp được chọn.</p>
                </div>
              </div>
            </section>

            <div className="pt-6 border-t border-gray-100 flex justify-end">
              <button type="submit" className="bg-[#064E3B] hover:bg-emerald-950 text-white font-black py-3.5 px-8 rounded-md text-xs uppercase shadow-md">Đăng lô hàng và tạo mã hồ sơ</button>
            </div>
          </form>
        )}

        {activeSubTab === 'ledger' && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm space-y-6">
            <div className="pb-4 border-b border-gray-100">
              <h3 className="text-sm font-black text-gray-900 uppercase">Nhật ký toàn vẹn hồ sơ</h3>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">Nhật ký này mô phỏng dấu vân tay hồ sơ cho việc đăng lô, cập nhật bằng chứng và chỉnh sửa sau công bố.</p>
            </div>
            <div className="space-y-4 text-xs">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-4 rounded-lg border border-gray-100 bg-gray-50/60 flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-emerald-100 text-emerald-900 border border-emerald-200">{eventLabel[log.type]}</span>
                      <span className="text-[10px] text-gray-400 font-bold">{log.date}</span>
                      <span className="text-[10px] text-gray-400 font-bold">bởi {log.actor}</span>
                    </div>
                    <p className="font-bold text-gray-900">{log.description}</p>
                    <p className="text-[10px] text-gray-400 truncate font-semibold" title={log.hash}>Dấu vân tay hồ sơ: {log.hash}</p>
                  </div>
                  <span className="text-[11px] font-black text-[#16A34A] shrink-0 bg-white border px-3 py-1 rounded-md">Hồ sơ đã neo</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
