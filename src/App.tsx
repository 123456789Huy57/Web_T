import React, { lazy, Suspense, useState, useEffect, useMemo, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import ShopByNeed from './components/ShopByNeed';
import TrustStrip from './components/TrustStrip';
import FeaturedSuppliers from './components/FeaturedSuppliers';
import TransparencyPreview from './components/TransparencyPreview';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

import EvidenceDetailModal from './components/EvidenceDetailModal';
import GuideSteps, { GuideDone } from './components/GuideSteps';
import ReportDialog, { Report } from './components/ReportDialog';

import { Product, CartItem } from './types';
import { PRODUCTS, INITIAL_AUDIT_LOGS, INITIAL_COMPLAINTS } from './data';
import { ShieldCheck, Filter, X } from 'lucide-react';
import { Language } from './lib/translation';
import { productDescription, productName } from './lib/productCopy';
import { MANGO_LOT } from './lots';
import { addToCart, placeOrder } from './lib/orders';
import { Action, applyAction, RecordState, withStatus } from './lib/governance';

// Trang chủ và hồ sơ lô (đích của mã QR) tải trước, các màn khác tải khi mở.
const loadProduct = () => import('./components/ProductDetailPage');
const loadGovernance = () => import('./components/GovernanceConsole');
const ProductDetailPage = lazy(loadProduct);
const GovernanceConsole = lazy(loadGovernance);
const CategoryListing = lazy(() => import('./components/CategoryListing'));
const CheckoutPage = lazy(() => import('./components/CheckoutPage'));
const OrderHistoryPage = lazy(() => import('./components/OrderHistoryPage'));
const SupplierConsole = lazy(() => import('./components/SupplierConsole'));
const ProposedArchitecture = lazy(() => import('./components/ProposedArchitecture'));
const ProjectEvaluation = lazy(() => import('./components/ProjectEvaluation'));

// Dùng hash để app chạy được trong thư mục con và trên host tĩnh.
const BATCH_PATH = `/traceability/${MANGO_LOT.id}`;

type ViewState = 
  | { type: 'homepage' }
  | { type: 'category'; categoryKey: string }
  | { type: 'product-detail'; product: Product }
  | { type: 'evidence-detail'; product: Product }
  | { type: 'checkout' }
  | { type: 'orders' }
  | { type: 'supplier-console' }
  | { type: 'architecture' }
  | { type: 'project-evaluation' }
  | { type: 'governance' };

interface OrderHistoryItem {
  id: string;
  items: Array<{
    product: Product;
    quantity: number;
  }>;
  subtotal: number;
  total: number;
  deliveryTime: string;
  paymentMethod: string;
  date: string;
  status: 'Delivered' | 'In Transit' | 'Preparing';
}

const START: RecordState = { products: PRODUCTS, complaints: INITIAL_COMPLAINTS, logs: INITIAL_AUDIT_LOGS };
const START_PRODUCTS = withStatus(START);
const startProduct = (id: string) => START_PRODUCTS.find((p) => p.id === id) ?? START_PRODUCTS[0];

/** Màn ứng với địa chỉ đang mở. null là địa chỉ không chỉ định màn nào. */
function viewFromUrl(): ViewState | null {
  const { pathname, hash } = window.location;
  if (pathname === BATCH_PATH || hash === `#${BATCH_PATH}` || hash === `#${BATCH_PATH.slice(1)}`) return { type: 'evidence-detail', product: startProduct('p1') };
  if (hash === '#governance' || hash === '#/governance') return { type: 'governance' };
  return null;
}

export default function App() {
  const [records, setRecords] = useState<RecordState>(START);
  const products = useMemo(() => withStatus(records), [records]);
  const latest = useRef(records);
  latest.current = records;
  const [cartItems, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('vi');

  // High-fidelity state-based router
  const [currentView, setCurrentView] = useState<ViewState>(() => viewFromUrl() ?? { type: 'homepage' });
  const [reportFor, setReportFor] = useState<string | null>(null);
  const [guide, setGuide] = useState<GuideDone>({ record: false, report: false, resolve: false });

  // View giữ bản chụp sản phẩm lúc bấm. Lấy lại từ products để trạng thái mới hiện ngay.
  const live = (product: Product) => products.find((p) => p.id === product.id) ?? product;
  // Giỏ luôn đọc giá và tồn kho mới nhất.
  const cart = cartItems.map((item) => ({ ...item, product: live(item.product) }));
  const mango = products.find((p) => p.id === 'p1');
  const openRecord = () => mango && setCurrentView({ type: 'evidence-detail', product: mango });

  // Đổi màn thì về đầu trang. Tải sẵn hai màn hay mở nhất khi máy rảnh.
  useEffect(() => { window.scrollTo(0, 0); }, [currentView]);
  useEffect(() => {
    const timer = setTimeout(() => { void loadProduct(); void loadGovernance(); }, 1500);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (currentView.type === 'evidence-detail') setGuide((g) => ({ ...g, record: true }));
  }, [currentView]);

  // Synchronize URL with View State for high-fidelity QR page routing
  useEffect(() => {
    const handleLocationChange = () => {
      const next = viewFromUrl();
      // Nút quay lại của trình duyệt: hết hash thì về trang chủ.
      setCurrentView((view) => next ?? (view.type === 'evidence-detail' || view.type === 'governance' ? { type: 'homepage' } : view));
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // Push state when view state changes
  useEffect(() => {
    if (currentView.type === 'evidence-detail' && currentView.product?.id === 'p1') {
      if (window.location.pathname !== BATCH_PATH && window.location.hash !== `#${BATCH_PATH}`) {
        window.history.pushState(null, '', `#${BATCH_PATH}`);
      }
      document.title = 'Xoài Cát Chu Đồng Tháp - Hồ sơ bằng chứng';
    } else if (currentView.type === 'governance') {
      if (window.location.hash !== '#governance') {
        window.history.pushState(null, '', '#governance');
      }
      document.title = 'GreenChain - Quản trị nền tảng';
    } else {
      if (window.location.pathname === BATCH_PATH || window.location.hash) {
        window.history.pushState(null, '', import.meta.env.BASE_URL);
      }
      document.title = 'GreenChain Market';
    }
  }, [currentView]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Order history portfolio state
  const [orders, setOrders] = useState<OrderHistoryItem[]>([
    {
      id: 'GC-ORD-2026-8941',
      items: [
        { product: startProduct('p1'), quantity: 2 },
        { product: startProduct('p3'), quantity: 1 }
      ],
      subtotal: 135000,
      total: 175800,
      deliveryTime: 'Giao buổi tối trong ngày',
      paymentMethod: 'MOMO',
      date: '28/06/2026',
      status: 'Delivered'
    }
  ]);
  
  // Advanced filters on storefront homepage catalog
  const [minEvidenceLevel, setMinEvidenceLevel] = useState<number>(4); // 4 means any, 1 means highest only
  const [statusFilter, setStatusFilter] = useState<string>('all'); // all, 'No changes', 'Corrected', 'Under Review'

  // Cart operations
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => addToCart(prev, live(product), quantity));
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    const product = products.find((p) => p.id === productId);
    if (product) setCart((prev) => addToCart(prev, product, delta));
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  /** Trả về false khi thao tác không hợp lệ hoặc không thay đổi gì, lúc đó nhật ký cũng không có dòng mới. */
  const act = (action: Action) => {
    const next = applyAction(records, action);
    if (next === records) return false;
    setRecords(next);
    if (action.type === 'resolve-complaint') setGuide((g) => ({ ...g, resolve: true }));
    return true;
  };

  const handleReport = ({ productId, stage, text }: Report) => {
    const target = products.find((p) => p.id === productId);
    if (!target) return;
    act({ type: 'file-complaint', productId, stage, text, actor: 'Người mua (bản chạy thử)' });
    setGuide((g) => ({ ...g, report: true }));
    setReportFor(null);
    // Mở hồ sơ để người gửi thấy trạng thái vừa đổi. Sản phẩm chưa có hồ sơ chi tiết thì mở trang sản phẩm.
    setCurrentView({ type: productId === 'p1' ? 'evidence-detail' : 'product-detail', product: target });
    // Trên điện thoại khung trạng thái nằm dưới phần tóm tắt, nên cuộn tới đó.
    if (window.innerWidth < 768) setTimeout(() => document.getElementById('status-title')?.scrollIntoView({ block: 'center' }), 60);
  };

  // Filter products based on storefront search inputs
  const filteredProducts = products.filter((p) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      productName(p, language).toLowerCase().includes(query) ||
      p.supplierName.toLowerCase().includes(query) ||
      productDescription(p, language).toLowerCase().includes(query) ||
      p.claims.some(c => c.title.toLowerCase().includes(query));

    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;

    const matchesEvidence = p.evidenceLevel <= minEvidenceLevel;

    const matchesStatus = statusFilter === 'all' || p.integrityStatus === statusFilter;

    return matchesSearch && matchesCategory && matchesEvidence && matchesStatus;
  });

  const handleScrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  };

  const handleNavigate = (view: any) => {
    setCurrentView(view);
  };

  return (
    <div className="min-h-screen bg-[#FFF7ED]/30 text-[#111827] flex flex-col font-sans">
      {/* GLOBAL NAVBAR / COMMERCIAL HEADER */}
      <Navbar
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        onCartOpen={() => setIsCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        currentViewType={currentView.type}
        activeCategoryKey={currentView.type === 'category' ? currentView.categoryKey : selectedCategory}
        onNavigate={handleNavigate}
        language={language}
        onLanguageChange={setLanguage}
      />

      {/* CORE ROUTING ENGINE */}
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-screen" role="status" aria-label={language === 'vi' ? 'Đang mở trang' : 'Loading'} />}>
        {currentView.type === 'homepage' && (
          <div className="flex-1">
            {/* 1. HERO COMMERCE BANNER */}
            <Hero 
              onShopDealsClick={() => handleScrollToId('catalog-anchor')}
              onTransparencyClick={openRecord}
              language={language}
            >
              <GuideSteps
                done={guide}
                language={language}
                onRecord={openRecord}
                onReport={() => setReportFor('p1')}
                onResolve={() => setCurrentView({ type: 'governance' })}
              />
            </Hero>

            {/* 2. CATEGORY NAVIGATION GRID */}
            <CategoryGrid 
              onSelectCategory={(cat, searchKey) => {
                setSearchQuery(searchKey || '');
                setCurrentView({ type: 'category', categoryKey: cat });
              }}
              activeCategory={selectedCategory}
              language={language}
            />

            {/* 3. MERCHANDISING: SHOP BY NEED */}
            <ShopByNeed 
              onSelectGroup={(cat, searchKey) => {
                setSearchQuery(searchKey || '');
                setCurrentView({ type: 'category', categoryKey: cat });
              }}
              language={language}
            />

            {/* 4. IMMUTABLE TRACEABILITY PREVIEW */}
            <div id="transparency-spotlight">
              <TransparencyPreview 
                language={language}
                status={mango?.integrityStatus ?? 'No changes'}
                onViewDetail={openRecord}
              />
            </div>

            {/* 5. EVIDENCE-BASED EXPLANATION STRIP */}
              <TrustStrip language={language} />

            {/* 6. FEATURED COOPERATIVE FARM SUPPLIERS */}
            <FeaturedSuppliers 
              products={products}
              onSelectSupplier={(supName) => {
                setSearchQuery(supName);
                setCurrentView({ type: 'category', categoryKey: 'all' });
              }}
              language={language}
            />

            {/* 7. DYNAMIC LIVE MARKET CATALOG (PRODUCT GRID) */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 space-y-8 bg-white border-t border-gray-100" id="catalog-anchor">
              
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-black text-[#15803D] block mb-1">{language === 'vi' ? 'Hàng mới về chợ' : 'Direct Procurement'}</span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#064E3B] ">
                    {language === 'vi' ? 'Sản phẩm tươi hôm nay' : 'Fresh Arrivals Today'}
                  </h3>
                  <p className="text-xs text-gray-600">
                    {language === 'vi'
                      ? `Đang hiển thị ${filteredProducts.length} sản phẩm sạch phù hợp bộ lọc.`
                      : `Showing ${filteredProducts.length} clean food items matching your active filters.`}
                  </p>
                </div>

                {/* RETAIL FILTER RIG (INTEGRITY + MIN EVIDENCE SELECTION) */}
                <div className="flex flex-wrap items-center gap-3">
                  
                  {/* Status Toggle Filter */}
                  <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
                    <Filter className="h-3.5 w-3.5 text-gray-600" />
                    <span className="text-xs font-black text-gray-600 ">{language === 'vi' ? 'Hồ sơ:' : 'Integrity:'}</span>
                    <select
                      aria-label={language === 'vi' ? 'Lọc theo trạng thái hồ sơ' : 'Filter by record status'}
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="text-xs bg-transparent border-none font-bold text-gray-800 focus:outline-none cursor-pointer"
                      id="status-filter-select"
                    >
                      <option value="all">{language === 'vi' ? 'Tất cả' : 'All Records'}</option>
                      <option value="No changes">{language === 'vi' ? 'Không thay đổi' : 'No Changes Detected'}</option>
                      <option value="Corrected">{language === 'vi' ? 'Có hiệu chỉnh' : 'Correction Available'}</option>
                      <option value="Under Review">{language === 'vi' ? 'Đang rà soát' : 'Under Review'}</option>
                    </select>
                  </div>

                  {/* Evidence Level Filter */}
                  <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" />
                    <span className="text-xs font-black text-gray-600 ">{language === 'vi' ? 'Bằng chứng:' : 'Min Evidence:'}</span>
                    <select
                      aria-label={language === 'vi' ? 'Lọc theo cấp bằng chứng' : 'Filter by evidence level'}
                      value={minEvidenceLevel}
                      onChange={(e) => setMinEvidenceLevel(Number(e.target.value))}
                      className="text-xs bg-transparent border-none font-bold text-gray-800 focus:outline-none cursor-pointer"
                      id="evidence-filter-select"
                    >
                      <option value={4}>{language === 'vi' ? 'Mọi cấp bằng chứng' : 'Any Evidence Level'}</option>
                      <option value={3}>{language === 'vi' ? 'Cấp 3 trở lên' : 'Level 3 or better'} ({language === 'vi' ? 'Ảnh / bản đồ GPS' : 'Photo / GPS Map'})</option>
                      <option value={2}>{language === 'vi' ? 'Cấp 2 trở lên' : 'Level 2 or better'} ({language === 'vi' ? 'Mẫu vật lý' : 'Physical Samples'})</option>
                      <option value={1}>{language === 'vi' ? 'Cấp 1' : 'Level 1'} ({language === 'vi' ? 'Chứng nhận độc lập / lab' : 'Independent certificate / Lab'})</option>
                    </select>
                  </div>

                  {/* Clear Active Filters */}
                  {(searchQuery || minEvidenceLevel !== 4 || statusFilter !== 'all') && (
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setMinEvidenceLevel(4);
                        setStatusFilter('all');
                      }}
                      className="text-xs font-bold text-[#BE123C] hover:underline flex items-center gap-1 bg-rose-50 px-3 py-2 rounded-lg"
                      id="reset-filters-btn"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>{language === 'vi' ? 'Xóa lọc' : 'Clear All'}</span>
                    </button>
                  )}

                </div>
              </div>

              {/* PRODUCT CATALOG GRID */}
              <div>
                {filteredProducts.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
                    {filteredProducts.map((p) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        onAddToCart={(prod) => handleAddToCart(prod, 1)}
                        onSelectProduct={(prod) => setCurrentView({ type: 'product-detail', product: prod })}
                        language={language}
                      />
                    ))}
                  </div>
                ) : (
                  /* NO RESULTS */
                  <div className="bg-gray-50/50 rounded-2xl border border-gray-200 py-16 px-6 text-center max-w-lg mx-auto space-y-4">
                    <h4 className="font-extrabold text-gray-900 text-sm ">{language === 'vi' ? 'Không tìm thấy sản phẩm phù hợp' : 'No Matching Clean Foods Found'}</h4>
                    <p className="text-xs text-gray-600 leading-relaxed font-sans">
                      {language === 'vi' ? 'Thử nới bộ lọc hoặc quay lại tất cả sản phẩm.' : 'Try broadening your filters or returning to all products.'}
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setMinEvidenceLevel(4);
                        setStatusFilter('all');
                      }}
                      className="bg-[#064E3B] hover:bg-emerald-950 text-white font-black text-xs px-6 py-3 rounded-xl cursor-pointer font-sans"
                    >
                      {language === 'vi' ? 'Đặt lại bộ lọc' : 'Reset filters'}
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {currentView.type === 'category' && (
          <CategoryListing
            categoryKey={currentView.categoryKey}
            products={products}
            onSelectProduct={(prod) => setCurrentView({ type: 'product-detail', product: prod })}
            onBack={() => setCurrentView({ type: 'homepage' })}
            onAddToCart={(prod) => handleAddToCart(prod, 1)}
            language={language}
          />
        )}

        {currentView.type === 'product-detail' && (
          <ProductDetailPage
            product={live(currentView.product)}
            onAddToCart={(prod, qty) => handleAddToCart(prod, qty)}
            onViewEvidence={(prod) => setCurrentView({ type: 'evidence-detail', product: prod })}
            onBack={() => setCurrentView({ type: 'homepage' })}
            onRelatedClick={(prod) => setCurrentView({ type: 'product-detail', product: prod })}
            products={products}
            language={language}
          />
        )}

        {currentView.type === 'evidence-detail' && (
          <EvidenceDetailModal
            product={live(currentView.product)}
            logs={records.logs.filter((log) => log.productId === currentView.product.id)}
            complaints={records.complaints.filter((c) => c.productId === currentView.product.id)}
            language={language}
            onReport={() => setReportFor(currentView.product.id)}
            onOpenGovernance={() => setCurrentView({ type: 'governance' })}
            onBack={() => setCurrentView({ type: 'product-detail', product: currentView.product })}
          />
        )}

        {currentView.type === 'checkout' && (
          <CheckoutPage
            cartItems={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onBackToShopping={() => setCurrentView({ type: 'homepage' })}
            onOrderPlaced={(newOrder) => {
              const { state, short } = placeOrder(latest.current, newOrder.items);
              if (short.length || state === latest.current) return short;
              setRecords(state);
              setOrders((prev) => [
                {
                  id: newOrder.id,
                  items: newOrder.items,
                  subtotal: newOrder.subtotal,
                  total: newOrder.total,
                  deliveryTime: newOrder.deliveryTime,
                  paymentMethod: newOrder.paymentMethod,
                  date: newOrder.date,
                  status: 'Preparing'
                },
                ...prev
              ]);
              setCurrentView({ type: 'orders' });
              return [];
            }}
            language={language}
          />
        )}

        {currentView.type === 'orders' && (
          <OrderHistoryPage
            orders={orders.map((o) => ({ ...o, items: o.items.map((it) => ({ ...it, product: live(it.product) })) }))}
            onSelectProduct={(prod) => setCurrentView({ type: 'product-detail', product: prod })}
            onViewEvidenceDetail={(prod) => setCurrentView({ type: 'evidence-detail', product: prod })}
            onReportSuspiciousClaim={(prod) => setReportFor(prod.id)}
            onBackToShopping={() => setCurrentView({ type: 'homepage' })}
            language={language}
          />
        )}

        {currentView.type === 'supplier-console' && (
          <SupplierConsole
            products={products}
            logs={records.logs}
            sold={records.sold}
            onAct={act}
            language={language}
          />
        )}

        {currentView.type === 'architecture' && (
          <ProposedArchitecture
            onBack={() => setCurrentView({ type: 'homepage' })}
          />
        )}

        {currentView.type === 'project-evaluation' && (
          <ProjectEvaluation onBack={() => setCurrentView({ type: 'homepage' })} />
        )}

        {currentView.type === 'governance' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-4">
              <button
                onClick={() => setCurrentView({ type: 'homepage' })}
                className="text-xs font-bold text-gray-600 hover:text-gray-800 flex items-center gap-1 cursor-pointer"
              >
                {language === 'vi' ? '← Quay lại chợ' : '← Back to Marketplace'}
              </button>
            </div>
            <GovernanceConsole
              products={products}
              logs={records.logs}
              complaints={records.complaints}
              onAct={act}
              onOpenRecord={openRecord}
            />
          </div>
        )}
        </Suspense>
      </main>

      {/* FOOTER */}
      <Footer 
        language={language}
        onSelectCategory={(cat) => {
          setCurrentView({ type: 'category', categoryKey: cat });
        }} 
        onOpenSupplierPortal={() => {
          setCurrentView({ type: 'supplier-console' });
        }}
        onOpenProposedArchitecture={() => {
          setCurrentView({ type: 'architecture' });
        }}
        onOpenProjectEvaluation={() => {
          setCurrentView({ type: 'project-evaluation' });
        }}
        onOpenGovernanceConsole={() => {
          setCurrentView({ type: 'governance' });
        }}
        onReport={() => setReportFor('p1')}
      />

      <ReportDialog products={products} productId={reportFor} language={language} onClose={() => setReportFor(null)} onSubmit={handleReport} />

      {/* DRAWER PORTALS */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onCheckoutRedirect={() => {
          setIsCartOpen(false);
          setCurrentView({ type: 'checkout' });
        }}
        language={language}
      />
    </div>
  );
}
