import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Ticket, Trash2, Truck, X } from 'lucide-react';
import { CartItem } from '../types';
import { Language } from '../lib/translation';
import { productName, productUnit } from '../lib/productCopy';
import MarketImage from './MarketImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onCheckoutRedirect: () => void;
  language?: Language;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutRedirect,
  language = 'vi',
}: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [promoMessage, setPromoMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const isVi = language === 'vi';

  if (!isOpen) return null;

  const itemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 250000;
  const shippingCost = subtotal === 0 || subtotal >= freeShippingThreshold ? 0 : 30000;
  const appliedDiscount = subtotal * discountAmount;
  const tax = subtotal * 0.08;
  const total = subtotal - appliedDiscount + shippingCost + tax;

  const evidenceIndex = cartItems.length
    ? Math.round(cartItems.reduce((acc, item) => {
      const weight = item.product.evidenceCoverage === 'Highest' ? 100 : item.product.evidenceCoverage === 'Medium' ? 70 : item.product.evidenceCoverage === 'Basic' ? 40 : 10;
      return acc + weight * item.quantity;
    }, 0) / itemsCount)
    : 0;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.trim().toLowerCase() === 'greenfit') {
      setDiscountAmount(0.15);
      setPromoMessage({ text: isVi ? 'Đã áp dụng mã giảm 15% cho giỏ hàng.' : 'Promo code applied. You saved 15%.', isError: false });
    } else {
      setPromoMessage({ text: isVi ? 'Mã chưa đúng. Dùng GREENFIT để giảm 15%.' : 'Invalid code. Use GREENFIT for 15% off.', isError: true });
    }
    setTimeout(() => setPromoMessage(null), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-gray-900/60 backdrop-blur-xs flex justify-end">
      <button className="absolute inset-0 cursor-default" onClick={onClose} aria-label={isVi ? 'Đóng giỏ hàng' : 'Close cart'} />

      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-slide-in-right">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#064E3B]" />
            <span className="font-extrabold text-lg text-[#064E3B] uppercase">{isVi ? 'Giỏ hàng' : 'Your basket'}</span>
            <span className="bg-emerald-50 text-[#064E3B] text-xs font-black px-2.5 py-0.5 rounded-full">
              {itemsCount} {isVi ? 'món' : itemsCount === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button onClick={onClose} className="h-8 w-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100" aria-label={isVi ? 'Đóng giỏ hàng' : 'Close cart'}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <ShoppingBag className="h-10 w-10 text-gray-300" />
              <h3 className="text-sm font-black text-gray-900 uppercase">{isVi ? 'Giỏ hàng đang trống' : 'Your basket is empty'}</h3>
              <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
                {isVi
                  ? 'Chọn thêm trái cây, rau củ và thực phẩm sạch có hồ sơ bằng chứng đi kèm.'
                  : 'Browse fresh produce and build a basket with evidence-backed supplier claims.'}
              </p>
              <button onClick={onClose} className="bg-[#064E3B] text-white font-black uppercase text-[10px] tracking-wider py-2.5 px-5 rounded-lg hover:bg-emerald-950">
                {isVi ? 'Tiếp tục mua hàng' : 'Explore market'}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-orange-50 p-3 rounded-lg border border-orange-100">
                {shippingCost === 0 ? (
                  <div className="flex items-center gap-2 text-xs text-emerald-800 font-bold">
                    <Truck className="h-4 w-4 text-[#16A34A]" />
                    <span>{isVi ? 'Bạn đã đủ điều kiện miễn phí giao hàng.' : 'You have earned free delivery.'}</span>
                  </div>
                ) : (
                  <div className="space-y-1.5 text-[10px]">
                    <div className="flex justify-between font-bold text-amber-900 uppercase gap-3">
                      <span>{isVi ? `Mua thêm ${(freeShippingThreshold - subtotal).toLocaleString('vi-VN')}đ để miễn phí giao hàng` : `Add ${(freeShippingThreshold - subtotal).toLocaleString('vi-VN')}đ for free delivery`}</span>
                      <span>{subtotal.toLocaleString('vi-VN')}đ / {freeShippingThreshold.toLocaleString('vi-VN')}đ</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: `${Math.min((subtotal / freeShippingThreshold) * 100, 100)}%` }} />
                    </div>
                  </div>
                )}
              </div>

              <div className="divide-y divide-gray-100">
                {cartItems.map((item) => {
                  const name = productName(item.product, language);
                  const unit = productUnit(item.product, language);
                  return (
                    <div key={item.product.id} className="py-3 flex gap-3">
                      <MarketImage
                        src={item.product.image}
                        alt={name}
                        fallbackLabel={item.product.id === 'p1' ? 'Xoài' : 'SP'}
                        tone="produce"
                        className="h-14 w-14 rounded-lg border border-gray-100 shrink-0 overflow-hidden object-cover"
                      />
                      <div className="flex-1 space-y-0.5 min-w-0">
                        <h4 className="text-xs font-black text-gray-900 line-clamp-1 uppercase">{name}</h4>
                        <p className="text-[10px] text-gray-400">
                          {item.product.supplierName} • {item.product.price.toLocaleString('vi-VN')}đ/{unit}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                            <button onClick={() => onUpdateQuantity(item.product.id, -1)} className="h-6 w-6 flex items-center justify-center text-gray-500 hover:bg-gray-50" aria-label={isVi ? 'Giảm số lượng' : 'Decrease quantity'}>
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="text-[10px] font-bold px-2 text-gray-800 min-w-5 text-center">{item.quantity}</span>
                            <button onClick={() => onUpdateQuantity(item.product.id, 1)} className="h-6 w-6 flex items-center justify-center text-gray-500 hover:bg-gray-50" aria-label={isVi ? 'Tăng số lượng' : 'Increase quantity'}>
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button onClick={() => onRemoveItem(item.product.id)} className="h-6 w-6 text-gray-400 hover:text-rose-600 flex items-center justify-center rounded-lg hover:bg-rose-50" title={isVi ? 'Xóa sản phẩm' : 'Remove item'}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right text-xs font-black text-gray-900 shrink-0">
                        {(item.product.price * item.quantity).toLocaleString('vi-VN')}đ
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-emerald-50 rounded-lg p-3.5 border border-emerald-900/10 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-[#064E3B] uppercase tracking-wider block">
                    {isVi ? 'Mức độ bằng chứng trong giỏ' : 'Cart evidence coverage'}
                  </span>
                  <span className="text-xs font-black text-[#16A34A]">{evidenceIndex}%</span>
                </div>
                <div className="w-full h-2 bg-emerald-100 rounded-full overflow-hidden">
                  <div className="bg-[#16A34A] h-full rounded-full" style={{ width: `${evidenceIndex}%` }} />
                </div>
                <p className="text-[10px] text-emerald-800/80 leading-tight">
                  {evidenceIndex >= 80
                    ? isVi ? 'Giỏ hàng có nhiều sản phẩm kèm hồ sơ theo lô và kết quả kiểm tra rõ ràng.' : 'This basket includes strong batch records and clear inspection evidence.'
                    : evidenceIndex >= 50
                      ? isVi ? 'Một số sản phẩm có bằng chứng tốt. Bạn vẫn nên xem kỹ các tuyên bố tự khai.' : 'Good balance. Consider inspecting self-declared claims before checkout.'
                      : isVi ? 'Một số tuyên bố trong giỏ còn dựa trên tự khai hoặc bằng chứng cơ bản.' : 'Several claims rely on self-declared or basic evidence.'}
                </p>
              </div>
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="p-4 bg-gray-50 border-t border-gray-100 space-y-4">
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <Ticket className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                <input
                  type="text"
                  placeholder={isVi ? 'Mã giảm giá (GREENFIT)' : 'Promo code (GREENFIT)'}
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-gray-200 bg-white uppercase font-black text-gray-700"
                />
              </div>
              <button type="submit" className="bg-[#064E3B] hover:bg-emerald-950 text-white font-black text-xs px-4 py-1.5 rounded-lg">
                {isVi ? 'Áp dụng' : 'Apply'}
              </button>
            </form>

            {promoMessage && (
              <p className={`text-[10px] font-bold uppercase ${promoMessage.isError ? 'text-rose-600' : 'text-[#16A34A]'}`}>
                {promoMessage.text}
              </p>
            )}

            <div className="space-y-1.5 text-xs text-gray-600 font-bold">
              <div className="flex justify-between"><span>{isVi ? 'Tạm tính:' : 'Subtotal:'}</span><span className="text-gray-900">{subtotal.toLocaleString('vi-VN')}đ</span></div>
              {appliedDiscount > 0 && <div className="flex justify-between text-emerald-700"><span>{isVi ? 'Giảm giá (15%):' : 'Promo discount (15%):'}</span><span>-{appliedDiscount.toLocaleString('vi-VN')}đ</span></div>}
              <div className="flex justify-between"><span>{isVi ? 'Giao hàng:' : 'Delivery:'}</span><span className="text-gray-900">{shippingCost === 0 ? (isVi ? 'Miễn phí' : 'Free') : `${shippingCost.toLocaleString('vi-VN')}đ`}</span></div>
              <div className="flex justify-between"><span>VAT (8%):</span><span className="text-gray-900">{tax.toLocaleString('vi-VN')}đ</span></div>
              <div className="flex justify-between text-sm font-black text-gray-900 pt-1.5 border-t border-dashed border-gray-200">
                <span>{isVi ? 'Tổng cộng:' : 'Total:'}</span>
                <span className="text-[#064E3B]">{total.toLocaleString('vi-VN')}đ</span>
              </div>
            </div>

            <button onClick={onCheckoutRedirect} className="w-full bg-[#064E3B] hover:bg-emerald-950 text-white font-black py-3 rounded-lg flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/10 uppercase tracking-wider text-xs" id="checkout-btn">
              <span>{isVi ? 'Thanh toán an toàn' : 'Proceed to checkout'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
