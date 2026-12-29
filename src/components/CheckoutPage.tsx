import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, Coins, CreditCard, Landmark, ShieldCheck, ShoppingBag, WalletCards } from 'lucide-react';
import { CartItem } from '../types';
import { type Shortage, validPhone } from '../lib/orders';
import { Language } from '../lib/translation';
import { productName } from '../lib/productCopy';
import MarketImage from './MarketImage';

interface CheckoutPageProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onBackToShopping: () => void;
  onOrderPlaced: (order: {
    id: string;
    items: CartItem[];
    subtotal: number;
    total: number;
    deliveryTime: string;
    paymentMethod: string;
    date: string;
  }) => Shortage[];
  language?: Language;
}

export default function CheckoutPage({
  cartItems,
  onClearCart,
  onBackToShopping,
  onOrderPlaced,
  language = 'vi',
}: CheckoutPageProps) {
  const isVi = language === 'vi';
  const [name, setName] = useState('Nguyễn Quang Huy');
  const [phone, setPhone] = useState('+84 901 234 567');
  const [address, setAddress] = useState('128 Điện Biên Phủ, Phường 15, Bình Thạnh');
  const [deliverySlot, setDeliverySlot] = useState('Giao nhanh trong 2 giờ hôm nay');
  const [paymentMethod, setPaymentMethod] = useState('momo');
  const [problem, setProblem] = useState<string | null>(null);
  const phoneOk = validPhone(phone);
  const [phoneChecked, setPhoneChecked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = useMemo(() => cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0), [cartItems]);
  const shippingCost = subtotal === 0 || subtotal >= 250000 ? 0 : 30000;
  const tax = subtotal * 0.08;
  const total = subtotal + shippingCost + tax;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    setProblem(null);
    setPhoneChecked(true);
    if (!phoneOk) {
      document.getElementById('checkout-phone')?.focus();
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const short = onOrderPlaced({
        id: `GC-ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        items: [...cartItems],
        subtotal,
        total,
        deliveryTime: deliverySlot,
        paymentMethod: paymentMethod.toUpperCase(),
        date: new Date().toLocaleDateString('vi-VN'),
      });
      if (short.length) {
        const names = short.map(({ productId, left }) => {
          const item = cartItems.find((x) => x.product.id === productId)!;
          return isVi ? `${productName(item.product, 'vi')} chỉ còn ${left}` : `${productName(item.product, 'en')}: ${left} left`;
        });
        setProblem(isVi ? `Chưa đặt được: ${names.join(', ')}. Hãy giảm số lượng trong giỏ.` : `Order not placed. ${names.join(', ')}. Please lower the quantity in your basket.`);
        return;
      }
      onClearCart();
    }, 900);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <button onClick={onBackToShopping} className="flex items-center gap-1.5 text-xs font-black text-gray-600 hover:text-[#064E3B] mb-2">
            <ArrowLeft className="h-4 w-4" />
            <span>{isVi ? 'Quay lại chợ' : 'Back to marketplace'}</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            {isVi ? 'Thanh toán' : 'Checkout'}
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-12 text-center max-w-md mx-auto space-y-4 shadow-xs">
            <ShoppingBag className="h-10 w-10 text-gray-300 mx-auto" />
            <h3 className="text-sm font-black text-gray-900 ">{isVi ? 'Giỏ hàng đang trống' : 'Your cart is empty'}</h3>
            <p className="text-xs text-gray-600 leading-relaxed">{isVi ? 'Hãy thêm trái cây, rau củ hoặc thực phẩm sạch vào giỏ trước khi thanh toán.' : 'Add clean-food items before checking out.'}</p>
            <button onClick={onBackToShopping} className="bg-[#064E3B] text-white font-black text-xs px-5 py-2.5 rounded-md hover:bg-emerald-950">
              {isVi ? 'Bắt đầu mua hàng' : 'Start shopping'}
            </button>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <section className="bg-white border border-gray-200 rounded-lg p-6 shadow-xs space-y-4">
                <h2 className="text-sm font-black text-gray-900 pb-3 border-b border-gray-100">
                  <span className="text-[#15803D]">1.</span> {isVi ? 'Thông tin giao hàng' : 'Delivery information'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold text-gray-700">
                  <label className="space-y-1.5">
                    <span className="text-xs font-black text-gray-600">{isVi ? 'Người nhận' : 'Recipient'}</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none focus:ring-2 focus:ring-[#16A34A] text-xs font-bold" />
                  </label>
                  <label className="space-y-1.5">
                    <span className="text-xs font-black text-gray-600">{isVi ? 'Số điện thoại' : 'Phone'}</span>
                    <input id="checkout-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} onBlur={() => setPhoneChecked(true)} required aria-invalid={phoneChecked && !phoneOk} aria-describedby="checkout-phone-note" className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none focus:ring-2 focus:ring-[#16A34A] text-xs font-bold" />
                    <span id="checkout-phone-note" role="status" className="block text-sm font-semibold text-rose-800">
                      {phoneChecked && !phoneOk ? (isVi ? 'Số điện thoại chưa đúng. Ví dụ: 0901 234 567.' : 'This phone number is not valid. Example: 0901 234 567.') : ''}
                    </span>
                  </label>
                  <label className="sm:col-span-2 space-y-1.5">
                    <span className="text-xs font-black text-gray-600">{isVi ? 'Địa chỉ' : 'Address'}</span>
                    <input value={address} onChange={(e) => setAddress(e.target.value)} required className="w-full p-2.5 border border-gray-200 bg-gray-50/50 rounded-md focus:outline-none focus:ring-2 focus:ring-[#16A34A] text-xs font-bold" />
                  </label>
                  <div className="sm:col-span-2 space-y-1.5">
                    <span className="text-xs font-black text-gray-600">{isVi ? 'Khung giờ giao hàng' : 'Delivery time'}</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {['Giao nhanh trong 2 giờ hôm nay', 'Giao buổi tối 18:00 - 20:00'].map((slot) => (
                        <button key={slot} type="button" onClick={() => setDeliverySlot(slot)} className={`p-3 rounded-md border text-left font-bold transition-all flex items-center justify-between ${deliverySlot === slot ? 'bg-emerald-50 border-[#16A34A] text-emerald-950' : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-700'}`}>
                          <span>{slot}</span>
                          {deliverySlot === slot && <Check className="h-4 w-4 text-[#15803D]" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              <section className="bg-white border border-gray-200 rounded-lg p-6 shadow-xs space-y-4">
                <h2 className="text-sm font-black text-gray-900 pb-3 border-b border-gray-100">
                  <span className="text-[#15803D]">2.</span> {isVi ? 'Phương thức thanh toán' : 'Payment method'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {[
                    { key: 'momo', title: 'MoMo Wallet', desc: isVi ? 'Thanh toán nhanh' : 'Instant payment', icon: <WalletCards className="h-5 w-5 text-gray-600" /> },
                    { key: 'card', title: isVi ? 'Thẻ ngân hàng' : 'Card', desc: 'Visa / MasterCard / Napas', icon: <CreditCard className="h-5 w-5 text-gray-600" /> },
                    { key: 'bank', title: isVi ? 'Chuyển khoản' : 'Bank transfer', desc: isVi ? 'Quét QR ngân hàng' : 'Bank QR payment', icon: <Landmark className="h-5 w-5 text-gray-600" /> },
                    { key: 'cod', title: isVi ? 'Thanh toán khi nhận hàng' : 'Cash on delivery', desc: isVi ? 'Trả tiền khi hàng tới' : 'Pay on arrival', icon: <Coins className="h-5 w-5 text-gray-600" /> },
                  ].map((method) => (
                    <button key={method.key} type="button" onClick={() => setPaymentMethod(method.key)} className={`p-4 rounded-lg border text-left font-black transition-all flex items-center justify-between ${paymentMethod === method.key ? 'border-[#064E3B] bg-emerald-50/50' : 'border-gray-200 hover:bg-gray-50 bg-white'}`}>
                      <div className="flex items-center gap-3">
                        {method.icon}
                        <div>
                          <span className="block font-black text-gray-900 text-xs">{method.title}</span>
                          <span className="text-xs text-gray-600 font-medium">{method.desc}</span>
                        </div>
                      </div>
                      {paymentMethod === method.key && <div className="h-2 w-2 rounded-full bg-[#16A34A]" />}
                    </button>
                  ))}
                </div>
              </section>
            </div>

            <aside className="lg:col-span-5 space-y-6">
              <section className="bg-white border border-gray-200 rounded-lg p-6 shadow-xs space-y-5">
                <h2 className="text-sm font-black text-gray-900 pb-3 border-b border-gray-100">
                  {isVi ? 'Tóm tắt đơn hàng' : 'Order summary'}
                </h2>
                <div className="divide-y divide-gray-100 max-h-64 overflow-y-auto pr-2">
                  {cartItems.map((item) => {
                    const name = productName(item.product, language);
                    return (
                      <div key={item.product.id} className="py-2.5 flex items-start gap-3">
                        <MarketImage src={item.product.image} alt={name} fallbackLabel={item.product.id === 'p1' ? 'Xoài' : 'SP'} className="h-10 w-10 rounded-md object-cover border shrink-0" tone="produce" />
                        <div className="flex-1 min-w-0">
                          <span className="block text-xs font-bold text-gray-900 truncate leading-tight">{name}</span>
                          <span className="block text-xs text-gray-600 mt-0.5">{item.quantity} x {item.product.price.toLocaleString('vi-VN')}đ</span>
                        </div>
                        <span className="text-xs font-black text-gray-900">{(item.product.price * item.quantity).toLocaleString('vi-VN')}đ</span>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-1.5 text-xs text-gray-600 font-semibold">
                  <div className="flex justify-between"><span>{isVi ? 'Tạm tính:' : 'Subtotal:'}</span><span className="text-gray-900">{subtotal.toLocaleString('vi-VN')}đ</span></div>
                  <div className="flex justify-between"><span>{isVi ? 'Giao hàng:' : 'Shipping:'}</span><span>{shippingCost === 0 ? (isVi ? 'Miễn phí' : 'Free') : `${shippingCost.toLocaleString('vi-VN')}đ`}</span></div>
                  <div className="flex justify-between"><span>VAT (8%):</span><span className="text-gray-900">{tax.toLocaleString('vi-VN')}đ</span></div>
                  <div className="flex justify-between text-sm font-black text-gray-900 pt-2 border-t border-dashed border-gray-200"><span>{isVi ? 'Tổng cộng:' : 'Total:'}</span><span className="text-[#064E3B] text-base">{total.toLocaleString('vi-VN')}đ</span></div>
                </div>

                <div className="bg-emerald-50 border border-emerald-900/10 rounded-lg p-3 text-xs leading-relaxed text-emerald-950 flex gap-2">
                  <ShieldCheck className="h-5 w-5 text-[#15803D] shrink-0" />
                  <p className="font-semibold text-emerald-900">
                    <strong>{isVi ? 'Nhắc nhanh:' : 'Reminder:'}</strong>{' '}
                    {isVi ? 'Sau khi đặt hàng, bạn có thể xem lại hồ sơ bằng chứng của từng sản phẩm trong lịch sử đơn hàng.' : 'You can inspect evidence records again from order history.'}
                  </p>
                </div>

                <div role="alert">{problem && <p className="border border-rose-200 bg-rose-50 p-3 text-sm font-semibold text-rose-900">{problem}</p>}</div>

                <button type="submit" disabled={isSubmitting} className="w-full bg-[#064E3B] hover:bg-emerald-950 text-white font-black py-4 rounded-lg flex items-center justify-center gap-2 transition-all disabled:bg-gray-300 disabled:cursor-not-allowed text-xs shadow-lg" id="place-order-btn">
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                      <span>{isVi ? 'Đang xác nhận đơn hàng...' : 'Confirming order...'}</span>
                    </>
                  ) : (
                    <span>{isVi ? `Xác nhận và thanh toán ${total.toLocaleString('vi-VN')}đ` : `Confirm & pay ${total.toLocaleString('vi-VN')}đ`}</span>
                  )}
                </button>
              </section>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}
