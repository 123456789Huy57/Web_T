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
          <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold px-2 py-0.5 rounded-full">
            <CheckCircle2 className="h-3 w-3 text-[#15803D]" />
            <span>{isVi ? 'Độ phủ cao' : 'High Evidence Coverage'}</span>
          </span>
        );
      case 'Medium':
        return (
          <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold px-2 py-0.5 rounded-full">
            <FileText className="h-3 w-3 text-blue-500" />
            <span>{isVi ? 'Độ phủ trung bình' : 'Medium Coverage'}</span>
          </span>
        );
      case 'Basic':
        return (
          <span className="inline-flex items-center gap-1 bg-gray-50 text-gray-700 border border-gray-200 text-xs font-bold px-2 py-0.5 rounded-full">
            <FileText className="h-3 w-3 text-gray-600" />
            <span>{isVi ? 'Bằng chứng cơ bản' : 'Basic Evidence'}</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 bg-orange-50 text-orange-800 border border-orange-200 text-xs font-bold px-2 py-0.5 rounded-full">
            <AlertTriangle className="h-3 w-3 text-orange-700" />
            <span>{isVi ? 'Tự khai báo' : 'Self-declared only'}</span>
          </span>
        );
    }
  };

  const getIntegrityBadge = () => {
    switch (product.integrityStatus) {
      case 'No changes':
        return <span className="text-xs text-gray-600">{isVi ? 'Không thay đổi' : 'No changes detected'}</span>;
      case 'Corrected':
        return <span className="text-xs text-amber-800 font-semibold">{isVi ? 'Có hiệu chỉnh' : 'Correction available'}</span>;
      case 'Under Review':
        return <span className="text-xs text-[#BE123C] font-bold">{isVi ? 'Đang rà soát' : 'Under Review'}</span>;
      default:
        return <span className="text-xs text-gray-600">{isVi ? 'Chưa neo hồ sơ' : 'Record not anchored'}</span>;
    }
  };

  return (
    <div className="group relative bg-white rounded-lg border border-gray-100 hover:border-[#16A34A]/20 transition-colors duration-150 flex flex-col h-full overflow-hidden">
      <div className="relative aspect-square w-full bg-gray-50 overflow-hidden">
        <MarketImage
          src={product.image}
          alt={name}
          className="h-full w-full"
          tone="produce"
        />

        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 items-start">
          {getEvidenceCoverageBadge()}
          {product.id === 'p1' && <span className="bg-[#E11D48] text-white text-xs font-black px-2 py-0.5 rounded shadow-sm">{isVi ? 'Giảm 25%' : '-25% Today'}</span>}
          {product.id === 'p3' && <span className="bg-[#E11D48] text-white text-xs font-black px-2 py-0.5 rounded shadow-sm">{isVi ? 'Giảm 30%' : '-30% Hot'}</span>}
          {product.integrityStatus === 'Under Review' && <span key="review" className="animate-status bg-[#E11D48] text-white text-xs font-black px-2 py-0.5 rounded shadow-sm">{isVi ? 'Cần rà soát' : 'Flagged'}</span>}
        </div>

        <button
          onClick={() => onSelectProduct(product)}
          aria-label={isVi ? `Xem ${name}` : `View ${name}`}
          className="absolute inset-0 flex items-end justify-center pb-4"
          id={`inspect-${product.id}`}
        >
          <span aria-hidden="true" className="flex translate-y-1 items-center gap-1.5 bg-white px-4 py-2 text-sm font-bold text-gray-900 opacity-0 shadow-sm transition duration-200 group-hover:translate-y-0 group-hover:opacity-100">
            <Eye className="h-4 w-4" />
            {isVi ? 'Xem sản phẩm' : 'View product'}
          </span>
        </button>
      </div>

      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-x-2">
            <span className="text-xs font-semibold text-[#064E3B] truncate">{product.supplierName}</span>
            {getIntegrityBadge()}
          </div>
          <h3 className="line-clamp-2 min-h-10 text-sm font-bold leading-5 text-gray-900 sm:text-base">
            <button onClick={() => onSelectProduct(product)} className="text-left hover:text-[#15803D]">{name}</button>
          </h3>
          <div className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-current text-[#F4B400]" />
            <span className="text-xs font-bold text-gray-800">{product.rating}</span>
            <span className="text-xs text-gray-600">({product.reviewCount})</span>
          </div>
          {product.claims.length > 0 && (
            <div className="hidden sm:block pt-2 border-t border-dashed border-gray-100 mt-2">
              <span className="text-xs font-bold text-gray-600  block">
                {isVi ? 'Tuyên bố chính' : 'Primary claim'}
              </span>
              <p className="text-xs text-gray-600 line-clamp-1 font-medium">
                "{displayClaimText(product.claims[0].title, language)}: {displayClaimText(product.claims[0].evidence.type, language)}"
              </p>
            </div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-base sm:text-lg font-black text-[#064E3B]">{product.price.toLocaleString('vi-VN')}đ</span>
              {(product.id === 'p1' || product.id === 'p3') && (
                <span className="text-xs text-gray-600 line-through font-bold">{(product.id === 'p1' ? 92000 : 170000).toLocaleString('vi-VN')}đ</span>
              )}
            </div>
            <span className="text-xs text-gray-600 font-bold block">{isVi ? 'mỗi' : 'per'} {unit}</span>
          </div>
          <button
            onClick={() => onAddToCart(product)}
            disabled={product.stock === 0}
            className={`flex h-11 items-center max-sm:w-full justify-center px-3.5 rounded-md text-xs font-black transition-all ${product.stock === 0 ? 'bg-gray-100 text-gray-600 cursor-not-allowed' : 'bg-[#064E3B] hover:bg-emerald-950 text-white shadow-md shadow-emerald-950/10 active:scale-95 cursor-pointer'}`}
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
