import React, { lazy, Suspense, useState, useEffect } from 'react';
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

// Phase 2 components
import CategoryListing from './components/CategoryListing';
import ProductDetailPage from './components/ProductDetailPage';
import EvidenceDetailModal from './components/EvidenceDetailModal';
import CheckoutPage from './components/CheckoutPage';
import OrderHistoryPage from './components/OrderHistoryPage';
import SupplierConsole from './components/SupplierConsole';
import ProposedArchitecture from './components/ProposedArchitecture';
import GovernanceConsole from './components/GovernanceConsole';

import { Product, CartItem, AuditLog } from './types';
import { PRODUCTS, INITIAL_AUDIT_LOGS } from './data';
import { ShieldCheck, Filter, X } from 'lucide-react';
import { TRANSLATIONS, Language } from './lib/translation';
import { productDescription, productName } from './lib/productCopy';

// Trang này kéo theo Recharts nên chỉ tải khi người dùng mở.
const ProjectEvaluation = lazy(() => import('./components/ProjectEvaluation'));

// Dùng hash để app chạy được trong thư mục con và trên host tĩnh.
const BATCH_PATH = '/traceability/BATCH-MANGO-20260615-001';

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

export default function App() {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('vi');

  // High-fidelity state-based router
  const [currentView, setCurrentView] = useState<ViewState>({ type: 'homepage' });

  // Synchronize URL with View State for high-fidelity QR page routing
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      if (
        path === BATCH_PATH ||
        hash === `#${BATCH_PATH}` ||
        hash === '#traceability/BATCH-MANGO-20260615-001'
      ) {
        const mango = products.find(p => p.id === 'p1');
        if (mango) {
          setCurrentView({ type: 'evidence-detail', product: mango });
        }
      } else if (hash === '#governance' || hash === '#/governance') {
        setCurrentView({ type: 'governance' });
      }
    };

    // Run on mount
    handleLocationChange();

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, [products]);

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
        { product: PRODUCTS.find(p => p.id === 'p1') || PRODUCTS[0], quantity: 2 },
        { product: PRODUCTS.find(p => p.id === 'p3') || PRODUCTS[2], quantity: 1 }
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
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.product.id === productId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Live record log creation
  const handleAddAuditLog = (logData: Omit<AuditLog, 'id' | 'date' | 'hash'>) => {
    const timestamp = new Date().toISOString().slice(0, 10);
    const mockHash = Array.from({ length: 32 }, () => 
      Math.floor(Math.random() * 16).toString(16)
    ).join('');

    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      productId: logData.productId,
      productName: logData.productName,
      date: timestamp,
      type: logData.type,
      description: logData.description,
      actor: logData.actor,
      hash: mockHash
    };

    setAuditLogs((prevLogs) => [newLog, ...prevLogs]);
  };

  const handleUpdateProductStatus = (productId: string, status: Product['integrityStatus']) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p.id === productId ? { ...p, integrityStatus: status } : p
      )
    );
  };

  // Dispute trigger from detail modal
  const handleRaiseDispute = (productId: string, claimId: string, text: string) => {
    const targetProd = products.find(p => p.id === productId);
    if (!targetProd) return;

    handleAddAuditLog({
      productId,
      productName: targetProd.name,
      type: 'Dispute Filed',
      description: `Người dùng báo cáo điểm không khớp trong tuyên bố. Lý do: ${text}`,
      actor: 'Hội đồng người tiêu dùng độc lập (đã đăng ký)'
    });

    handleUpdateProductStatus(productId, 'Under Review');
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

    const highestLevelOnProduct = Math.min(...p.claims.map(c => c.evidence.level));
    const matchesEvidence = highestLevelOnProduct <= minEvidenceLevel;

    const matchesStatus = statusFilter === 'all' || p.integrityStatus === statusFilter;

    return matchesSearch && matchesCategory && matchesEvidence && matchesStatus;
  });

  const handleScrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigate = (view: any) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
      <div className="flex-1">
        {currentView.type === 'homepage' && (
          <main className="flex-1 animate-fade-in">
            {/* 1. HERO COMMERCE BANNER */}
            <Hero 
              onShopDealsClick={() => handleScrollToId('catalog-anchor')}
              onTransparencyClick={() => handleScrollToId('transparency-spotlight')}
              language={language}
            />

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
                onViewDetail={() => {
                  const mango = products.find(p => p.id === 'p1');
                  if (mango) setCurrentView({ type: 'product-detail', product: mango });
                }}
              />
            </div>

            {/* 5. EVIDENCE-BASED EXPLANATION STRIP */}
              <TrustStrip language={language} />

            {/* 6. FEATURED COOPERATIVE FARM SUPPLIERS */}
            <FeaturedSuppliers 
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
                  <span className="text-[10px] font-black text-[#16A34A] uppercase tracking-widest block mb-1">{language === 'vi' ? 'Hàng mới về chợ' : 'Direct Procurement'}</span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#064E3B] uppercase">
                    {language === 'vi' ? 'Sản phẩm tươi hôm nay' : 'Fresh Arrivals Today'}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {language === 'vi'
                      ? `Đang hiển thị ${filteredProducts.length} sản phẩm sạch phù hợp bộ lọc.`
                      : `Showing ${filteredProducts.length} clean food items matching your active filters.`}
                  </p>
                </div>

                {/* RETAIL FILTER RIG (INTEGRITY + MIN EVIDENCE SELECTION) */}
                <div className="flex flex-wrap items-center gap-3">
                  
                  {/* Status Toggle Filter */}
                  <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
                    <Filter className="h-3.5 w-3.5 text-gray-400" />
                    <span className="text-[10px] font-black text-gray-400 uppercase">{language === 'vi' ? 'Hồ sơ:' : 'Integrity:'}</span>
                    <select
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
                    <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
                    <span className="text-[10px] font-black text-gray-400 uppercase">{language === 'vi' ? 'Bằng chứng:' : 'Min Evidence:'}</span>
                    <select
                      value={minEvidenceLevel}
                      onChange={(e) => setMinEvidenceLevel(Number(e.target.value))}
                      className="text-xs bg-transparent border-none font-bold text-gray-800 focus:outline-none cursor-pointer"
                      id="evidence-filter-select"
                    >
                      <option value={4}>{language === 'vi' ? 'Mọi cấp bằng chứng' : 'Any Evidence Level'}</option>
                      <option value={3}>Level 3+ ({language === 'vi' ? 'Ảnh / bản đồ GPS' : 'Photo / GPS Map'})</option>
                      <option value={2}>Level 2+ ({language === 'vi' ? 'Mẫu vật lý' : 'Physical Samples'})</option>
                      <option value={1}>Level 1 ({language === 'vi' ? 'Chứng nhận độc lập / lab' : 'Independent certificate / Lab'})</option>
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
                      className="text-xs font-bold text-[#E11D48] hover:underline flex items-center gap-1 bg-rose-50 px-3 py-2 rounded-lg"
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
                  <div className="bg-gray-50/50 rounded-2xl border border-gray-200 py-16 px-6 text-center max-w-lg mx-auto space-y-4 font-mono">
                    <span className="text-4xl block">{language === 'vi' ? 'Tìm kiếm' : 'Search'}</span>
                    <h4 className="font-extrabold text-gray-900 text-sm uppercase">{language === 'vi' ? 'Không tìm thấy sản phẩm phù hợp' : 'No Matching Clean Foods Found'}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed font-sans">
                      {language === 'vi' ? 'Thử nới bộ lọc hoặc quay lại tất cả sản phẩm.' : 'Try broadening your filters or returning to all products.'}
                    </p>
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setMinEvidenceLevel(4);
                        setStatusFilter('all');
                      }}
                      className="bg-[#064E3B] hover:bg-emerald-950 text-white font-black text-xs px-6 py-3 rounded-xl uppercase tracking-wider cursor-pointer font-sans"
                    >
                      {language === 'vi' ? 'Đặt lại bộ lọc' : 'Reset filters'}
                    </button>
                  </div>
                )}
              </div>

            </div>
          </main>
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
            product={currentView.product}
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
            product={currentView.product}
            language={language}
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
            }}
            language={language}
          />
        )}

        {currentView.type === 'orders' && (
          <OrderHistoryPage
            orders={orders}
            onSelectProduct={(prod) => setCurrentView({ type: 'product-detail', product: prod })}
            onViewEvidenceDetail={(prod) => setCurrentView({ type: 'evidence-detail', product: prod })}
            onReportSuspiciousClaim={(prod) => {
              handleRaiseDispute(prod.id, prod.claims[0]?.id || 'claim1', 'Người mua báo cáo tuyên bố môi trường đáng nghi.');
              alert('Báo cáo nghi vấn đã được ghi nhận để đội quản trị nền tảng rà soát bằng chứng.');
            }}
            onBackToShopping={() => setCurrentView({ type: 'homepage' })}
            language={language}
          />
        )}

        {currentView.type === 'supplier-console' && (
          <SupplierConsole
            products={products}
            onAddProduct={(newProd) => setProducts((prev) => [newProd, ...prev])}
            onUpdateProduct={(updatedProd) => {
              setProducts((prev) => prev.map((p) => p.id === updatedProd.id ? updatedProd : p));
            }}
            auditLogs={auditLogs}
            onAddAuditLog={(newLog) => setAuditLogs((prev) => [newLog, ...prev])}
            language={language}
          />
        )}

        {currentView.type === 'architecture' && (
          <ProposedArchitecture
            onBack={() => setCurrentView({ type: 'homepage' })}
          />
        )}

        {currentView.type === 'project-evaluation' && (
          <Suspense fallback={<div className="min-h-screen" />}>
            <ProjectEvaluation onBack={() => setCurrentView({ type: 'homepage' })} />
          </Suspense>
        )}

        {currentView.type === 'governance' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-4">
              <button
                onClick={() => setCurrentView({ type: 'homepage' })}
                className="text-xs font-bold text-gray-500 hover:text-gray-800 uppercase tracking-wider flex items-center gap-1 cursor-pointer"
              >
                {language === 'vi' ? '← Quay lại chợ' : '← Back to Marketplace'}
              </button>
            </div>
            <GovernanceConsole
              products={products}
              auditLogs={auditLogs}
              onAddAuditLog={handleAddAuditLog}
              onUpdateProductStatus={handleUpdateProductStatus}
            />
          </div>
        )}
      </div>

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
        onReportFiled={(msg) => {
          handleAddAuditLog({
            productId: 'p1',
            productName: 'Xoài Cát Chu Đồng Tháp',
            type: 'Dispute Filed',
            description: msg,
            actor: 'Người giám sát cộng đồng (ẩn danh)'
          });
        }}
      />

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
