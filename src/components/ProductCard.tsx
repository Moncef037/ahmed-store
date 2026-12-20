import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import type { Product } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      price: product.price,
      image: product.images[0],
      size: product.sizes[0] || 'L',
      color: product.colors[0]?.name || 'noir',
      qty: 1,
    });
  };

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group bg-white rounded-xl border border-[#DEDEDE] p-2.5 sm:p-3 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        {/* Square 1:1 Image */}
        <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-gray-100">
          <img
            src={product.images[0]}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </div>

        {/* 2-Line Clamped Centered Title */}
        <h3 className="mt-2.5 text-center text-sm font-medium text-gray-900 line-clamp-2 min-h-[2.5rem] leading-5 px-0.5">
          {product.title}
        </h3>
      </div>

      {/* Bottom Row: Blue Quick-Add Circle (Right in RTL) + Price (Left in RTL) */}
      <div className="mt-3 flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label="إضافة للسلة"
          className="w-9 h-9 rounded-full bg-[#2E39D1] hover:bg-[#1218CA] text-white flex items-center justify-center shadow-sm transition-transform active:scale-95 shrink-0"
        >
          <ShoppingBag className="w-4 h-4" />
        </button>

        <div className="text-left leading-tight">
          <p className="text-base font-bold text-gray-900">{product.price} دج</p>
          {product.oldPrice && (
            <p className="text-xs text-gray-400 line-through mt-0.5">
              {product.oldPrice} دج
            </p>
          )}
        </div>
      </div>
    </Link>
  );
};
