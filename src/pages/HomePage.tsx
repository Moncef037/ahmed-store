import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type CategoryItem } from '../data/products';
import { CategoryIcon } from '../components/CategoryIcons';
import { ProductCard } from '../components/ProductCard';
import { BrandLogo } from '../components/BrandLogo';

export const HomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryItem['id']>('all');

  const visibleProducts =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <main className="mx-auto w-full max-w-screen-xl px-4 pb-10">
      {/* Hero Title + Translucent Purple Underline Bar */}
      <section className="pt-7 pb-5 text-center">
        <div className="inline-block relative">
          <h1 className="text-2xl sm:text-[28px] font-bold text-black relative z-10 px-2">
            أناقة الرجل العصري تبدأ من هنا !
          </h1>
          <div
            className="h-1.5 w-full rounded-full mt-1"
            style={{ backgroundColor: 'rgba(113, 78, 136, 0.25)' }}
          />
        </div>
        <p className="mt-2.5 text-base sm:text-lg text-gray-700 font-normal">
          أفضل تشكيلة ملابس رجالية في الجزائر — جودة عالية ودفع عند الاستلام
        </p>
      </section>

      {/* Hero Promotional Banner */}
      <section className="mb-6">
        <div className="relative rounded-xl overflow-hidden bg-black h-56 sm:h-72 md:h-80 lg:h-[360px] shadow-md">
          <img
            src="/images/hero-banner.jpg"
            alt="Ahmed Store Menswear Banner"
            className="w-full h-full object-cover object-left opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black via-black/75 to-transparent" />

          <div
            dir="rtl"
            className="absolute inset-0 flex items-center justify-between px-6 sm:px-12 md:px-16"
          >
            {/* Right side (RTL): Brand Copy */}
            <div className="max-w-lg space-y-2 sm:space-y-3 text-right">
              <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-tight">
                أفضل منصة لبيع
                <br />
                الملابس الرجالية
                <br />
                <span className="text-[#D4AF37]">في الجزائر</span>
              </h2>
              <div className="h-[1px] w-44 sm:w-64 bg-[#D4AF37]/60" />
              <p className="text-xs sm:text-base text-gray-200 tracking-wide">
                أناقة &nbsp;•&nbsp; جودة &nbsp;•&nbsp; راحة
              </p>
            </div>

            {/* Left side (RTL): Sleek Emblem over folded wool jackets */}
            <div className="hidden md:flex flex-col items-center gap-2 pl-4">
              <div className="rounded-2xl bg-black/60 backdrop-blur-sm border border-[#D4AF37]/30 p-4 flex flex-col items-center">
                <BrandLogo size="lg" rounded="xl" />
                <span className="mt-2.5 text-xs font-bold tracking-[0.25em] text-white/95 uppercase">
                  AHMED STORE
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Category Filter Strip */}
      <section className="py-2 sm:py-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-2xl bg-white p-2.5 sm:p-3.5 flex items-center justify-between gap-1.5 sm:gap-2 transition-all text-right border ${
                  isSelected
                    ? 'border-[#1218CA] ring-1 ring-[#1218CA]/20 shadow-sm'
                    : 'border-[#E2E8F0] hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                  <div className="shrink-0">
                    <CategoryIcon id={cat.id} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] sm:text-[15px] font-bold text-gray-900 leading-tight">
                      {cat.name}
                    </p>
                    <p
                      className={`text-[11px] sm:text-xs mt-0.5 ${
                        isSelected ? 'text-[#1218CA] font-semibold' : 'text-gray-500'
                      }`}
                    >
                      {isSelected ? 'مُختار' : cat.sublabel}
                    </p>
                  </div>
                </div>

                {/* Radio indicator */}
                <div
                  className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#1218CA] text-white'
                      : 'border border-gray-300 bg-white'
                  }`}
                >
                  {isSelected && <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[3]" />}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-4 sm:py-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
};
