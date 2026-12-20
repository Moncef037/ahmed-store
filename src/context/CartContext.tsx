import React, { createContext, useContext, useEffect, useState } from 'react';
import { toast } from 'sonner';

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  title: string;
  price: number;
  image: string;
  size: string;
  color: string;
  qty: number;
}

export interface SavedOrder {
  orderId: string;
  createdAt: string;
  fullName: string;
  phone: string;
  wilaya: string;
  commune: string;
  note: string;
  deliveryMethod: 'home' | 'desk';
  deliveryFee: number;
  items: { title: string; size: string; color: string; qty: number; price: number }[];
  total: number;
}

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, 'key'>) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  totalCount: number;
  totalPrice: number;
  lastOrder: SavedOrder | null;
  saveOrder: (order: SavedOrder) => void;
  clearLastOrder: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const CART_STORAGE_KEY = 'ahmed_store_cart_v1';
const ORDERS_STORAGE_KEY = 'ahmed_store_orders_v1';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<SavedOrder | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const addItem = (incoming: Omit<CartItem, 'key'>) => {
    const key = `${incoming.productId}__${incoming.size}__${incoming.color}`;
    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + incoming.qty } : i));
      }
      return [...prev, { ...incoming, key }];
    });
    toast.success('تمت إضافة المنتج إلى السلة', {
      description: `${incoming.title} (${incoming.size} - ${incoming.color})`,
    });
  };

  const updateQty = (key: string, qty: number) => {
    if (qty <= 0) {
      removeItem(key);
      return;
    }
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty } : i)));
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => setItems([]);

  const saveOrder = (order: SavedOrder) => {
    setLastOrder(order);
    try {
      const existingRaw = localStorage.getItem(ORDERS_STORAGE_KEY);
      const existing: SavedOrder[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify([order, ...existing].slice(0, 20)));
    } catch {
      // Ignore storage quota errors
    }
  };

  const clearLastOrder = () => setLastOrder(null);

  const totalCount = items.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        openCart,
        closeCart,
        addItem,
        updateQty,
        removeItem,
        clearCart,
        totalCount,
        totalPrice,
        lastOrder,
        saveOrder,
        clearLastOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
