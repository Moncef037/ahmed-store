import React, { useEffect, useRef, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronUp,
  MapPin,
  MessageSquareText,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
  Truck,
  User,
} from 'lucide-react';
import { toast } from 'sonner';
import { PRODUCTS } from '../data/products';
import { ALGERIA_WILAYAS } from '../data/algeriaLocations';
import { useCart } from '../context/CartContext';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const { addItem, saveOrder } = useCart();

  const [activeImage, setActiveImage] = useState(
    product.colors[0]?.image || product.images[0]
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes[2] || product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedBundleId, setSelectedBundleId] = useState(
    product.bundles ? product.bundles[0].id : ''
  );
  const [qty, setQty] = useState(1);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [wilayaCode, setWilayaCode] = useState('');
  const [commune, setCommune] = useState('');
  const [note, setNote] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'home' | 'desk'>('home');
  const [isSummaryOpen, setIsSummaryOpen] = useState(true);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setActiveImage(product.colors[0]?.image || product.images[0]);
    setSelectedSize(product.sizes[2] || product.sizes[0]);
    setSelectedColor(product.colors[0]);
    setSelectedBundleId(product.bundles ? product.bundles[0].id : '');
    setQty(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 260);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const selectedWilaya = ALGERIA_WILAYAS.find((w) => w.code === wilayaCode) || null;
  const deliveryFee = selectedWilaya
    ? deliveryMethod === 'home'
      ? selectedWilaya.homeFee
      : selectedWilaya.deskFee
    : 0;

  const activeBundle = product.bundles?.find((b) => b.id === selectedBundleId) || null;
  const itemSubtotal = activeBundle ? activeBundle.price : product.price * qty;
  const effectiveQty = activeBundle ? activeBundle.qty : qty;
  const grandTotal = itemSubtotal + deliveryFee;

  const handleSelectColor = (c: (typeof product.colors)[number]) => {
    setSelectedColor(c);
    if (c.image) setActiveImage(c.image);
  };

  const handleSubmitOrder = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!fullName.trim()) {
      toast.error('يرجى إدخال الاسم الكامل');
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (!/^0[567]\d{8}$/.test(phone.trim())) {
      toast.error('يرجى إدخال رقم هاتف جزائري صحيح (10 أرقام)');
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (!selectedWilaya || !commune) {
      toast.error('يرجى اختيار الولاية والبلدية لحساب التوصيل');
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
      note: note.trim(),
      deliveryMethod,
      deliveryFee,
      items: [
        {
          title: product.title,
          size: selectedSize,
          color: selectedColor.name,
          qty: effectiveQty,
          price: Math.round(itemSubtotal / effectiveQty),
        },
      ],
      total: grandTotal,
    });

    toast.success(`تم إرسال طلبك بنجاح! رقم الطلب ${orderId}`);
  };

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      price: product.price,
      image: selectedColor.image || product.images[0],
      size: selectedSize,
      color: selectedColor.name,
      qty: effectiveQty,
    });
  };

  const scrollToFormOrSubmit = () => {
    if (fullName.trim() && phone.trim() && selectedWilaya && commune) {
      handleSubmitOrder();
    } else {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      toast.info('أكمل معلومات التوصيل لتأكيد الطلب');
    }
  };

  const galleryImages = Array.from(
    new Set([...product.images, ...product.colors.map((c) => c.image)])
  );

  return (
    <>
      {/* Mobile Sticky Top Summary Bar */}
      {showStickyBar && (
        <div
          dir="rtl"
          className="lg:hidden sticky top-16 z-20 bg-white/95 backdrop-blur-md border-b border-gray-200 px-4 py-2.5 shadow-sm flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <p className="text-sm font-bold text-gray-900 truncate">{product.title}</p>
            <div className="flex items-center gap-1 mt-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#FACC15] text-[#FACC15]" />
              ))}
              <span className="text-xs text-gray-500 mr-1">({product.rating.toFixed(1)})</span>
            </div>
          </div>
          <span className="text-base font-extrabold text-[#714E88] shrink-0">
            {grandTotal} دج
          </span>
        </div>
      )}

      <main className="mx-auto w-full max-w-screen-xl px-4 py-6 pb-28 lg:pb-12" dir="rtl">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 mb-5">
          <Link to="/" className="hover:text-[#2E39D1]">
            الرئيسية
          </Link>
          <span>/</span>
          <Link to={`/category/${product.category}`} className="hover:text-[#2E39D1]">
            التصنيف
          </Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate">{product.title}</span>
        </nav>

        {/* Desktop 2-Column Split (Right: Gallery, Left: Product Info + COD Form) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1 (Right in RTL): Image Gallery */}
          <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-24">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-gray-100 border border-gray-200 shadow-sm">
              <img
                src={activeImage}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              {product.oldPrice && (
                <span className="absolute top-3 right-3 rounded-full bg-[#2E39D1] text-white text-xs font-bold px-3 py-1 shadow">
                  تخفيض -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
                </span>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
              {galleryImages.map((img, idx) => {
                const isActive = activeImage === img;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                      isActive
                        ? 'border-[#714E88] ring-2 ring-[#714E88]/25'
                        : 'border-gray-200 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 2 (Left in RTL): Header + COD Checkout Form + Order Summary */}
          <div className="lg:col-span-6 space-y-5">
            {/* Product Header */}
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-[28px] font-extrabold text-gray-900 leading-snug">
                {product.title}
              </h1>
              {product.subtitle && (
                <p className="text-sm sm:text-base text-gray-600">{product.subtitle}</p>
              )}

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#2E39D1]">
                    {itemSubtotal} دج
                  </span>
                  {product.oldPrice && !activeBundle && (
                    <span className="text-base text-gray-400 line-through">
                      {product.oldPrice * qty} دج
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#FACC15] text-[#FACC15]"
                    />
                  ))}
                  <span className="text-sm text-gray-500 mr-1">
                    ({product.rating.toFixed(1)})
                  </span>
                </div>
              </div>
            </div>

            {/* Embedded COD Order Form Card */}
            <form
              ref={formRef}
              onSubmit={handleSubmitOrder}
              className="rounded-[17px] border border-[#E2E8F0] bg-white p-4 sm:p-5 shadow-sm space-y-4"
            >
              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <User className="w-4 h-4 text-[#714E88] absolute right-3.5 top-3.5 pointer-events-none" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="الاسم الكامل"
                    className="w-full rounded-[17px] border border-gray-200 bg-gray-50/40 pr-10 pl-4 py-3 text-base outline-none focus:border-[#2E39D1] focus:bg-white transition-colors"
                  />
                </div>

                <div className="relative">
                  <Phone className="w-4 h-4 text-[#714E88] absolute right-3.5 top-3.5 pointer-events-none" />
                  <input
                    type="tel"
                    minLength={10}
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ''))}
                    placeholder="رقم الهاتف"
                    className="w-full rounded-[17px] border border-gray-200 bg-gray-50/40 pr-10 pl-4 py-3 text-base outline-none focus:border-[#2E39D1] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              {/* Cascading Wilaya & Baladiya */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#714E88] absolute right-3.5 top-3.5 pointer-events-none" />
                  <select
                    value={wilayaCode}
                    onChange={(e) => {
                      setWilayaCode(e.target.value);
                      setCommune('');
                    }}
                    className="w-full rounded-[17px] border border-gray-200 bg-gray-50/40 pr-10 pl-4 py-3 text-base text-gray-800 outline-none focus:border-[#2E39D1] focus:bg-white transition-colors"
                  >
                    <option value="">اختر الولاية</option>
                    {ALGERIA_WILAYAS.map((w) => (
                      <option key={w.code} value={w.code}>
                        {w.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="relative">
                  <MapPin className="w-4 h-4 text-gray-400 absolute right-3.5 top-3.5 pointer-events-none" />
                  <select
                    value={commune}
                    disabled={!selectedWilaya}
                    onChange={(e) => setCommune(e.target.value)}
                    className="w-full rounded-[17px] border border-gray-200 bg-gray-50/40 pr-10 pl-4 py-3 text-base text-gray-800 outline-none focus:border-[#2E39D1] focus:bg-white disabled:opacity-60 transition-colors"
                  >
                    <option value="">اختر البلدية</option>
                    {selectedWilaya?.communes.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Note */}
              <div className="relative">
                <MessageSquareText className="w-4 h-4 text-gray-400 absolute right-3.5 top-3.5 pointer-events-none" />
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="الملاحظة (اختياري)"
                  className="w-full rounded-[17px] border border-gray-200 bg-gray-50/40 pr-10 pl-4 py-3 text-base outline-none focus:border-[#2E39D1] focus:bg-white transition-colors"
                />
              </div>

              {/* Dynamic Delivery Price Section */}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                    <Truck className="w-4 h-4 text-[#2E39D1]" />
                    <span>سعر التوصيل</span>
                  </span>

                  {selectedWilaya ? (
                    <span className="rounded-full bg-[#2E39D1] text-white text-xs font-bold px-3 py-1">
                      {deliveryFee} دج
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-gray-500">
                      اختر الولاية لحساب التوصيل
                    </span>
                  )}
                </div>

                {selectedWilaya && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('home')}
                      className={`relative rounded-[17px] border p-3.5 text-right transition-all ${
                        deliveryMethod === 'home'
                          ? 'border-[#714E88] bg-[#714E88]/[0.04] ring-1 ring-[#714E88]/20'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {deliveryMethod === 'home' && (
                        <span className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-[#714E88] text-white flex items-center justify-center shadow">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                      )}
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-gray-900">
                          التوصيل للمنزل
                        </span>
                        <span className="text-sm font-bold text-gray-800">
                          {selectedWilaya.homeFee} دج
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryMethod('desk')}
                      className={`relative rounded-[17px] border p-3.5 text-right transition-all ${
                        deliveryMethod === 'desk'
                          ? 'border-[#714E88] bg-[#714E88]/[0.04] ring-1 ring-[#714E88]/20'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {deliveryMethod === 'desk' && (
                        <span className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-[#714E88] text-white flex items-center justify-center shadow">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                      )}
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-gray-900 truncate">
                          التوصيل للمكتب - Stop Desk
                        </span>
                        <span className="text-sm font-bold text-gray-800 shrink-0">
                          {selectedWilaya.deskFee} دج
                        </span>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              {/* Bundle Offers (if configured) */}
              {product.bundles && (
                <div className="space-y-2.5 pt-1">
                  {product.bundles.map((bundle) => {
                    const isSelected = selectedBundleId === bundle.id;
                    return (
                      <button
                        key={bundle.id}
                        type="button"
                        onClick={() => setSelectedBundleId(bundle.id)}
                        className={`relative w-full rounded-[17px] border px-4 py-3.5 flex items-center justify-between gap-2 transition-all ${
                          isSelected
                            ? 'border-[#714E88] bg-[#714E88]/[0.04] ring-1 ring-[#714E88]/20'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {isSelected && (
                          <span className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-[#714E88] text-white flex items-center justify-center shadow">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </span>
                        )}
                        <div className="flex items-center gap-2">
                          <span className="text-sm sm:text-base font-bold text-gray-900">
                            {bundle.label}
                          </span>
                          {bundle.badge && (
                            <span className="rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold px-2 py-0.5">
                              {bundle.badge}
                            </span>
                          )}
                        </div>
                        <span
                          className={`text-base sm:text-lg font-extrabold ${
                            isSelected ? 'text-[#714E88]' : 'text-gray-900'
                          }`}
                        >
                          {bundle.price} دج
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Size Selector (taille) */}
              <div className="space-y-2 pt-1">
                <p className="text-sm font-bold text-gray-800">taille (المقاس)</p>
                <div className="flex flex-wrap items-center gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[54px] rounded-full px-4 py-2 text-sm font-bold border transition-all ${
                          isSelected
                            ? 'border-[#714E88] bg-[#714E88]/[0.06] text-[#714E88] ring-1 ring-[#714E88]/25'
                            : 'border-gray-200 bg-white text-gray-800 hover:border-gray-300'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color Swatches */}
              <div className="space-y-2 pt-1">
                <p className="text-sm font-bold text-gray-800">اللون</p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.colors.map((color) => {
                    const isSelected = selectedColor.name === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => handleSelectColor(color)}
                        className={`relative w-16 h-14 rounded-xl overflow-hidden border-2 transition-all flex flex-col justify-end ${
                          isSelected
                            ? 'border-gray-900 ring-2 ring-[#714E88]/40 scale-[1.03]'
                            : 'border-gray-200 hover:border-gray-400'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      >
                        {isSelected && (
                          <span className="absolute top-1.5 left-1/2 -translate-x-1/2 text-white drop-shadow">
                            <Check className="w-4 h-4 stroke-[3]" />
                          </span>
                        )}
                        <span className="w-full bg-white/90 text-[10px] font-bold text-gray-900 text-center py-0.5 truncate px-1">
                          {color.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit + Quantity Stepper / Add to Cart */}
              <div className="pt-2 space-y-2.5">
                <div className="flex items-stretch gap-2.5">
                  {/* Quantity Stepper when no bundle offers */}
                  {!product.bundles && (
                    <div className="flex items-center rounded-[17px] border border-gray-200 bg-gray-50 px-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setQty((q) => q + 1)}
                        aria-label="زيادة الكمية"
                        className="p-2 text-gray-700 hover:text-[#2E39D1]"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-bold text-gray-900">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQty((q) => Math.max(1, q - 1))}
                        aria-label="إنقاص الكمية"
                        className="p-2 text-gray-700 hover:text-[#2E39D1]"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  {/* Primary Blue COD Submit Button with angled white price badge */}
                  <button
                    type="submit"
                    className="relative flex-1 overflow-hidden rounded-[17px] bg-[#2E39D1] hover:bg-[#1218CA] text-white font-extrabold py-3.5 px-5 text-base sm:text-lg shadow-lg transition-all active:scale-[0.99] flex items-center justify-center"
                  >
                    <span>اشتري الان</span>
                    <span className="absolute left-0 top-0 bottom-0 bg-white text-[#2E39D1] font-extrabold text-sm sm:text-base px-4 flex items-center rounded-r-2xl shadow-sm">
                      {grandTotal} دج
                    </span>
                  </button>
                </div>

                {/* Secondary Add to Cart Button */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="w-full rounded-[15px] border border-[#2E39D1]/30 bg-[#2E39D1]/[0.04] hover:bg-[#2E39D1]/10 text-[#2E39D1] font-bold py-2.5 text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>أضف للسلة (لشراء عدة منتجات معاً)</span>
                </button>
              </div>
            </form>

            {/* Collapsible Order Summary Accordion */}
            <div
              className="rounded-[17px] border border-[#714E88]/25 shadow-lg overflow-hidden"
              style={{ backgroundColor: 'rgba(113, 78, 136, 0.03)' }}
            >
              <button
                type="button"
                onClick={() => setIsSummaryOpen((o) => !o)}
                className="w-full px-5 py-3.5 flex items-center justify-between text-right"
              >
                <div className="flex items-center gap-2.5">
                  <ShoppingCart className="w-5 h-5 text-[#2E39D1]" />
                  <div>
                    <p className="text-sm font-bold text-[#714E88]">ملخص الطلبية</p>
                    <p className="text-xs text-gray-500">1 منتج محدد</p>
                  </div>
                </div>
                {isSummaryOpen ? (
                  <ChevronUp className="w-5 h-5 text-gray-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-600" />
                )}
              </button>

              {isSummaryOpen && (
                <div className="px-5 pb-4 pt-1 border-t border-gray-200/70 space-y-3 text-sm">
                  <div className="flex items-center justify-between gap-3 pt-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={activeImage}
                        alt=""
                        className="w-12 h-12 rounded-xl object-cover border border-gray-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-gray-900 truncate">{product.title}</p>
                        <p className="text-xs text-gray-500">
                          {selectedSize} • {selectedColor.name}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#2E39D1]/10 text-[#2E39D1] font-bold text-xs px-2.5 py-1 shrink-0">
                      × {effectiveQty}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-gray-600">
                    <span>سعر المنتج:</span>
                    <span className="font-semibold text-gray-900">{itemSubtotal} دج</span>
                  </div>

                  <div className="flex items-center justify-between text-gray-600">
                    <span>سعر التوصيل:</span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-xs font-bold text-[#2E39D1]"
                      style={{ backgroundColor: 'rgba(46, 57, 209, 0.082)' }}
                    >
                      {selectedWilaya ? `${deliveryFee} دج` : 'حدد الولاية'}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
                    <span className="font-bold text-gray-900">💰 المجموع الكلي</span>
                    <span className="rounded-full bg-[#2E39D1]/10 text-[#2E39D1] font-extrabold px-3.5 py-1">
                      {grandTotal} دج
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Centered Rich Arabic/French Description */}
            <div className="pt-4 text-center space-y-2.5 bg-gray-50/60 rounded-2xl p-5 border border-gray-100">
              {product.descriptionLines.map((line, i) => (
                <p
                  key={i}
                  className={`${
                    i === 0
                      ? 'text-lg sm:text-xl font-extrabold text-gray-900'
                      : 'text-sm sm:text-base font-medium text-gray-700'
                  }`}
                >
                  {line}
                </p>
              ))}
            </div>

            {/* Fabric Detail Infographic Card */}
            {product.hasFabricDetail && (
              <div className="rounded-2xl overflow-hidden border border-gray-200 bg-[#1F1B18] text-white shadow-md">
                <div className="relative">
                  <img
                    src="/images/fabric-detail.jpg"
                    alt="تفاصيل القماش"
                    className="w-full h-64 sm:h-72 object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-lg bg-black/80 border border-white/20 px-3 py-1 text-xs font-bold">
                    بتقنية MOLTONI HP
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-3 text-center text-xs">
                  <div className="rounded-xl bg-white/10 p-2.5">
                    <p className="font-bold text-amber-300">مقطن من الداخل</p>
                    <p className="text-white/80 mt-0.5">دافئ ومريح على الجلد</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-2.5">
                    <p className="font-bold text-amber-300">قماش كثيف</p>
                    <p className="text-white/80 mt-0.5">متين ومقاوم للاستهلاك</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-2.5">
                    <p className="font-bold text-amber-300">مظهر أنيق</p>
                    <p className="text-white/80 mt-0.5">ثبات عالي للون</p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-2.5 flex flex-col items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 mb-0.5" />
                    <p className="font-bold text-amber-300">تشطيب فاخر</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Fixed Mobile Bottom CTA Bar (matches reference screenshot step_28.png) */}
      <div
        dir="rtl"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-gray-200 px-3 py-2.5 flex items-center gap-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
      >
        <button
          type="button"
          onClick={scrollToFormOrSubmit}
          className="relative flex-1 overflow-hidden rounded-2xl bg-[#2E39D1] text-white px-4 py-2.5 flex items-center justify-between shadow-md"
        >
          <span
            className="animate-cta-shimmer pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
          <span className="relative z-10 flex items-center gap-1.5 font-extrabold text-sm">
            <span>اشتري الان</span>
            <ArrowLeft className="w-4 h-4" />
          </span>
          <div className="relative z-10 text-left leading-tight">
            <p className="text-sm font-extrabold">{grandTotal} دج</p>
            <p className="text-[11px] text-white/85 truncate max-w-[140px]">
              {effectiveQty}x {product.title}
            </p>
          </div>
        </button>

        <a
          href="tel:0555000000"
          aria-label="اتصل مباشرة"
          className="w-12 h-12 rounded-2xl bg-[#22C55E] text-white flex items-center justify-center shadow-md shrink-0"
        >
          <Phone className="w-5 h-5" />
        </a>
      </div>
    </>
  );
};
