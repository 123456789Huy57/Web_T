import React from 'react';
import { Language } from '../lib/translation';
import MarketImage from './MarketImage';

interface FeaturedSuppliersProps {
  onSelectSupplier: (supplierName: string) => void;
  language?: Language;
}

export default function FeaturedSuppliers({ onSelectSupplier, language = 'vi' }: FeaturedSuppliersProps) {
  const isVi = language === 'vi';
  const suppliers = [
    {
      id: 's1',
      name: 'Green Farm',
      location: 'Đồng Tháp',
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=500&q=80',
      batchesCount: 6,
      coverage: '4/5',
      evidence: isVi ? 'Đang cập nhật' : 'In progress',
    },
    {
      id: 's2',
      name: 'An Phú Organics',
      location: 'Củ Chi',
      image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=500&q=80',
      batchesCount: 4,
      coverage: '5/5',
      evidence: isVi ? 'Có biên bản kiểm tra chéo' : 'Peer-check report attached',
    },
    {
      id: 's3',
      name: 'Highland Fresh',
      location: 'Đà Lạt',
      image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=500&q=80',
      batchesCount: 3,
      coverage: '3/5',
      evidence: isVi ? 'Đang xem xét' : 'Under review',
    },
  ];

  return (
    <div className="bg-[#FFF7ED]/30 py-12 border-b border-orange-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-black text-[#15803D] block mb-1">
            {isVi ? 'Nhà cung cấp đang bán trên GreenChain' : 'Suppliers on GreenChain'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#064E3B] ">
            {isVi ? 'Nhà vườn và hợp tác xã nổi bật' : 'Featured Farms & Co-ops'}
          </h2>
          <p className="text-xs text-gray-600 mt-1">
            {isVi ? 'Xem các đơn vị đang bán hàng, số lô đang hoạt động và mức độ có bằng chứng.' : 'View active suppliers, registered batches, and evidence coverage.'}
          </p>
        </div>

        <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
          {suppliers.map((sup) => (
            <div key={sup.id} className="w-[78%] shrink-0 snap-center md:w-auto bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div className="h-36 md:h-44 overflow-hidden relative">
                <MarketImage src={sup.image} alt={sup.name} className="h-full w-full" tone="dark" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04372A] via-[#04372A]/30 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-xs font-black text-yellow-300 ">
                    {sup.location} {isVi ? 'Hợp tác xã' : 'Co-op'}
                  </span>
                  <h3 className="text-xl font-black leading-tight mt-0.5">{sup.name}</h3>
                </div>
              </div>

              <div className="p-5 flex-1 space-y-3 text-xs text-gray-700">
                <Row label={isVi ? 'Trạng thái' : 'Status'} value={isVi ? 'Đang bán' : 'Active'} green />
                <Row label={isVi ? 'Lô đang mở' : 'Active batches'} value={`${sup.batchesCount}`} />
                <Row label={isVi ? 'Độ phủ bằng chứng' : 'Evidence coverage'} value={sup.coverage} />
                <Row label={isVi ? 'Bằng chứng độc lập' : 'Independent evidence'} value={sup.evidence} />
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => {
                    onSelectSupplier(sup.name);
                    document.getElementById('catalog-anchor')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full border-2 border-[#064E3B] hover:bg-[#064E3B] hover:text-white text-[#064E3B] font-black text-xs py-3 rounded-md transition-all  text-center"
                >
                  {isVi ? 'Xem sản phẩm' : 'View products'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, green = false }: { label: string; value: string; green?: boolean }) {
  return (
    <div className="flex justify-between items-center py-1 border-b border-dashed border-gray-100 last:border-b-0">
      <span className="font-bold text-gray-600 text-xs">{label}</span>
      <span className={`font-extrabold text-right ${green ? 'text-[#15803D]' : 'text-gray-700'}`}>{value}</span>
    </div>
  );
}
