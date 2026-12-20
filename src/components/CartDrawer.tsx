import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  MapPin,
  Minus,
  Phone,
  Plus,
  ShoppingCart,
  Sparkles,
  Trash2,
  Truck,
  User,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { ALGERIA_WILAYAS } from '../data/algeriaLocations';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQty,
    removeItem,
    clearCart,
    totalCount,
    totalPrice,
    saveOrder,
  } = useCart();
  const navigate = useNavigate();

  const [showCheckout, setShowCheckout] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilayaCode, setWilayaCode] = useState('');
  const [commune, setCommune] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'home' | 'desk'>('home');

  if (!isCartOpen) return null;

  const selectedWilaya = ALGERIA_WILAYAS.find((w) => w.code === wilayaCode) || null;
  const deliveryFee = selectedWilaya
    ? deliveryMethod === 'home'
      ? selectedWilaya.homeFee
      : selectedWilaya.deskFee
    : 0;
  const grandTotal = totalPrice + deliveryFee;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      toast.error('يرجى إدخال الاسم الكامل');
      return;
    }
    if (!/^0[567]\d{8}$/.test(phone.trim())) {
      toast.error('يرجى إدخال رقم هاتف جزائري صحيح (10 أرقام يبدأ بـ 05 أو 06 أو 07)');
      return;
    }
    if (!selectedWilaya || !commune) {
      toast.error('يرجى اختيار الولاية والبلدية');
      return;
    }

    const orderId = `#AS-${Math.floor(1000 + Math.random() * 9000)}`;
    saveOrder({
      orderId,
      createdAt: new Date().toLocaleString('ar-DZ'),
      fullName: fullName.trim(),
      phone: phone.trim(),
      wilaya: selectedWilaya.name,
      commune,
      note: 'طلب عبر سلة المشتريات',
      deliveryMethod,
      deliveryFee,
      items: items.map((i) => ({
        title: i.title,
        size: i.size,
        color: i.color,
        qty: i.qty,
        price: i.price,
      })),
      total: grandTotal,
    });

    clearCart();
    setShowCheckout(false);
    closeCart();
    toast.success(`تم تسجيل طلبك بنجاح (${orderId})`);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" dir="rtl">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
        onClick={closeCart}
      />

      {/* Left-side Drawer Panel (justify-end in RTL places drawer on the left, matching reference) */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="قائمة المشتريات"
        className="relative z-10 w-[88%] max-w-md bg-white h-full shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Gradient Header */}
        <div
          className="relative px-5 pt-5 pb-9 text-white shrink-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(113, 78, 136, 0.96), rgba(46, 57, 209, 0.96))',
          }}
        >
          <span className="particle-dot pointer-events-none absolute top-6 left-16 w-1.5 h-1.5 rounded-full bg-white/50" />
          <span className="particle-dot pointer-events-none absolute bottom-10 right-12 w-2 h-2 rounded-full bg-white/30" />

          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-xs font-semibold">
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{totalCount} منتجات</span>
            </span>

            <button
              type="button"
              onClick={closeCart}
              aria-label="إغلاق السلة"
              className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <h2 className="text-center text-xl font-bold mt-3">قائمة المشتريات</h2>

          <div className="mt-3 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-xl bg-white/15 border border-white/25 px-5 py-1.5 text-sm font-semibold">
              <span>المجموع</span>
              <span>{totalPrice} دج</span>
            </span>
          </div>
        </div>

        {/* Curved White Body */}
        <div className="-mt-4 relative z-10 flex-1 bg-white rounded-t-3xl flex flex-col overflow-hidden">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center mb-4">
                <ShoppingCart className="w-9 h-9 text-gray-800" />
              </div>
              <h3 className="text-lg font-bold text-[#714E88]">السلة فارغة</h3>
              <p className="text-sm text-gray-500 mt-1.5">
                ابدأ التسوق الآن واستمتع بأفضل المنتجات
              </p>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  navigate('/shop');
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-dashed border-gray-300 hover:border-[#2E39D1] hover:text-[#2E39D1] px-5 py-2.5 text-sm font-semibold text-gray-800 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>استكشف منتجاتنا المميزة</span>
              </button>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center gap-3 p-3 rounded-2xl border border-gray-100 bg-gray-50/50"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-xl object-cover border border-gray-200 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-gray-900 truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      المقاس: <span className="font-medium text-gray-700">{item.size}</span> •
                      اللون: <span className="font-medium text-gray-700">{item.color}</span>
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-bold text-[#2E39D1]">
                        {item.price * item.qty} دج
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, item.qty - 1)}
                          aria-label="إنقاص الكمية"
                          className="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:border-[#2E39D1]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, item.qty + 1)}
                          aria-label="زيادة الكمية"
                          className="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:border-[#2E39D1]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label="حذف"
                          className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg mr-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Inline COD Checkout Form inside Cart */}
              {showCheckout && (
                <form
                  onSubmit={handleCheckoutSubmit}
                  className="mt-3 p-4 rounded-2xl border border-[#714E88]/30 bg-[#714E88]/[0.03] space-y-3"
                >
                  <h4 className="text-sm font-bold text-[#714E88]">
                    معلومات التوصيل (الدفع عند الاستلام)
                  </h4>

                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute right-3 top-3" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="الاسم الكامل"
                      className="w-full rounded-xl border border-gray-200 bg-white pr-9 pl-3 py-2 text-sm outline-none focus:border-[#2E39D1]"
                    />
                  </div>

                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-400 absolute right-3 top-3" />
                    <input
                      type="tel"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="رقم الهاتف (05/06/07...)"
                      className="w-full rounded-xl border border-gray-200 bg-white pr-9 pl-3 py-2 text-sm outline-none focus:border-[#2E39D1]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#714E88] absolute right-2.5 top-3 pointer-events-none" />
                      <select
                        value={wilayaCode}
                        onChange={(e) => {
                          setWilayaCode(e.target.value);
                          setCommune('');
                        }}
                        className="w-full rounded-xl border border-gray-200 bg-white pr-8 pl-2 py-2 text-xs outline-none focus:border-[#2E39D1]"
                      >
                        <option value="">اختر الولاية</option>
                        {ALGERIA_WILAYAS.map((w) => (
                          <option key={w.code} value={w.code}>
                            {w.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <select
                      value={commune}
                      disabled={!selectedWilaya}
                      onChange={(e) => setCommune(e.target.value)}
                      className="w-full rounded-xl border border-gray-200 bg-white px-2.5 py-2 text-xs outline-none focus:border-[#2E39D1] disabled:bg-gray-100"
                    >
                      <option value="">اختر البلدية</option>
                      {selectedWilaya?.communes.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedWilaya && (
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('home')}
                        className={`p-2.5 rounded-xl border text-right transition-all ${
                          deliveryMethod === 'home'
                            ? 'border-[#714E88] bg-white shadow-sm font-semibold'
                            : 'border-gray-200 bg-white/70'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>للمنزل</span>
                          {deliveryMethod === 'home' && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#714E88]" />
                          )}
                        </div>
                        <p className="text-[#2E39D1] font-bold mt-1">
                          {selectedWilaya.homeFee} دج
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeliveryMethod('desk')}
                        className={`p-2.5 rounded-xl border text-right transition-all ${
                          deliveryMethod === 'desk'
                            ? 'border-[#714E88] bg-white shadow-sm font-semibold'
                            : 'border-gray-200 bg-white/70'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>Stop Desk</span>
                          {deliveryMethod === 'desk' && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#714E88]" />
                          )}
                        </div>
                        <p className="text-[#2E39D1] font-bold mt-1">
                          {selectedWilaya.deskFee} دج
                        </p>
                      </button>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#2E39D1] hover:bg-[#1218CA] text-white font-bold py-2.5 text-sm shadow-md transition-colors"
                  >
                    تأكيد الطلب — {grandTotal} دج
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Footer Action Bar when items exist */}
          {items.length > 0 && (
            <div className="p-4 border-t border-gray-100 bg-white space-y-2.5 shrink-0">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-[#714E88]" />
                  <span>المجموع الفرعي:</span>
                </span>
                <span className="font-bold text-gray-900">{totalPrice} دج</span>
              </div>

              {!showCheckout ? (
                <button
                  type="button"
                  onClick={() => setShowCheckout(true)}
                  className="w-full rounded-2xl bg-[#2E39D1] hover:bg-[#1218CA] text-white font-bold py-3 text-sm shadow-md transition-colors"
                >
                  إتمام الطلب الآن ({totalPrice} دج)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowCheckout(false)}
                  className="w-full rounded-xl border border-gray-200 text-gray-600 py-2 text-xs font-medium hover:bg-gray-50"
                >
                  إخفاء نموذج الطلب
                </button>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
