'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/db';
import { useCart } from '@/context/CartContext';
import { Star, ArrowRight, Sparkles } from 'lucide-react';

interface BestSellersSectionProps {
  products: Product[];
}

export default function BestSellersSection({ products }: BestSellersSectionProps) {
  const { openCustomizer } = useCart();
  const [activeTab, setActiveTab] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'custom-boxes', name: 'Custom Boxes' },
    { id: 'mailers', name: 'Poly Mailers' },
    { id: 'accessories', name: 'Tissue & Tape' },
  ];

  const filteredProducts =
    activeTab === 'all'
      ? products.filter((p) => p.is_best_seller === 1)
      : products.filter((p) => p.category === activeTab);

  return (
    <section id="products" className="py-16 lg:py-24 bg-white relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-black uppercase text-black tracking-tight leading-tight">
            BEST-SELLING <span className="highlight-badge">CUSTOM PACKAGING</span> WITH PROVEN RESULTS
          </h2>
          <p className="mt-3 text-xs sm:text-sm font-semibold tracking-wider text-gray-600 uppercase max-w-2xl mx-auto">
            EXPLORE OUR TOP-SELLING CUSTOM BOXES DESIGNED TO WOW CUSTOMERS, BOOST LOYALTY, AND KEEP THEM COMING BACK FOR MORE.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mt-8">
            {categories.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-[#0F172A] text-white shadow-sm'
                    : 'bg-[#F1F5F9] text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white border border-gray-300 rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-black transition-all duration-300 relative"
            >
              {/* Product Badge */}
              {product.badge && (
                <div className="absolute top-3 left-3 z-20 bg-[#0F172A] text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded">
                  {product.badge}
                </div>
              )}

              {/* Product Image & Hover Action */}
              <div className="relative w-full aspect-square bg-[#fbfbfb] overflow-hidden p-4 flex items-center justify-center">
                <Link href={`/products/${product.slug}`} className="relative w-full h-full block">
                  <Image
                    src={product.image_url}
                    alt={product.title}
                    width={350}
                    height={350}
                    className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                {/* START DESIGNING Overlay Button */}
                <div className="absolute inset-x-4 bottom-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Link
                    href={`/products/${product.slug}`}
                    className="w-full bg-[#0F172A] text-white font-extrabold text-xs tracking-wider uppercase py-2.5 rounded-full shadow-lg hover:bg-black transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    CONFIGURE & ORDER
                  </Link>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between border-t border-gray-100">
                <div>
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="text-base sm:text-lg font-bold text-black uppercase tracking-tight group-hover:text-[#0F172A] transition-colors">
                      {product.title}
                    </h3>
                  </Link>
                  <p className="mt-1 text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-1.5 mt-2.5">
                    <div className="flex text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[11px] text-gray-500 font-semibold">
                      ({product.reviews_count})
                    </span>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                      Price
                    </span>
                    <span className="text-sm font-extrabold text-black">
                      Starting at ${product.starting_price.toFixed(2)}{product.unit_label}
                    </span>
                  </div>

                  <button
                    onClick={() => openCustomizer(product)}
                    className="p-2 rounded-full bg-gray-100 hover:bg-[#0F172A] hover:text-white text-gray-800 transition-colors"
                    aria-label={`Customize ${product.title}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
