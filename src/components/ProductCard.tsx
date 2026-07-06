import React from 'react';
import { AlertTriangle, CheckCircle2, Eye, FileText, Plus, Star } from 'lucide-react';
import { Product } from '../types';
import { Language } from '../lib/translation';
import { displayClaimText, productName, productUnit } from '../lib/productCopy';
import MarketImage from './MarketImage';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (p: Product) => void;
  onSelectProduct: (p: Product) => void;
  language?: Language;
}

export default function ProductCard({ product, onAddToCart, onSelectProduct, language = 'vi' }: ProductCardProps) {
  const isVi = language === 'vi';
  const name = productName(product, language);
  const unit = productUnit(product, language);

  const getEvidenceCoverageBadge = () => {
    switch (product.evidenceCoverage) {
      case 'Highest':
        return (
          <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
            <CheckCircle2 className="h-3 w-3 text-[#16A34A]" />
            <span>{isVi ? 'Độ phủ cao' : 'High Evidence Coverage'}</span>
          </span>
        );
      case 'Medium':
        return (
          <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-800 border border-blue-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
            <FileText className="h-3 w-3 text-blue-500" />
            <span>{isVi ? 'Độ phủ trung bình' : 'Medium Coverage'}</span>
          </span>
        );
      case 'Basic':
        return (
          <span className="inline-flex items-center gap-1 bg-gray-50 text-gray-700 border border-gray-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
            <FileText className="h-3 w-3 text-gray-400" />
            <span>{isVi ? 'Bằng chứng cơ bản' : 'Basic Evidence'}</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 bg-orange-50 text-orange-800 border border-orange-200 text-[10px] font-bold px-2 py-0.5 rounded-full">
            <AlertTriangle className="h-3 w-3 text-orange-500" />
            <span>{isVi ? 'Tự khai báo' : 'Self-declared only'}</span>
          </span>
        );
    }
  };

  const getIntegrityBadge = () => {
    switch (product.integrityStatus) {
      case 'No changes':
        return <span className="text-[10px] text-gray-400">• {isVi ? 'Không thay đổi' : 'No changes detected'}</span>;
      case 'Corrected':
        return <span className="text-[10px] text-amber-600 font-semibold">• {isVi ? 'Có hiệu chỉnh' : 'Correction available'}</span>;
      case 'Under Review':
        return <span className="text-[10px] text-[#E11D48] font-bold">{isVi ? 'Đang rà soát' : 'Under Review'}</span>;
      default:
        return <span className="text-[10px] text-gray-400">• {isVi ? 'Chưa neo hồ sơ' : 'Record not anchored'}</span>;
    }
  };

  return (
    <div className="group relative bg-white rounded-lg border border-gray-100 hover:border-[#16A34A]/20 hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden">
      <div className="relative aspect-square w-full bg-gray-50 overflow-hidden">
        <MarketImage
          src={product.image}
          alt={name}
          fallbackLabel={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          tone="produce"
        />

        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 items-start">
          {getEvidenceCoverageBadge()}
          {product.id === 'p1' && <span className="bg-[#E11D48] text-white text-[9px] font-black uppercase px-2 py-0.5 rounded shadow-sm">{isVi ? 'Giảm 25%' : '-25% Today'}</span>}
          {product.id === 'p3' && <span className="bg-[#E11D48] text-white text-[9px] font-black uppercase px-2 py-0.5 rounded shadow-sm">{isVi ? 'Giảm 30%' : '-30% Hot'}</span>}
          {product.id === 'p4' && <span className="bg-amber-500 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded shadow-sm">{isVi ? 'Có khiếu nại' : 'Peer dispute'}</span>}
          {product.integrityStatus === 'Under Review' && <span className="bg-[#E11D48] text-white text-[9px] font-black uppercase px-2 py-0.5 rounded shadow-sm">{isVi ? 'Cần rà soát' : 'Flagged'}</span>}
        </div>

        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button
            onClick={() => onSelectProduct(product)}
            className="bg-white/95 text-gray-900 text-xs font-bold px-4 py-2 rounded-md flex items-center gap-1.5 hover:bg-white active:scale-95 transition-transform"
            id={`inspect-${product.id}`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{isVi ? 'Xem hồ sơ' : 'Inspect evidence'}</span>
          </button>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#064E3B] truncate">{product.supplierName}</span>
            {getIntegrityBadge()}
          </div>
          <h3 onClick={() => onSelectProduct(product)} className="font-bold text-gray-900 text-base line-clamp-1 group-hover:text-[#16A34A] cursor-pointer transition-colors">
            {name}
          </h3>
          <div className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-current text-[#F4B400]" />
            <span className="text-xs font-bold text-gray-800">{product.rating}</span>
            <span className="text-xs text-gray-400">({product.reviewCount})</span>
          </div>
          {product.claims.length > 0 && (
            <div className="pt-2 border-t border-dashed border-gray-100 mt-2">
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block">
                {isVi ? 'Tuyên bố chính' : 'Primary claim'}
              </span>
              <p className="text-xs text-gray-600 line-clamp-1 italic font-medium">
                "{displayClaimText(product.claims[0].title, language)}: {displayClaimText(product.claims[0].evidence.type, language)}"
              </p>
            </div>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base sm:text-lg font-black text-[#064E3B]">{product.price.toLocaleString('vi-VN')}đ</span>
              {(product.id === 'p1' || product.id === 'p3') && (
                <span className="text-xs text-gray-400 line-through font-bold">{(product.id === 'p1' ? 92000 : 170000).toLocaleString('vi-VN')}đ</span>
              )}
            </div>
            <span className="text-[10px] text-gray-500 font-bold block">{isVi ? 'mỗi' : 'per'} {unit}</span>
          </div>
          <button
            onClick={() => onAddToCart(product)}
            disabled={product.stock === 0}
            className={`flex h-9 items-center justify-center px-3.5 rounded-md text-xs font-black uppercase tracking-wide transition-all ${product.stock === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-[#064E3B] hover:bg-emerald-950 text-white shadow-md shadow-emerald-950/10 active:scale-95 cursor-pointer'}`}
            id={`add-to-cart-${product.id}`}
          >
            <Plus className="h-4 w-4 mr-1" />
            {isVi ? 'Thêm' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
}
