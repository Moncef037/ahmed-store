import React from 'react';
import { CheckCircle2, MapPin, PackageCheck, Phone, Truck, User, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const OrderConfirmationModal: React.FC = () => {
  const { lastOrder, clearLastOrder } = useCart();

  if (!lastOrder) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="تأكيد الطلب"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      dir="rtl"
    >
      <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Top Banner */}
        <div
          className="px-6 py-6 text-white text-center relative"
          style={{
            background:
              'linear-gradient(135deg, rgba(113, 78, 136, 0.96), rgba(46, 57, 209, 0.96))',
          }}
        >
          <button
            type="button"
            onClick={clearLastOrder}
            aria-label="إغلاق"
            className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-14 h-14 mx-auto rounded-full bg-white/20 border border-white/30 flex items-center justify-center mb-3">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold">تم تأكيد طلبك بنجاح!</h3>
          <p className="text-sm text-white/90 mt-1">
            رقم الطلب: <span className="font-bold tracking-wider">{lastOrder.orderId}</span>
          </p>
        </div>

        {/* Receipt Body */}
        <div className="p-6 space-y-4 text-sm">
          <div className="rounded-2xl bg-gray-50 border border-gray-100 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-gray-500 flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#714E88]" />
                <span>الاسم الكامل:</span>
              </span>
              <span className="font-semibold text-gray-900">{lastOrder.fullName}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500 flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-[#714E88]" />
                <span>الهاتف:</span>
              </span>
              <span className="font-semibold text-gray-900" dir="ltr">
                {lastOrder.phone}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#714E88]" />
                <span>العنوان:</span>
              </span>
              <span className="font-semibold text-gray-900">
                {lastOrder.wilaya} — {lastOrder.commune}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#714E88]" />
                <span>التوصيل:</span>
              </span>
              <span className="font-semibold text-gray-900">
                {lastOrder.deliveryMethod === 'home' ? 'توصيل للمنزل' : 'Stop Desk للمكتب'} (
                {lastOrder.deliveryFee} دج)
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-bold text-gray-800 flex items-center gap-1.5">
              <PackageCheck className="w-4 h-4 text-[#2E39D1]" />
              <span>المنتجات المطلوبة:</span>
            </p>
            <div className="divide-y divide-gray-100 rounded-xl border border-gray-100 px-3">
              {lastOrder.items.map((item, idx) => (
                <div key={idx} className="py-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 truncate">{item.title}</p>
                    <p className="text-xs text-gray-500">
                      {item.size} • {item.color} • × {item.qty}
                    </p>
                  </div>
                  <span className="font-bold text-gray-900 shrink-0">
                    {item.price * item.qty} دج
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-[#2E39D1]/10 px-4 py-3">
            <span className="font-bold text-gray-900">المبلغ الإجمالي عند الاستلام:</span>
            <span className="text-lg font-extrabold text-[#2E39D1]">{lastOrder.total} دج</span>
          </div>

          <p className="text-xs text-center text-gray-500">
            سيتصل بك فريقنا هاتفياً لتأكيد الطلبية قبل الشحن. شكراً لثقتك بمتجر{' '}
            <bdi className="font-bold text-gray-700">Ahmed Store</bdi>!
          </p>

          <button
            type="button"
            onClick={clearLastOrder}
            className="w-full rounded-2xl bg-[#2E39D1] hover:bg-[#1218CA] text-white font-bold py-3 text-sm transition-colors"
          >
            متابعة التسوق
          </button>
        </div>
      </div>
    </div>
  );
};
