'use client';

import React from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';

export default function CartDrawer() {
  const { isCartOpen, closeCart, items, updateQuantity, removeItem, subtotal, cartCount } = useCart();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 150;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer */}
      <aside aria-label="Shopping Cart" className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#0F172A]" />
              <h2 className="text-lg font-black uppercase text-black tracking-tight">
                Your Packaging Cart ({cartCount})
              </h2>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="bg-[#F8FAFC] px-6 py-3 border-b border-gray-200">
            <div className="flex justify-between text-xs font-bold text-gray-700 mb-1.5">
              <span>
                {remainingForFreeShipping === 0
                  ? '🎉 You unlocked Free Carbon-Neutral Shipping!'
                  : `Add $${remainingForFreeShipping.toFixed(2)} for Free Shipping`}
              </span>
              <span>{Math.round(progressPercent)}%</span>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0F172A] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 divide-y divide-gray-100">
            {items.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-gray-900 uppercase">
                  Your cart is empty
                </h3>
                <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
                  Start designing your custom mailers or choose from our non-branded stock cartons.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-6 inline-flex items-center gap-1.5 bg-[#0F172A] text-white text-xs font-black uppercase tracking-wider px-6 py-3 rounded-full hover:bg-black transition-colors"
                >
                  Explore Products
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="py-4 flex gap-4 items-start">
                  <div className="relative w-20 h-20 bg-gray-50 rounded-lg p-2 border border-gray-200 shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-bold text-black uppercase truncate">
                        {item.title}
                      </h4>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-gray-400 hover:text-red-500 p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-gray-500 mt-0.5 font-medium">
                      Size: {item.size} {item.material ? `• ${item.material}` : ''}
                    </p>

                    <div className="mt-3 flex items-center justify-between">
                      {/* Quantity buttons */}
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 10)}
                          className="p-1.5 hover:bg-gray-100 text-gray-600"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-bold text-black min-w-[36px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 10)}
                          className="p-1.5 hover:bg-gray-100 text-gray-600"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Total */}
                      <div className="text-right">
                        <span className="text-xs text-gray-400 block">
                          ${item.unitPrice.toFixed(2)}/ea
                        </span>
                        <span className="text-sm font-black text-black">
                          ${item.totalPrice.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout */}
          {items.length > 0 && (
            <div className="p-6 border-t border-gray-100 bg-white space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-extrabold text-black text-base">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Estimated Shipping</span>
                  <span>{remainingForFreeShipping === 0 ? 'FREE' : 'Calculated at checkout'}</span>
                </div>
              </div>

              <button
                onClick={() => alert(`Order placed for $${subtotal.toFixed(2)}! In a live environment, this directs to secure checkout.`)}
                className="w-full bg-[#0F172A] text-white font-black uppercase text-sm py-4 rounded-full tracking-[2px] hover:bg-black transition-colors flex items-center justify-center gap-2 shadow-lg"
              >
                CHECKOUT (${subtotal.toFixed(2)})
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-gray-400">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>100% Satisfaction Guarantee & Secure 256-Bit SSL Checkout</span>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
