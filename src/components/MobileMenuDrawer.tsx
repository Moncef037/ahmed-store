import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Facebook, Instagram, Phone, Search, ShoppingBag, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { BrandLogo } from './BrandLogo';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const matched = query.trim()
    ? PRODUCTS.filter((p) =>
        p.title.toLowerCase().includes(query.trim().toLowerCase())
      ).slice(0, 5)
    : [];

  const goTo = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-start" dir="rtl">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
      />

      {/* Right-side Slide-over Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="القائمة الرئيسية"
        className="relative z-10 w-[84%] max-w-xs bg-white h-full shadow-2xl flex flex-col p-5 overflow-y-auto"
      >
        {/* Top Row */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo size="sm" rounded="full" />
            <span className="font-bold text-gray-900 text-sm truncate">
              Ahmed Store للملابس...
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق القائمة"
            className="p-1.5 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-900"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Input */}
        <div className="mt-5 relative">
          <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50/70 px-3 py-2.5 focus-within:border-[#2E39D1] focus-within:bg-white">
            <Search className="w-4 h-4 text-gray-400 ml-2 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث عن المنتجات..."
              className="w-full bg-transparent text-sm outline-none text-gray-800 placeholder:text-gray-400"
            />
          </div>

          {matched.length > 0 && (
            <div className="mt-2 rounded-xl border border-gray-100 bg-white shadow-md divide-y divide-gray-50">
              {matched.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setQuery('');
                    goTo(`/products/${p.slug}`);
                  }}
                  className="w-full px-3 py-2 flex items-center gap-2.5 text-right hover:bg-gray-50"
                >
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="w-9 h-9 rounded-md object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-gray-800 truncate">{p.title}</p>
                    <p className="text-xs font-semibold text-[#2E39D1]">{p.price} دج</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Shop Link */}
        <button
          type="button"
          onClick={() => goTo('/shop')}
          className="mt-5 flex items-center gap-2.5 px-2 py-2.5 rounded-xl text-gray-800 hover:bg-gray-50 font-semibold text-sm transition-colors"
        >
          <ShoppingBag className="w-5 h-5 text-gray-700" />
          <span>المتجر</span>
        </button>

        {/* Categories 2x2 Grid */}
        <div className="mt-5 pt-4 border-t border-gray-100">
          <p className="text-xs font-bold text-gray-500 mb-3">التصنيفات</p>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => goTo(`/category/${cat.id}`)}
                className="rounded-xl bg-gray-100/80 hover:bg-[#2E39D1]/10 hover:text-[#2E39D1] text-gray-800 text-xs font-semibold py-2.5 px-3 text-center transition-colors"
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Contact Us */}
        <div className="mt-7 pt-4 border-t border-gray-100">
          <p className="text-xs font-bold text-gray-500 mb-3">تواصل معنا</p>
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-11 h-11 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-sm hover:opacity-90 transition-opacity"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shadow-sm hover:opacity-90 transition-opacity"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="tel:0555000000"
              aria-label="Phone"
              className="w-11 h-11 rounded-full bg-[#22C55E] text-white flex items-center justify-center shadow-sm hover:opacity-90 transition-opacity"
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
};
