import React, { useState } from 'react';
import { ShoppingBag, Search, MapPin, User, ChevronDown, Check, ShieldCheck, HelpCircle, Globe } from 'lucide-react';
import { TRANSLATIONS, Language } from '../lib/translation';

interface NavbarProps {
  cartCount: number;
  onCartOpen: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  currentViewType: string;
  activeCategoryKey?: string;
  onNavigate: (view: { type: string; categoryKey?: string }) => void;
  language?: Language;
  onLanguageChange?: (lang: Language) => void;
}

export default function Navbar({
  cartCount,
  onCartOpen,
  searchQuery,
  setSearchQuery,
  currentViewType,
  activeCategoryKey,
  onNavigate,
  language = 'vi',
  onLanguageChange,
}: NavbarProps) {
  const [cityIndex, setCityIndex] = useState(0);
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const t = TRANSLATIONS[language];
  const activeCategory = currentViewType === 'category' ? activeCategoryKey : '';

  const cities = language === 'vi'
    ? ['TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng', 'Cần Thơ', 'Đà Lạt']
    : ['Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Can Tho', 'Da Lat'];

  const city = cities[cityIndex];

  const handleQuickLinkClick = (category: string, searchKey = '') => {
    setSearchQuery(searchKey);
    if (category === 'all' && !searchKey) {
      onNavigate({ type: 'homepage' });
    } else {
      onNavigate({ type: 'category', categoryKey: category });
    }
  };

  return (
    <header className="md:sticky top-0 z-40 max-md:relative w-full bg-white border-b border-gray-200 shadow-sm">
      {/* TOP COMMERCIAL STRIP */}
      <div className="bg-[#064E3B] text-white px-4 py-2 sm:px-6 lg:px-8 flex items-center justify-between text-xs font-semibold shrink-0">
        <div className="hidden lg:flex items-center gap-4">
          <span className="whitespace-nowrap text-emerald-300 font-bold text-xs bg-emerald-900/60 px-2 py-0.5 rounded">
            {t.trustProtocol}
          </span>
          <span className="hidden 2xl:inline text-emerald-100 font-medium text-xs">
            {t.trustDesc}
          </span>
        </div>
        <div className="flex flex-1 items-center gap-3 overflow-x-auto whitespace-nowrap lg:justify-end">
          <button
            onClick={() => onNavigate({ type: 'supplier-console' })}
            className="hover:text-amber-400 text-emerald-200 transition-colors cursor-pointer text-xs font-bold flex items-center gap-1"
          >
            <span>{t.supplierPortal}</span>
          </button>
          <span className="text-emerald-800">|</span>
          <button
            onClick={() => onNavigate({ type: 'architecture' })}
            className="hover:text-amber-400 text-emerald-200 transition-colors cursor-pointer text-xs font-bold flex items-center gap-1"
          >
            <span>{t.architecture}</span>
          </button>
          <span className="text-emerald-800">|</span>
          <button
            onClick={() => onNavigate({ type: 'project-evaluation' })}
            className="hover:text-amber-400 text-emerald-200 transition-colors cursor-pointer text-xs font-bold flex items-center gap-1"
          >
            <span>{t.researchEvaluation}</span>
          </button>
          
          <span className="text-emerald-800">|</span>
          
          <button
            onClick={() => onNavigate({ type: 'governance' })}
            className="hover:text-amber-400 text-emerald-200 transition-colors cursor-pointer text-xs font-bold flex items-center gap-1"
          >
            <span>{language === 'vi' ? 'Quản trị nền tảng' : 'Admin Governance'}</span>
          </button>
          
          <span className="text-emerald-800">|</span>
          
          {/* HIGH-FIDELITY BILINGUAL TOGGLE */}
          <div className="flex items-center gap-1.5 bg-emerald-950/80 px-2 py-1 rounded-lg border border-emerald-800 text-xs font-black">
            <Globe className="h-3 w-3 text-emerald-400" />
            <button
              onClick={() => onLanguageChange?.('vi')}
              className={`transition-all hover:text-amber-400 cursor-pointer ${
                language === 'vi' ? 'text-amber-400 font-black border-b border-amber-400' : 'text-emerald-300 font-bold'
              }`}
            >
              VI
            </button>
            <span className="text-emerald-800">/</span>
            <button
              onClick={() => onLanguageChange?.('en')}
              className={`transition-all hover:text-amber-400 cursor-pointer ${
                language === 'en' ? 'text-amber-400 font-black border-b border-amber-400' : 'text-emerald-300 font-bold'
              }`}
            >
              EN
            </button>
          </div>
          
        </div>
      </div>

      {/* MAIN RETAIL HEADER */}
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 md:py-4 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-3 md:flex-nowrap md:gap-x-4">
          
          {/* 1. GREENCHAIN LOGO WORDMARK */}
          <button
            type="button"
            aria-label={language === 'vi' ? 'GreenChain Market, về trang chủ' : 'GreenChain Market, home'}
            onClick={() => onNavigate({ type: 'homepage' })}
            className="flex items-center gap-2 cursor-pointer select-none shrink-0"
          >
            <div className="text-lg sm:text-2xl font-black tracking-tighter uppercase flex items-center">
              <span className="text-[#16A34A]">Green</span>
              <span className="text-[#064E3B]">Chain</span>
              <span className="text-[#F4B400] ml-1">Market</span>
            </div>
          </button>

          {/* 2. SEARCH BAR & DELIVERY SELECTOR */}
          <div className="order-last flex w-full flex-1 basis-full items-center gap-2 md:order-none md:max-w-2xl md:basis-auto md:gap-3">
            
            {/* Delivery Selector */}
            <div className="relative shrink-0">
              <button
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg text-xs font-bold text-gray-700 transition-colors"
                id="delivery-city-selector"
                aria-label={`${t.deliverTo} ${city}`}
                aria-expanded={isCityDropdownOpen}
              >
                <MapPin className="h-3.5 w-3.5 text-[#15803D]" />
                <div className="text-left leading-tight hidden sm:block">
                  <div className="text-xs text-gray-600 font-black">{t.deliverTo}</div>
                  <div className="truncate max-w-[120px]">{city}</div>
                </div>
                <div className="sr-only sm:hidden">{city}</div>
                <ChevronDown className="h-3 w-3 text-gray-600" />
              </button>

              {isCityDropdownOpen && (
                <div className="absolute left-0 mt-1 w-48 rounded-xl border border-gray-200 bg-white shadow-xl z-50 overflow-hidden animate-scale-in">
                  <div className="p-2 bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-600 ">
                    {language === 'vi' ? 'Chọn khu vực giao hàng' : 'Select delivery location'}
                  </div>
                  {cities.map((c, i) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCityIndex(i);
                        setIsCityDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-bold text-gray-700 hover:bg-emerald-50 hover:text-[#064E3B] flex items-center justify-between border-b border-gray-50 last:border-0"
                    >
                      <span>{c}</span>
                      {city === c && <Check className="h-3.5 w-3.5 text-[#15803D]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Controlled Search Input */}
            <div className="relative flex-1">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-600">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                placeholder={t.searchPlaceholder}
                value={searchQuery}
                aria-label={t.searchPlaceholder}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-lg border border-gray-300 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#16A34A] focus:bg-white transition-all duration-150"
                id="retail-search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-600 hover:text-gray-600 cursor-pointer"
                >
                  {t.clear}
                </button>
              )}
            </div>

          </div>

          {/* 3. RIGHT ACTIONS: ACCOUNT, CART, SUPPLIER */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            
            {/* Account Info Panel */}
            <div className="relative">
              <button
                onClick={() => setIsAccountOpen(!isAccountOpen)}
                className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-xs font-bold text-gray-700"
                id="account-menu-trigger"
                aria-label={t.premiumAccount}
                aria-expanded={isAccountOpen}
              >
                <div className="h-6 w-6 rounded-full bg-emerald-100 flex items-center justify-center text-[#064E3B] font-black shrink-0">
                  KH
                </div>
                <div className="text-left hidden lg:block leading-tight">
                  <div className="text-xs text-gray-600 font-black">{t.premiumAccount}</div>
                  <div className="truncate max-w-[100px]">khach@example.com</div>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-gray-600 max-sm:hidden" />
              </button>

              {isAccountOpen && (
                <div className="absolute right-0 mt-1.5 w-64 rounded-xl border border-gray-200 bg-white shadow-xl z-50 overflow-hidden animate-scale-in">
                  <div className="p-4 bg-[#064E3B] text-white">
                    <p className="text-xs text-emerald-200 font-black ">{t.activeMember}</p>
                    <p className="font-extrabold text-xs truncate">khach@example.com</p>
                    <p className="text-xs text-yellow-300 font-bold mt-1">{t.goldBuyer}</p>
                  </div>
                  <div className="p-2 space-y-1">
                    <div className="p-2 text-xs text-gray-600 font-bold ">{t.myData}</div>
                    <button 
                      onClick={() => { onNavigate({ type: 'orders' }); setIsAccountOpen(false); }}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 rounded-lg"
                    >
                      {t.shoppingHistory}
                    </button>
                    <button 
                      onClick={() => { onNavigate({ type: 'supplier-console' }); setIsAccountOpen(false); }}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 rounded-lg flex items-center justify-between"
                    >
                      <span>{t.coopAdmin}</span>
                      <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-1.5 rounded">
                        {language === 'vi' ? 'Đang mở' : 'Active'}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Shopping Cart Trigger */}
            <button
              onClick={onCartOpen}
              className="relative bg-[#F4B400] hover:bg-[#e0a400] text-[#064E3B] px-4 py-2.5 rounded-lg font-black text-xs flex items-center gap-2 transition-all active:scale-95 cursor-pointer shadow-sm"
              id="retail-cart-trigger"
            >
              <ShoppingBag className="h-4 w-4" />
              <span><span className="max-sm:sr-only">{t.cart} </span>({cartCount})</span>
            </button>

          </div>

        </div>

        {/* 4. CATEGORIES QUICK-NAVLINKS BAR */}
        <div className="mt-3 pt-2 md:mt-4 md:pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-black tracking-tight shrink-0">
          <div className="flex gap-2 overflow-x-auto whitespace-nowrap md:flex-wrap text-[#064E3B]">
            {[
              { key: 'deals', category: 'all', searchKey: 'deals', label: t.hotDeals, deal: true },
              { key: 'fresh-fruits', category: 'fresh-fruits', searchKey: '', label: t.freshFruits },
              { key: 'viet-fruits', category: 'viet-fruits', searchKey: '', label: t.vietFruits },
              { key: 'organic', category: 'organic', searchKey: '', label: t.organicFood },
              { key: 'vegetables', category: 'vegetables', searchKey: '', label: t.vegetablesMushrooms },
              { key: 'meats', category: 'meats', searchKey: '', label: t.meatSeafood },
              { key: 'pantry', category: 'pantry', searchKey: '', label: t.pantryRice },
            ].map((item) => {
              const isActive = activeCategory === item.category || (item.key === 'deals' && searchQuery === 'deals');
              return (
                <button
                  key={item.key}
                  onClick={() => handleQuickLinkClick(item.category, item.searchKey)}
                  className={`px-3 py-2 border text-xs font-black transition-colors ${
                    isActive
                      ? 'border-[#16A34A] bg-emerald-50 text-[#064E3B] shadow-xs'
                      : item.deal
                        ? 'border-transparent text-[#BE123C] hover:border-rose-200 hover:bg-rose-50'
                        : 'border-transparent hover:border-emerald-200 hover:bg-emerald-50 hover:text-[#15803D]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          
          <div className="hidden lg:flex gap-4 items-center text-xs text-gray-600 font-bold">
            <span className="flex items-center gap-1">
              {t.livePricing}
            </span>
            <span className="flex items-center gap-1">
              {t.fullTraceabilityActive}
            </span>
          </div>
        </div>

      </div>
    </header>
  );
}
