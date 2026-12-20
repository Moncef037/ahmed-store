import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, Search, ShoppingCart, X, Zap } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { BrandLogo } from './BrandLogo';
import { MobileMenuDrawer } from './MobileMenuDrawer';

export const Header: React.FC = () => {
  const { totalCount, openCart } = useCart();
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCatOpen, setIsCatOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const catRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (catRef.current && !catRef.current.contains(e.target as Node)) {
        setIsCatOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isSearchOpen]);

  const filteredProducts = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
          (p.subtitle && p.subtitle.toLowerCase().includes(searchQuery.trim().toLowerCase()))
      )
    : [];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="w-full bg-[#2E39D1] text-white py-2.5 sm:py-3 px-4">
        <div className="mx-auto max-w-7xl flex items-center justify-center gap-2 text-sm sm:text-base font-medium">
          <span>Ahmed Store — متجر الملابس الرجالية في الجزائر</span>
          <Zap className="w-4 h-4 shrink-0" />
        </div>
      </div>

      {/* Sticky Main Header */}
      <header
        dir="rtl"
        className="sticky top-0 z-30 bg-white border-b border-[#E2E8F0]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          {/* Right Zone: Hamburger + Categories Dropdown */}
          <div className="w-[40%] flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="فتح القائمة"
              className="p-2 rounded-lg text-gray-800 hover:bg-gray-100 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            <div className="relative hidden md:flex items-center" ref={catRef}>
              <button
                type="button"
                onClick={() => setIsCatOpen((o) => !o)}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-800 hover:text-[#2E39D1] py-2 px-2 rounded-lg transition-colors"
              >
                <span>التصنيفات</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isCatOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isCatOpen && (
                <div className="absolute top-full right-0 mt-1.5 w-52 rounded-xl bg-white border border-gray-100 shadow-lg py-2 z-40">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setIsCatOpen(false);
                        navigate(cat.id === 'all' ? '/shop' : `/category/${cat.id}`);
                      }}
                      className="w-full text-right px-4 py-2.5 text-sm text-gray-800 hover:bg-gray-50 hover:text-[#2E39D1] transition-colors flex items-center justify-between"
                    >
                      <span>{cat.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Center Zone: Brand Logo */}
          <Link
            to="/"
            aria-label="الصفحة الرئيسية"
            className="flex items-center justify-center shrink-0"
          >
            <BrandLogo size="md" rounded="md" />
          </Link>

          {/* Left Zone: Search + Cart */}
          <div className="w-[40%] flex items-center justify-end gap-3 sm:gap-5">
            {/* Search Toggle / Expanding Pill */}
            <div className="relative flex items-center" ref={searchRef}>
              {isSearchOpen ? (
                <div className="relative flex items-center">
                  <div className="flex items-center gap-2 w-44 sm:w-64 md:w-72 rounded-full border border-gray-300 bg-white px-3.5 py-1.5 shadow-sm focus-within:border-[#2E39D1]">
                    <Search className="w-4 h-4 text-gray-500 shrink-0" />
                    <input
                      ref={inputRef}
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="ابحث عن منتج..."
                      className="w-full text-sm bg-transparent outline-none text-gray-800 placeholder:text-gray-400"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setIsSearchOpen(false);
                      }}
                      aria-label="إغلاق البحث"
                      className="text-gray-400 hover:text-gray-700 shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Live Search Results Dropdown */}
                  {searchQuery.trim().length > 0 && (
                    <div className="absolute top-full left-0 mt-2 w-64 sm:w-80 rounded-2xl bg-white border border-gray-100 shadow-xl py-2 z-50 max-h-80 overflow-y-auto">
                      {filteredProducts.length > 0 ? (
                        filteredProducts.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setIsSearchOpen(false);
                              setSearchQuery('');
                              navigate(`/products/${item.slug}`);
                            }}
                            className="w-full px-3.5 py-2.5 flex items-center gap-3 hover:bg-gray-50 transition-colors text-right"
                          >
                            <img
                              src={item.images[0]}
                              alt={item.title}
                              className="w-11 h-11 rounded-lg object-cover border border-gray-100 shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium text-gray-900 truncate">
                                {item.title}
                              </p>
                              <p className="text-xs font-semibold text-[#2E39D1] mt-0.5">
                                {item.price} دج
                              </p>
                            </div>
                          </button>
                        ))
                      ) : (
                        <div className="px-4 py-5 text-center text-sm text-gray-500">
                          لا توجد نتائج مطابقة لـ &ldquo;{searchQuery}&rdquo;
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(true)}
                  aria-label="بحث"
                  className="p-2 rounded-full text-gray-800 hover:bg-gray-100 transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Cart Button */}
            <button
              type="button"
              onClick={openCart}
              aria-label="فتح السلة"
              className="flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-[#2E39D1] transition-colors py-1.5"
            >
              <span className="hidden sm:inline">السلة</span>
              <div className="relative flex items-center">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-2.5 -left-2.5 min-w-[19px] h-[19px] px-1 rounded-full bg-[#714E88] text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-white">
                  {totalCount}
                </span>
              </div>
            </button>
          </div>
        </div>
      </header>

      <MobileMenuDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};
