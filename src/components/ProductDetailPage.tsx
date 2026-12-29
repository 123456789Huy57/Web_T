import { QRCodeSVG } from 'qrcode.react';
import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, MapPin, Minus, Plus, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { Product } from '../types';
import { FIT, MANGO_LOT } from '../lots';
import { evidenceLevel } from '../lib/lotRules';
import { Language } from '../lib/translation';
import { productDescription, productName, productNutritionNotes, productStorageAdvice, productUnit } from '../lib/productCopy';
import MarketImage from './MarketImage';
import StatusBadge from './StatusBadge';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, qty: number) => void;
  onRelatedClick: (product: Product) => void;
  onViewEvidence: (product: Product) => void;
  products: Product[];
  language?: Language;
}

const batchUrl = `${window.location.origin}${import.meta.env.BASE_URL}#/traceability/${MANGO_LOT.id}`;

export default function ProductDetailPage({
  product,
  onBack,
  onAddToCart,
  onRelatedClick,
  onViewEvidence,
  products,
  language = 'vi',
}: ProductDetailPageProps) {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [quantity, setQuantity] = useState(1);
  const isVi = language === 'vi';
  const name = productName(product, language);
  const unit = productUnit(product, language);
  const description = productDescription(product, language);
  const storageAdvice = productStorageAdvice(product, language);
  const nutritionNotes = productNutritionNotes(product, language);
  const imageGallery = useMemo(() => product.images?.length ? product.images : [product.image], [product]);
  const relatedProducts = useMemo(() => products.filter((p) => p.id !== product.id && (p.category === product.category || product.relatedProductIds?.includes(p.id))).slice(0, 3), [product, products]);

  useEffect(() => {
    setSelectedImage(product.image);
    setQuantity(1);
  }, [product.id]);

  return (
    <div className="animate-rise min-h-screen bg-[#faf8f3] py-5 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <button onClick={onBack} className="flex items-center gap-2 text-xs font-extrabold text-slate-600 hover:text-[#064E3B] ">
            <ArrowLeft className="h-4 w-4" />
            <span>{isVi ? 'Quay lại danh mục' : 'Back to catalog'}</span>
          </button>
          <span className="record-code text-xs font-bold text-slate-600 bg-white border border-slate-200 px-3 py-1">SKU {product.id.toUpperCase()}-2026</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="aspect-[4/3] sm:aspect-square bg-white border border-slate-200 overflow-hidden shadow-sm relative">
              <MarketImage src={selectedImage} alt={name} className="h-full w-full object-cover" tone="produce" />
              {product.hasPromo && <span className="absolute top-4 left-4 bg-[#E11D48] text-white text-xs font-black px-3 py-1 ">{isVi ? 'Đang giảm giá' : 'Special sale'}</span>}
            </div>
            {imageGallery.length > 1 && (
              <div className="flex gap-3">
                {imageGallery.map((img) => (
                  <button key={img} aria-label={isVi ? 'Đổi ảnh' : 'Change photo'} onClick={() => setSelectedImage(img)} className={`h-16 w-16 overflow-hidden border-2 bg-white ${selectedImage === img ? 'border-[#064E3B]' : 'border-slate-200 opacity-70'}`}>
                    <MarketImage src={img} alt={name} className="h-full w-full object-cover" tone="produce" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-6">
            <section>
              <p className="text-xs font-extrabold text-slate-600 ">{isVi ? 'Nhà cung cấp nông sản' : 'Local farm supplier'}</p>
              <h1 className="mt-1 text-3xl font-black text-slate-950 leading-tight">{name}</h1>
              <div className="mt-2 flex items-center gap-2 text-sm">
                {product.reviewCount > 0 ? (
                  <>
                    <span className="font-black text-amber-800">★ {product.rating}</span>
                    <span className="font-semibold text-slate-600">({product.reviewCount} {isVi ? 'đánh giá khách hàng' : 'customer reviews'})</span>
                  </>
                ) : <span className="font-semibold text-slate-600">{isVi ? 'Chưa có đánh giá' : 'No reviews yet'}</span>}
              </div>
            </section>

            <section className="bg-emerald-50 border border-emerald-100 p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold text-emerald-800 ">{isVi ? 'Đơn giá' : 'Unit price'}</p>
                <p className="text-4xl font-black text-[#064E3B]">{product.price.toLocaleString('vi-VN')}đ</p>
                <p className="text-sm font-semibold text-slate-600">{isVi ? 'mỗi' : 'per'} {unit}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-extrabold text-slate-600 ">{isVi ? 'Tình trạng' : 'Status'}</p>
                <p className={`text-lg font-black ${product.stock > 0 ? 'text-[#15803D]' : 'text-rose-800'}`}>{product.stock > 0 ? (isVi ? `Còn hàng (${product.stock})` : `In stock (${product.stock})`) : (isVi ? 'Hết hàng' : 'Sold out')}</p>
              </div>
            </section>

            <section className="space-y-3">
              <p className="text-xs font-extrabold text-slate-600 ">{isVi ? 'Số lượng' : 'Quantity'}</p>
              <div className="flex gap-3">
                <div className="flex items-center bg-white border border-slate-200">
                  <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="h-12 w-12 flex items-center justify-center text-[#064E3B]" type="button" aria-label={isVi ? 'Giảm số lượng' : 'Decrease quantity'}><Minus className="h-4 w-4" /></button>
                  <span className="h-12 w-14 flex items-center justify-center font-black text-slate-900">{quantity}</span>
                  <button onClick={() => setQuantity((q) => Math.max(1, Math.min(product.stock, q + 1)))} className="h-12 w-12 flex items-center justify-center text-[#064E3B]" type="button" aria-label={isVi ? 'Tăng số lượng' : 'Increase quantity'}><Plus className="h-4 w-4" /></button>
                </div>
                <button onClick={() => onAddToCart(product, quantity)} disabled={product.stock === 0} className="flex-1 bg-[#F4B400] hover:bg-amber-500 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-700 text-[#064E3B] font-black px-5 flex items-center justify-center gap-2" type="button">
                  <ShoppingBag className="h-5 w-5" />
                  {product.stock === 0 ? (isVi ? 'Hết hàng' : 'Sold out') : isVi ? `Thêm vào giỏ (${(product.price * quantity).toLocaleString('vi-VN')}đ)` : 'Add to cart'}
                </button>
              </div>
            </section>

            <section className="space-y-3 text-sm text-slate-600 leading-relaxed">
              <div className="flex items-center gap-2 font-bold"><Truck className="h-5 w-5 text-[#15803D]" />{isVi ? 'Giao nhanh TP. Hồ Chí Minh trong ngày' : 'Same-day delivery in Ho Chi Minh City'}</div>
              <div className="flex items-center gap-2 font-bold"><MapPin className="h-5 w-5 text-[#15803D]" />{isVi ? `Xuất xứ: ${product.originProvince}` : `Origin: ${product.originProvince}`}</div>
            </section>

            <section className="border-t border-slate-200 pt-5">
              <p className="text-xs font-extrabold text-slate-600 ">{isVi ? 'Mô tả sản phẩm' : 'Description'}</p>
              <p className="mt-2 text-slate-700 leading-relaxed">{description}</p>
            </section>
          </div>

          <aside className="lg:col-span-3 bg-white border border-slate-200 shadow-sm p-5 space-y-5">
            <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
              <div className="h-10 w-10 bg-emerald-50 flex items-center justify-center text-emerald-800"><ShieldCheck className="h-5 w-5" /></div>
              <div>
                <h2 className="text-lg font-black text-slate-950 leading-tight">{isVi ? 'Hồ sơ minh bạch sản phẩm' : 'Product evidence profile'}</h2>
                <p className="text-xs font-bold text-[#064E3B] ">{isVi ? 'Quy trình kiểm chứng từng lô' : 'Batch-stage evidence'}</p>
              </div>
            </div>
            <StatusBadge status={product.integrityStatus} language={language} />
            {product.id === 'p1' ? (
              <div className="space-y-3">
                {MANGO_LOT.stages.map((stage, i) => (
                  <div key={stage.key} className="border border-slate-100 p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-black text-slate-900">{i + 1}. {stage.name[language]}</p>
                        <p className="text-xs text-slate-600 mt-1">{FIT[stage.fit][language]}</p>
                      </div>
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-2 py-0.5">{isVi ? 'Cấp' : 'Level'} {evidenceLevel(stage.evidenceType)}</span>
                    </div>
                  </div>
                ))}
                <div className="flex flex-col gap-3 border border-slate-100 p-3">
                  <QRCodeSVG value={batchUrl} size={132} marginSize={2} className="self-center" title={isVi ? 'Mã QR mở hồ sơ lô hàng' : 'QR code for the batch profile'} />
                  <p className="text-xs text-slate-600 leading-relaxed">{isVi ? `Quét mã để mở hồ sơ của lô ${MANGO_LOT.id} trên điện thoại.` : `Scan to open the profile of batch ${MANGO_LOT.id} on a phone.`}</p>
                </div>
                <button onClick={() => onViewEvidence(product)} className="w-full bg-[#064E3B] text-white font-black py-3 text-xs">
                  {isVi ? 'Xem hồ sơ bằng chứng' : 'View evidence profile'}
                </button>
              </div>
            ) : (
              <p className="text-sm text-slate-600 leading-relaxed">{isVi ? 'Sản phẩm này chỉ hiển thị trạng thái bằng chứng bên ngoài. Hồ sơ QR chi tiết hiện dành cho pilot Xoài Cát Chu Đồng Tháp.' : 'Full QR detail is only available for the Dong Thap Mango pilot product.'}</p>
            )}
          </aside>
        </div>

        {(storageAdvice || nutritionNotes) && (
          <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {storageAdvice && <InfoBlock title={isVi ? 'Bảo quản' : 'Storage'} text={storageAdvice} />}
            {nutritionNotes && <InfoBlock title={isVi ? 'Ghi chú dinh dưỡng' : 'Nutrition notes'} text={nutritionNotes} />}
          </section>
        )}

        {relatedProducts.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-black text-slate-950 mb-5">{isVi ? 'Sản phẩm liên quan' : 'Related products'}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
              {relatedProducts.map((p) => {
                const relatedName = productName(p, language);
                return (
                  <button key={p.id} onClick={() => onRelatedClick(p)} className="bg-white border border-slate-200 text-left hover:shadow-md transition-shadow">
                    <MarketImage src={p.image} alt={relatedName} className="h-44 w-full object-cover" tone="produce" />
                    <div className="p-4">
                      <p className="text-xs font-bold text-slate-600 ">{p.supplierName}</p>
                      <h3 className="font-black text-slate-950 mt-1">{relatedName}</h3>
                      <p className="text-[#064E3B] font-black mt-2">{p.price.toLocaleString('vi-VN')}đ</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function InfoBlock({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-white border border-slate-200 p-5">
      <p className="text-xs font-extrabold text-slate-600 ">{title}</p>
      <p className="text-sm text-slate-700 mt-2 leading-relaxed">{text}</p>
    </div>
  );
}
