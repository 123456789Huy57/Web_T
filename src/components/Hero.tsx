import React from 'react';
import { ArrowRight, Sparkles, Tag, ShoppingBag, Gift } from 'lucide-react';
import { Language } from '../lib/translation';
import MarketImage from './MarketImage';

interface HeroProps {
  onShopDealsClick: () => void;
  onTransparencyClick: () => void;
  language?: Language;
}

export default function Hero({ onShopDealsClick, onTransparencyClick, language = 'vi' }: HeroProps) {
  const isVi = language === 'vi';

  return (
    <div className="bg-[#FFF7ED] py-6 border-b border-orange-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main 2-Column Hero Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* LARGE LEFT HERO BANNER */}
          <div className="lg:col-span-8 bg-[#064E3B] rounded-2xl overflow-hidden shadow-xl flex flex-col md:flex-row relative min-h-[380px]">
            {/* Gradient Overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10 pointer-events-none" />
            
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
              <MarketImage
                src="https://images.unsplash.com/photo-1610348725531-843dff563e2c?auto=format&fit=crop&w=1200&q=80"
                alt={isVi ? 'Nông sản tươi GreenChain' : 'Fresh GreenChain produce'}
                fallbackLabel={isVi ? 'Nông sản tươi' : 'Fresh produce'}
                className="w-full h-full object-cover object-center"
                tone="produce"
              />
            </div>

            {/* Content Overlay */}
            <div className="relative z-20 p-8 sm:p-12 flex flex-col justify-between items-start text-white h-full w-full md:w-3/4">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4B400] text-[#064E3B] text-[11px] font-black uppercase tracking-wider">
                  <Sparkles className="h-3 w-3" /> {isVi ? 'Lô hàng theo mùa #4022' : 'Seasonal batch #4022'}
                </span>
                
                <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                  {isVi ? 'Thực phẩm sạch có bằng chứng để bạn kiểm tra.' : 'Fresh food with evidence you can inspect.'}
                </h1>
                
                <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed max-w-xl">
                  {isVi
                    ? 'Mua nông sản sạch, xem nhà cung cấp cam kết gì và bằng chứng nào đang hỗ trợ cho từng lô hàng.'
                    : 'Shop clean produce, compare supplier claims, and see what evidence supports each batch.'}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  onClick={onShopDealsClick}
                  className="bg-[#F4B400] hover:bg-[#e0a400] text-[#064E3B] font-black uppercase text-sm px-6 py-3.5 rounded-lg shadow-lg flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
                  id="hero-primary-cta"
                >
                  <span>{isVi ? 'Mua ưu đãi hôm nay' : 'Shop fresh deals'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={onTransparencyClick}
                  className="bg-white/10 hover:bg-white/20 text-white font-bold text-sm px-5 py-3.5 rounded-lg border border-white/20 backdrop-blur-sm transition-all active:scale-95 cursor-pointer"
                  id="hero-secondary-cta"
                >
                  {isVi ? 'Xem cách kiểm tra hồ sơ' : 'How transparency works'}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE COMMERCIAL PROMO TILES */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            
            {/* PROMO TILE 1: Today's Harvest Deals */}
            <div className="flex-1 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex relative group">
              <div className="p-5 flex flex-col justify-between z-10 w-3/5">
                <div>
                  <div className="inline-flex items-center gap-1 text-[10px] font-black text-[#E11D48] bg-rose-50 px-2 py-0.5 rounded-md mb-2 uppercase tracking-tight">
                    <Tag className="h-2.5 w-2.5" /> {isVi ? 'Giảm đến 35%' : 'Save up to 35%'}
                  </div>
                  <h3 className="font-black text-gray-900 text-base leading-snug uppercase">
                    {isVi ? 'Rau quả mới trong ngày' : "Today's Harvest Deals"}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {isVi ? 'Rau xanh mới thu hoạch và xoài chín ngọt trong ngày.' : 'Freshly cut greens and sweet morning mangoes.'}
                  </p>
                </div>
                <button
                  onClick={onShopDealsClick}
                  className="text-xs font-extrabold text-[#064E3B] hover:text-[#16A34A] inline-flex items-center gap-1 mt-3 group-hover:underline text-left cursor-pointer"
                >
                  <span>{isVi ? 'Xem ưu đãi' : 'Grab deals'}</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
              <div className="w-2/5 h-full relative">
                <MarketImage
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80"
                  alt={isVi ? 'Rau quả mới trong ngày' : 'Harvest deals'}
                  fallbackLabel={isVi ? 'Rau quả mới' : 'Harvest deals'}
                  className="w-full h-full object-cover"
                  tone="produce"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent" />
              </div>
            </div>

            {/* PROMO TILE 2: Organic Pantry Picks */}
            <div className="flex-1 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex relative group">
              <div className="p-5 flex flex-col justify-between z-10 w-3/5">
                <div>
                  <div className="inline-flex items-center gap-1 text-[10px] font-black text-[#064E3B] bg-emerald-50 px-2 py-0.5 rounded-md mb-2 uppercase tracking-tight">
                    <ShoppingBag className="h-2.5 w-2.5" /> {isVi ? 'Gian bếp an tâm' : 'Safe Pantry'}
                  </div>
                  <h3 className="font-black text-gray-900 text-base leading-snug uppercase">
                    {isVi ? 'Gạo và đồ khô chọn lọc' : 'Organic Pantry Picks'}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {isVi ? 'Gạo thơm, muối biển và thực phẩm khô có hồ sơ nguồn gốc.' : 'Long-grain fragrant rice and additive-free sea salt.'}
                  </p>
                </div>
                <button
                  onClick={onShopDealsClick}
                  className="text-xs font-extrabold text-[#064E3B] hover:text-[#16A34A] inline-flex items-center gap-1 mt-3 group-hover:underline text-left cursor-pointer"
                >
                  <span>{isVi ? 'Xem đồ khô' : 'Browse pantry'}</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
              <div className="w-2/5 h-full relative">
                <MarketImage
                  src="https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=400&q=80"
                  alt={isVi ? 'Gạo và đồ khô' : 'Pantry picks'}
                  fallbackLabel={isVi ? 'Gạo và đồ khô' : 'Pantry picks'}
                  className="w-full h-full object-cover"
                  tone="neutral"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent" />
              </div>
            </div>

            {/* PROMO TILE 3: Fruit Gift Baskets */}
            <div className="flex-1 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex relative group">
              <div className="p-5 flex flex-col justify-between z-10 w-3/5">
                <div>
                  <div className="inline-flex items-center gap-1 text-[10px] font-black text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md mb-2 uppercase tracking-tight">
                    <Gift className="h-2.5 w-2.5" /> {isVi ? 'Quà tặng' : 'Premium Gifts'}
                  </div>
                  <h3 className="font-black text-gray-900 text-base leading-snug uppercase">
                    {isVi ? 'Giỏ trái cây biếu tặng' : 'Fruit Gift Baskets'}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {isVi ? 'Giỏ trái cây đẹp mắt cho gia đình, đối tác và sự kiện.' : 'Polished fruit boxes for corporate or family events.'}
                  </p>
                </div>
                <button
                  onClick={onShopDealsClick}
                  className="text-xs font-extrabold text-[#064E3B] hover:text-[#16A34A] inline-flex items-center gap-1 mt-3 group-hover:underline text-left cursor-pointer"
                >
                  <span>{isVi ? 'Xem giỏ quà' : 'View baskets'}</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
              <div className="w-2/5 h-full relative">
                <MarketImage
                  src="https://images.unsplash.com/photo-1573244514396-7b17f3d2e137?auto=format&fit=crop&w=400&q=80"
                  alt={isVi ? 'Giỏ trái cây biếu tặng' : 'Fruit gift baskets'}
                  fallbackLabel={isVi ? 'Giỏ trái cây' : 'Fruit baskets'}
                  className="w-full h-full object-cover"
                  tone="produce"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent" />
              </div>
            </div>

          </div>

        </div>

        {/* DELIVERY PROMISE STRIP */}
        <div className="mt-6 bg-[#064E3B] text-emerald-100 rounded-xl px-6 py-3 flex flex-wrap justify-between items-center text-xs sm:text-sm font-bold tracking-tight gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#16A34A] animate-pulse" />
            <span>{isVi ? 'Giao nhanh trong ngày' : 'Same-day fast delivery'}</span>
          </div>
          <div className="hidden sm:block text-emerald-300">•</div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#F4B400]" />
            <span>{isVi ? 'Hồ sơ lô hàng dễ kiểm tra' : 'Batch traceability records'}</span>
          </div>
          <div className="hidden sm:block text-emerald-300">•</div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            <span>{isVi ? 'Nhà cung cấp có người chịu trách nhiệm' : 'Responsible suppliers only'}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
