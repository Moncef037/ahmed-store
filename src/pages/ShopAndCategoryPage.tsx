import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowUpDown, PackageOpen } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const ShopAndCategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  const category = CATEGORIES.find((c) => c.id === slug);
  const title = category ? category.name : 'المتجر — كل المنتجات';

  const items = useMemo(() => {
    const base =
      !slug || slug === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === slug);

    if (sortBy === 'price-asc') return [...base].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...base].sort((a, b) => b.price - a.price);
    return base;
  }, [slug, sortBy]);

  return (
    <main className="mx-auto w-full max-w-screen-xl px-4 py-8 min-h-[60vh]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{title}</h1>
          <p className="text-sm text-gray-500 mt-1">
            عرض {items.length} منتج متاح للتوصيل الفوري لـ 58 ولاية
          </p>
        </div>

        <div className="flex items-center gap-2">
          <ArrowUpDown className="w-4 h-4 text-gray-500" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800 outline-none focus:border-[#2E39D1]"
          >
            <option value="default">الترتيب الافتراضي</option>
            <option value="price-asc">السعر: من الأقل للأعلى</option>
            <option value="price-desc">السعر: من الأعلى للأقل</option>
          </select>
        </div>
      </div>

      {items.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 py-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center text-gray-500 space-y-3">
          <PackageOpen className="w-12 h-12 mx-auto text-gray-400" />
          <p className="text-base font-medium">لا توجد منتجات متاحة في هذا التصنيف حالياً</p>
        </div>
      )}
    </main>
  );
};
