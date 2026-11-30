'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/lib/db';

export interface CartItem {
  id: string;
  productSlug: string;
  title: string;
  size: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  image: string;
  material?: string;
  printSides?: string;
}

interface CartContextType {
  items: CartItem[];
  isCartOpen: boolean;
  activeProduct: Product | null;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addToCart: (item: Omit<CartItem, 'id' | 'totalPrice'>) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  openCustomizer: (product: Product) => void;
  closeCustomizer: () => void;
  cartCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  // Load cart from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('arka_cart');
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('arka_cart', JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  const openCustomizer = (product: Product) => {
    setActiveProduct(product);
  };

  const closeCustomizer = () => {
    setActiveProduct(null);
  };

  const addToCart = (item: Omit<CartItem, 'id' | 'totalPrice'>) => {
    const totalPrice = Number((item.quantity * item.unitPrice).toFixed(2));
    const newItem: CartItem = {
      ...item,
      id: `${item.productSlug}-${item.size}-${Date.now()}`,
      totalPrice,
    };
    setItems((prev) => [...prev, newItem]);
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity,
              totalPrice: Number((quantity * item.unitPrice).toFixed(2)),
            }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setItems([]);
    try {
      localStorage.removeItem('arka_cart');
    } catch {
      // ignore
    }
  };

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Number(
    items.reduce((sum, item) => sum + item.totalPrice, 0).toFixed(2)
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isCartOpen,
        activeProduct,
        openCart,
        closeCart,
        toggleCart,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        openCustomizer,
        closeCustomizer,
        cartCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
