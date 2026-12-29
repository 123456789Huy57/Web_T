import React, { useMemo, useState } from 'react';
import { AlertCircle, Check, Clock, Filter, RotateCcw, X } from 'lucide-react';
import { Product } from '../types';
import { lotOf } from '../lib/lotRules';
import { CATEGORIES } from '../data';
import ProductCard from './ProductCard';
import MarketImage from './MarketImage';
import { Language } from '../lib/translation';
import { displaySubcategory, productDescription, productName } from '../lib/productCopy';

interface CategoryListingProps {
  categoryKey: string;
  onSelectCategory?: (cat: string) => void;
  products: Product[];
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  searchQuery?: string;
  setSearchQuery?: (q: string) => void;
  onBack?: () => void;
  language?: Language;
}

export default function CategoryListing({
  categoryKey,
  onSelectCategory,
  products,
  onAddToCart,
  onSelectProduct,
  searchQuery = '',
  setSearchQuery = () => {},
  onBack,
  language = 'vi',
}: CategoryListingProps) {
  const isVi = language === 'vi';
  const [selectedSub, setSelectedSub] = useState('All');
  /** null là không giới hạn. Kéo thanh hết cỡ cũng về null. */
  const [budget, setBudget] = useState<number | null>(null);
  const topPrice = useMemo(() => Math.ceil(Math.max(20000, ...products.map((p) => p.price)) / 5000) * 5000, [products]);
  const [selectedSupplier, setSelectedSupplier] = useState('All');
  const [selectedOrigin, setSelectedOrigin] = useState('All');
  const [organicOnly, setOrganicOnly] = useState(false);
  const [promoOnly, setPromoOnly] = useState(false);
  const [sortOption, setSortOption] = useState('featured');
  const [evidenceFilter, setEvidenceFilter] = useState('All');

  const categoryMatches = (product: Product) => {
    if (categoryKey === 'all') return true;
    if (categoryKey === 'fresh-fruits') return product.category === 'fresh-fruits' || product.category === 'viet-fruits';
    return product.category === categoryKey;
  };

  const currentCategory = useMemo(() => {
    if (categoryKey === 'all') {
      return {
        id: 'all',
        name: 'Fresh Arrivals Today',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
        subcategories: ['Mangoes', 'Spinach', 'Strawberries', 'Eggs', 'Rice', 'Cheese'],
      };
    }
    return CATEGORIES?.find((c) => c.id === categoryKey) || {
      id: 'custom',
      name: categoryKey,
      image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&w=1200&q=80',
      subcategories: [],
    };
  }, [categoryKey]);

  const suppliersList = useMemo(() => {
    const suppliers = new Set<string>();
    products.forEach((p) => { if (categoryMatches(p)) suppliers.add(p.supplierName); });
    return Array.from(suppliers);
  }, [products, categoryKey]);

  const originsList = useMemo(() => {
    const origins = new Set<string>();
    products.forEach((p) => { if (categoryMatches(p) && p.originProvince) origins.add(p.originProvince); });
    return Array.from(origins);
  }, [products, categoryKey]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (!categoryMatches(p)) return false;
      if (selectedSub !== 'All' && p.subcategories && !p.subcategories.includes(selectedSub)) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matches = productName(p, language).toLowerCase().includes(query)
          || p.supplierName.toLowerCase().includes(query)
          || productDescription(p, language).toLowerCase().includes(query);
        if (!matches) return false;
      }
      if (budget !== null && p.price > budget) return false;
      if (selectedSupplier !== 'All' && p.supplierName !== selectedSupplier) return false;
      if (selectedOrigin !== 'All' && p.originProvince !== selectedOrigin) return false;
      if (organicOnly && !p.isOrganic) return false;
      if (promoOnly && !p.hasPromo) return false;
      if (evidenceFilter === 'Attached' && p.isEvidenceMissing) return false;
      if (evidenceFilter === 'BatchLevel' && !lotOf(p.id)) return false;
      if (evidenceFilter === 'Independent' && (p.isEvidenceMissing || p.evidenceLevel !== 1)) return false;
      if (evidenceFilter === 'NoChanges' && p.integrityStatus !== 'No changes') return false;
      if (evidenceFilter === 'UnderReview' && p.integrityStatus !== 'Under Review') return false;
      if (evidenceFilter === 'Missing' && !p.isEvidenceMissing) return false;
      return true;
    }).sort((a, b) => {
      if (sortOption === 'price-asc') return a.price - b.price;
      if (sortOption === 'price-desc') return b.price - a.price;
      if (sortOption === 'rating') return b.rating - a.rating;
      if (sortOption === 'traceability') return b.claims.length - a.claims.length;
      return 0;
    });
  }, [products, categoryKey, selectedSub, searchQuery, budget, selectedSupplier, selectedOrigin, organicOnly, promoOnly, evidenceFilter, sortOption, language]);

  const handleResetFilters = () => {
    setSelectedSub('All');
    setBudget(null);
    setSelectedSupplier('All');
    setSelectedOrigin('All');
    setOrganicOnly(false);
    setPromoOnly(false);
    setEvidenceFilter('All');
    setSortOption('featured');
    setSearchQuery('');
  };

  const evidenceOptions = [
    ['All', isVi ? 'Tất cả lô hàng' : 'All batches'],
    ['Attached', isVi ? 'Có bằng chứng đính kèm' : 'Evidence attached'],
    ['BatchLevel', isVi ? 'Có hồ sơ lô' : 'Has a batch record'],
    ['Independent', isVi ? 'Có bằng chứng độc lập' : 'Independent evidence'],
    ['NoChanges', isVi ? 'Không phát hiện thay đổi' : 'No changes detected'],
    ['UnderReview', isVi ? 'Đang rà soát' : 'Under review'],
    ['Missing', isVi ? 'Thiếu bằng chứng' : 'Evidence missing'],
  ];

  return (
    <div className="animate-rise bg-gray-50/50 min-h-screen py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs text-gray-600 mb-4">
          <button onClick={() => (onBack ? onBack() : onSelectCategory?.('all'))} className="hover:text-[#064E3B] font-bold">{isVi ? 'Chợ' : 'Market'}</button>
          <span>/</span>
          <span className="text-[#064E3B] font-extrabold">{displaySubcategory(currentCategory.name, language)}</span>
        </nav>

        <div className="relative rounded-lg overflow-hidden h-40 sm:h-64 mb-8 shadow-sm border border-gray-200">
          <MarketImage src={currentCategory.image} alt={displaySubcategory(currentCategory.name, language)} className="h-full w-full" tone="dark" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-transparent flex flex-col justify-center px-6 sm:px-12 text-white">
            <span className="bg-[#15803D] text-white text-xs font-black px-2.5 py-1 rounded-full w-fit mb-2">
              {isVi ? 'Nguồn hàng từ nông trại' : 'Direct farmer sourced'}
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">{displaySubcategory(currentCategory.name, language)}</h1>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-md mt-2 font-medium">
              {isVi ? 'Sản phẩm từ các nhà cung cấp nông nghiệp tại Việt Nam, kèm trạng thái bằng chứng và hồ sơ lô hàng.' : 'Sourced from agricultural suppliers in Vietnam with evidence status and batch records attached.'}
            </p>
          </div>
        </div>

        <div className="bg-emerald-50 border border-emerald-100 rounded-lg p-3.5 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-emerald-900 font-bold">
            <Clock className="h-4 w-4 text-[#15803D] shrink-0" />
            <span>{isVi ? 'Có khung giao nhanh trong hôm nay tại khu vực của bạn. Một số sản phẩm được thu hoạch trong ngày.' : 'Fast delivery slots are available today in your district.'}</span>
          </div>
          <span className="bg-emerald-800 text-white font-black text-xs px-2 py-0.5 rounded">
            {isVi ? 'Sẵn sàng giao nhanh' : 'Fast track ready'}
          </span>
        </div>

        {currentCategory.subcategories && currentCategory.subcategories.length > 0 && (
          <div className="mb-6 space-y-2">
            <span className="text-xs font-black text-gray-600 block">{isVi ? 'Nhóm nhỏ' : 'Subcategories'}</span>
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setSelectedSub('All')} className={`px-3 py-1.5 rounded-full text-xs font-black transition-all border ${selectedSub === 'All' ? 'bg-[#064E3B] text-white border-[#064E3B]' : 'bg-white text-gray-600 hover:bg-gray-50 border-gray-200'}`}>
                {isVi ? 'Tất cả' : 'All'} {displaySubcategory(currentCategory.name, language)}
              </button>
              {currentCategory.subcategories.map((sub) => (
                <button key={sub} onClick={() => setSelectedSub(sub)} className={`px-3 py-1.5 rounded-full text-xs font-black transition-all border ${selectedSub === sub ? 'bg-[#064E3B] text-white border-[#064E3B]' : 'bg-white text-gray-600 hover:bg-gray-50 border-gray-200'}`}>
                  {displaySubcategory(sub, language)}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="hidden lg:block w-72 space-y-6 shrink-0">
            <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-xs space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                <span className="text-sm font-black text-gray-900 flex items-center gap-1.5">
                  <Filter className="h-4 w-4 text-[#064E3B]" />
                  {isVi ? 'Bộ lọc' : 'Filters'}
                </span>
                <button onClick={handleResetFilters} className="text-xs font-bold text-[#BE123C] hover:underline flex items-center gap-1">
                  <RotateCcw className="h-3 w-3" />
                  {isVi ? 'Đặt lại' : 'Reset'}
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between font-bold text-gray-700 ">
                  <span>{isVi ? 'Ngân sách tối đa:' : 'Max budget:'}</span>
                  <span className="text-[#064E3B] font-black">{budget === null ? (isVi ? 'Không giới hạn' : 'No limit') : `${budget.toLocaleString('vi-VN')}đ`}</span>
                </div>
                <input type="range" aria-label={isVi ? 'Ngân sách tối đa' : 'Max budget'} min={20000} max={topPrice} step={5000} value={budget ?? topPrice} aria-valuetext={budget === null ? (isVi ? 'Không giới hạn' : 'No limit') : `${budget.toLocaleString('vi-VN')}đ`} onChange={(e) => { const v = Number(e.target.value); setBudget(v >= topPrice ? null : v); }} className="w-full accent-[#064E3B] cursor-pointer" />
                <div className="flex justify-between text-xs text-gray-600 font-bold">
                  <span>20.000đ</span>
                  <span>{topPrice.toLocaleString('vi-VN')}đ</span>
                </div>
              </div>

              {suppliersList.length > 0 && (
                <label className="space-y-2 block">
                  <span className="block text-xs font-black text-gray-600 ">{isVi ? 'Nhà cung cấp' : 'Supplier'}</span>
                  <select value={selectedSupplier} onChange={(e) => setSelectedSupplier(e.target.value)} className="w-full text-xs font-bold text-gray-700 p-2 border border-gray-200 rounded-md bg-gray-50 focus:outline-none">
                    <option value="All">{isVi ? 'Tất cả nhà cung cấp' : 'All suppliers'}</option>
                    {suppliersList.map((sup) => <option key={sup} value={sup}>{sup}</option>)}
                  </select>
                </label>
              )}

              {originsList.length > 0 && (
                <label className="space-y-2 block">
                  <span className="block text-xs font-black text-gray-600 ">{isVi ? 'Tỉnh xuất xứ' : 'Origin province'}</span>
                  <select value={selectedOrigin} onChange={(e) => setSelectedOrigin(e.target.value)} className="w-full text-xs font-bold text-gray-700 p-2 border border-gray-200 rounded-md bg-gray-50 focus:outline-none">
                    <option value="All">{isVi ? 'Tất cả tỉnh' : 'All provinces'}</option>
                    {originsList.map((origin) => <option key={origin} value={origin}>{origin}</option>)}
                  </select>
                </label>
              )}

              <div className="space-y-2 border-t border-gray-100 pt-4">
                <label className="block text-xs font-black text-gray-600 mb-2">{isVi ? 'Bằng chứng và trạng thái hồ sơ' : 'Evidence & record status'}</label>
                <div className="space-y-1.5 text-xs text-gray-700">
                  {evidenceOptions.map(([value, label]) => (
                    <button key={value} onClick={() => setEvidenceFilter(value)} className={`w-full text-left px-2.5 py-1.5 rounded-md font-bold flex items-center justify-between ${evidenceFilter === value ? (value === 'UnderReview' || value === 'Missing' ? 'bg-rose-50 text-rose-800' : 'bg-emerald-50 text-[#064E3B]') : 'hover:bg-gray-50'}`}>
                      <span>{label}</span>
                      {evidenceFilter === value && <Check className="h-3 w-3" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-3 text-xs font-bold text-gray-700">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" checked={organicOnly} onChange={(e) => setOrganicOnly(e.target.checked)} className="rounded border-gray-300 text-[#064E3B] focus:ring-[#064E3B]" />
                  <span>{isVi ? 'Có tuyên bố hữu cơ' : 'Organic claims available'}</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" checked={promoOnly} onChange={(e) => setPromoOnly(e.target.checked)} className="rounded border-gray-300 text-[#064E3B] focus:ring-[#064E3B]" />
                  <span className="text-rose-700">{isVi ? 'Đang có khuyến mãi' : 'Active promotion'}</span>
                </label>
              </div>
            </div>
          </aside>

          <div className="flex-1 space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-gray-600 font-bold">
                {isVi ? 'Đang hiển thị' : 'Showing'} <span className="text-[#064E3B] font-black">{filteredProducts.length}</span> {isVi ? 'sản phẩm phù hợp bộ lọc bằng chứng' : 'items matching filters'}
              </p>
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-gray-600 text-xs">{isVi ? 'Sắp xếp:' : 'Sort:'}</span>
                <select aria-label={isVi ? 'Sắp xếp' : 'Sort'} value={sortOption} onChange={(e) => setSortOption(e.target.value)} className="font-bold text-gray-700 bg-gray-50 border border-gray-200 rounded-md p-1.5 focus:outline-none" id="category-sort-dropdown">
                  <option value="featured">{isVi ? 'Gợi ý nổi bật' : 'Featured'}</option>
                  <option value="price-asc">{isVi ? 'Giá: thấp đến cao' : 'Price: low to high'}</option>
                  <option value="price-desc">{isVi ? 'Giá: cao đến thấp' : 'Price: high to low'}</option>
                  <option value="rating">{isVi ? 'Đánh giá cao' : 'Top rated'}</option>
                  <option value="traceability">{isVi ? 'Nhiều hồ sơ hơn' : 'High traceability'}</option>
                </select>
              </div>
            </div>

            {(selectedSub !== 'All' || budget !== null || selectedSupplier !== 'All' || selectedOrigin !== 'All' || organicOnly || promoOnly || evidenceFilter !== 'All' || searchQuery) && (
              <div className="flex flex-wrap items-center gap-2 bg-gray-100/60 p-2.5 rounded-lg border border-gray-200 text-xs">
                <span className="text-gray-600 font-black text-xs mr-1">{isVi ? 'Đang lọc:' : 'Active filters:'}</span>
                {selectedSub !== 'All' && <Chip label={`${isVi ? 'Nhóm' : 'Group'}: ${displaySubcategory(selectedSub, language)}`} onClear={() => setSelectedSub('All')} />}
                {selectedSupplier !== 'All' && <Chip label={`Nhà cung cấp: ${selectedSupplier}`} onClear={() => setSelectedSupplier('All')} />}
                {selectedOrigin !== 'All' && <Chip label={`${isVi ? 'Xuất xứ' : 'Origin'}: ${selectedOrigin}`} onClear={() => setSelectedOrigin('All')} />}
                {evidenceFilter !== 'All' && <Chip label={`Hồ sơ: ${evidenceOptions.find(([value]) => value === evidenceFilter)?.[1]}`} onClear={() => setEvidenceFilter('All')} />}
                {budget !== null && <Chip label={isVi ? `Tới ${budget.toLocaleString('vi-VN')}đ` : `Up to ${budget.toLocaleString('vi-VN')}đ`} onClear={() => setBudget(null)} />}
                {organicOnly && <Chip label={isVi ? 'Có tuyên bố hữu cơ' : 'Organic only'} onClear={() => setOrganicOnly(false)} />}
                {promoOnly && <Chip label={isVi ? 'Đang khuyến mãi' : 'Promotion'} onClear={() => setPromoOnly(false)} />}
                {searchQuery && <Chip label={`${isVi ? 'Tìm kiếm' : 'Search'}: "${searchQuery}"`} onClear={() => setSearchQuery('')} />}
                <button onClick={handleResetFilters} className="text-red-700 font-extrabold text-xs hover:underline ml-auto shrink-0">{isVi ? 'Xóa tất cả' : 'Clear all'}</button>
              </div>
            )}

            <h2 className="sr-only">{isVi ? 'Danh sách sản phẩm' : 'Products'}</h2>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} onAddToCart={onAddToCart} onSelectProduct={onSelectProduct} language={language} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-gray-200 p-12 text-center max-w-md mx-auto space-y-4">
                <div className="h-12 w-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-600 mx-auto">
                  <AlertCircle className="h-6 w-6" />
                </div>
                <h3 className="font-black text-gray-900 text-sm">{isVi ? 'Không có sản phẩm phù hợp' : 'No items match filters'}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{isVi ? 'Thử nới ngân sách, đổi nhà cung cấp hoặc đặt lại bộ lọc bằng chứng.' : 'Try broadening your budget or resetting evidence status.'}</p>
                <button onClick={handleResetFilters} className="bg-[#064E3B] hover:bg-emerald-950 text-white font-black text-xs px-5 py-2.5 rounded-md">
                  {isVi ? 'Đặt lại bộ lọc' : 'Clear filters'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Chip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="bg-white border border-gray-200 px-2.5 py-1 rounded-md font-bold text-gray-700 flex items-center gap-1">
      <span>{label}</span>
      <button onClick={onClear} className="hover:text-red-700" aria-label="Xóa bộ lọc">
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}
