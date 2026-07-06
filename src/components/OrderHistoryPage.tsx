import React, { useState } from 'react';
import { AlertTriangle, ArrowLeft, Package, ShieldCheck } from 'lucide-react';
import { Product } from '../types';
import { Language } from '../lib/translation';
import { productName } from '../lib/productCopy';
import MarketImage from './MarketImage';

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

interface OrderHistoryPageProps {
  orders: OrderHistoryItem[];
  onSelectProduct: (product: Product) => void;
  onViewEvidenceDetail: (product: Product) => void;
  onReportSuspiciousClaim: (product: Product) => void;
  onBackToShopping: () => void;
  language?: Language;
}

export default function OrderHistoryPage({
  orders,
  onViewEvidenceDetail,
  onReportSuspiciousClaim,
  onBackToShopping,
  language = 'vi',
}: OrderHistoryPageProps) {
  const [selectedOrder, setSelectedOrder] = useState<string | null>(orders[0]?.id ?? null);
  const isVi = language === 'vi';

  const statusLabel = (status: OrderHistoryItem['status']) => {
    if (!isVi) return status;
    if (status === 'Delivered') return 'Đã giao';
    if (status === 'In Transit') return 'Đang giao';
    return 'Đang chuẩn bị';
  };

  const coverageLabel = (coverage: Product['evidenceCoverage']) => {
    if (!isVi) return coverage;
    if (coverage === 'Highest') return 'Độ phủ cao';
    if (coverage === 'Medium') return 'Độ phủ trung bình';
    if (coverage === 'Basic') return 'Bằng chứng cơ bản';
    return 'Tự khai báo';
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200 mb-8">
          <div>
            <button onClick={onBackToShopping} className="flex items-center gap-1.5 text-xs font-black text-gray-500 hover:text-[#064E3B] uppercase tracking-wider mb-2">
              <ArrowLeft className="h-4 w-4" />
              <span>{isVi ? 'Quay lại chợ' : 'Back to market'}</span>
            </button>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900 uppercase tracking-tight">
              {isVi ? 'Lịch sử đơn hàng và bằng chứng' : 'Order and evidence history'}
            </h1>
            <p className="text-xs text-gray-500 font-medium">
              {isVi
                ? 'Xem lại đơn đã mua, hồ sơ lô hàng và các mốc bằng chứng liên quan.'
                : 'Review purchased items, batch records, and related evidence timelines.'}
            </p>
          </div>

          <div className="bg-white px-4 py-3 border border-gray-200 rounded-lg text-center shrink-0">
            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{isVi ? 'Tài khoản' : 'Account'}</p>
            <p className="text-sm font-black text-emerald-900">{isVi ? 'Đang hoạt động' : 'Active'}</p>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center max-w-md mx-auto space-y-4">
            <Package className="h-10 w-10 text-gray-300 mx-auto" />
            <h3 className="text-sm font-black text-gray-900 uppercase">{isVi ? 'Chưa có đơn hàng' : 'No orders yet'}</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              {isVi
                ? 'Sau khi thanh toán, đơn hàng và hồ sơ bằng chứng của sản phẩm sẽ xuất hiện tại đây.'
                : 'After checkout, order details and product evidence records will appear here.'}
            </p>
            <button onClick={onBackToShopping} className="bg-[#064E3B] text-white font-black text-xs uppercase px-5 py-2.5 rounded-lg hover:bg-emerald-950">
              {isVi ? 'Bắt đầu mua hàng' : 'Start shopping'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-xs font-black text-gray-400 uppercase tracking-wider block mb-2">
                {isVi ? 'Đơn đã ghi nhận' : 'Recorded orders'}
              </h2>

              <div className="space-y-4">
                {orders.map((order) => {
                  const isSelected = selectedOrder === order.id;
                  return (
                    <button
                      type="button"
                      key={order.id}
                      onClick={() => setSelectedOrder(order.id)}
                      className={`w-full text-left bg-white border p-5 rounded-lg hover:shadow-sm transition-all ${isSelected ? 'border-emerald-800 ring-2 ring-emerald-50' : 'border-gray-200'}`}
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1 min-w-0">
                          <span className="text-[10px] font-bold uppercase text-gray-400 block truncate">{isVi ? 'Mã đơn' : 'Order ID'}: {order.id}</span>
                          <p className="text-xs font-black text-[#064E3B]">{order.date}</p>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase ${order.status === 'Delivered' ? 'bg-emerald-100 text-emerald-900' : 'bg-blue-100 text-blue-900'}`}>
                          {statusLabel(order.status)}
                        </span>
                      </div>

                      <div className="mt-4 space-y-2">
                        {order.items.slice(0, 3).map((it) => (
                          <div key={it.product.id} className="flex items-center justify-between text-xs font-semibold text-gray-700 gap-3">
                            <span className="truncate max-w-[220px]">{productName(it.product, language)} (x{it.quantity})</span>
                            <span className="text-[11px] text-gray-400 truncate">Batch: BATCH-{it.product.id.toUpperCase()}-2026</span>
                          </div>
                        ))}
                        {order.items.length > 3 && (
                          <p className="text-[10px] text-gray-400 italic">+ {order.items.length - 3} {isVi ? 'sản phẩm khác' : 'more items'}</p>
                        )}
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-600">
                        <span>{isVi ? 'Đã thanh toán:' : 'Total paid:'}</span>
                        <span className="text-gray-900 text-sm font-black">{order.total.toLocaleString('vi-VN')}đ</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-xs font-black text-gray-400 uppercase tracking-wider block mb-2">
                {isVi ? 'Chi tiết bằng chứng trong đơn' : 'Order evidence details'}
              </h2>

              {selectedOrder ? (
                (() => {
                  const activeOrder = orders.find((order) => order.id === selectedOrder);
                  if (!activeOrder) return null;

                  return (
                    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm space-y-6">
                      <div className="border-b border-gray-100 pb-4 space-y-1">
                        <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider">
                          {isVi ? 'Đang xem đơn' : 'Viewing order'}
                        </span>
                        <h3 className="font-black text-gray-900 uppercase text-sm leading-tight">{activeOrder.id}</h3>
                        <p className="text-xs text-gray-500">
                          {isVi ? 'Khung giao hàng' : 'Delivery target'}: <strong className="text-gray-800">{activeOrder.deliveryTime}</strong>
                        </p>
                      </div>

                      <div className="space-y-4">
                        <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-wider">
                          {isVi ? 'Lô hàng có thể xem bằng chứng' : 'Inspectable food batches'}
                        </h4>

                        {activeOrder.items.map((it) => {
                          const name = productName(it.product, language);
                          return (
                            <div key={it.product.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-3.5">
                              <div className="flex items-start gap-3">
                                <MarketImage
                                  src={it.product.image}
                                  alt={name}
                                  fallbackLabel={it.product.id === 'p1' ? 'Xoài' : 'SP'}
                                  tone="produce"
                                  className="h-10 w-10 rounded-lg border border-gray-100 shrink-0 overflow-hidden object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                  <span className="block text-xs font-black text-gray-900 truncate uppercase leading-tight">{name}</span>
                                  <span className="block text-[10px] text-gray-400 mt-0.5">
                                    Batch ID: <strong className="text-gray-700">BATCH-{it.product.id.toUpperCase()}-2026</strong>
                                  </span>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[10px] font-bold">
                                <div className="flex items-center gap-1 text-[#064E3B]">
                                  <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
                                  <span>{isVi ? 'Cấp bằng chứng' : 'Evidence level'}: {it.product.claims[0]?.evidence.level ? (isVi ? `Cấp ${it.product.claims[0].evidence.level}` : `Level ${it.product.claims[0].evidence.level}`) : (isVi ? 'Tự khai' : 'Self-declared')}</span>
                                </div>
                                <span className="text-gray-400 font-medium">{isVi ? 'Độ phủ' : 'Coverage'}: {coverageLabel(it.product.evidenceCoverage)}</span>
                              </div>

                              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-200/50">
                                <button onClick={() => onViewEvidenceDetail(it.product)} className="bg-[#064E3B] hover:bg-emerald-950 text-white py-2 px-3 rounded-lg text-[10px] font-black uppercase text-center">
                                  {isVi ? 'Xem bằng chứng' : 'View batch evidence'}
                                </button>
                                <button onClick={() => onReportSuspiciousClaim(it.product)} className="border border-red-200 text-red-600 hover:bg-red-50 py-2 px-3 rounded-lg text-[10px] font-black uppercase text-center flex items-center justify-center gap-1">
                                  <AlertTriangle className="h-3 w-3" />
                                  <span>{isVi ? 'Báo cáo nghi vấn' : 'Report claim'}</span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="bg-white border border-gray-200 rounded-lg p-8 text-center text-gray-400">
                  <p className="text-xs font-bold uppercase tracking-wider">
                    {isVi ? 'Chọn một đơn hàng để xem bằng chứng sản phẩm.' : 'Select an order to inspect product evidence records.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
