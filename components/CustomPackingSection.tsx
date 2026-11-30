'use client';

import React from 'react';
import Image from 'next/image';
import { Product } from '@/lib/db';
import { useCart } from '@/context/CartContext';
import { Sparkles, ArrowRight } from 'lucide-react';

interface CustomPackingSectionProps {
  products: Product[];
}

export default function CustomPackingSection({ products }: CustomPackingSectionProps) {
  const { openCustomizer } = useCart();
  const specialtyProducts = products.filter(
    (p) => p.category === 'custom-packing' || p.category === 'eco-friendly'
  );

  return (
    <section id="custom-packing" className="py-16 lg:py-24 bg-white border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#0F172A] mb-2 bg-gray-100 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#0F172A]" />
            ENGINEERED PACKAGING
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-black uppercase text-black tracking-tight">
            LOOKING FOR SOMETHING MORE <span className="highlight-badge">CUSTOM?</span>
          </h2>
          <p className="mt-3 text-xs sm:text-sm font-semibold tracking-wider text-gray-600 uppercase max-w-xl mx-auto">
            EXPLORE OUR SPECIALIZED PACKAGING LINES TAILORED FOR DISTINCT INDUSTRIES, GIFTS, RETAIL, AND DELICATE MERCHANDISE.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialtyProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-black transition-all duration-300 group"
            >
              <div className="relative aspect-square w-full bg-[#f9f9f9] p-6 flex items-center justify-center overflow-hidden">
                <Image
                  src={product.image_url}
                  alt={product.title}
                  width={320}
                  height={320}
                  className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 bg-[#0F172A] text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded">
                    {product.badge}
                  </span>
                )}
              </div>

              <div className="p-5 flex flex-col flex-grow justify-between border-t border-gray-100">
                <div>
                  <h3 className="text-base font-extrabold uppercase text-black group-hover:text-[#2563EB] transition-colors">
                    {product.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400">
                      Starting at
                    </span>
                    <span className="text-sm font-black text-black">
                      ${product.starting_price.toFixed(2)}{product.unit_label}
                    </span>
                  </div>

                  <button
                    onClick={() => openCustomizer(product)}
                    className="inline-flex items-center gap-1 bg-[#0F172A] text-white text-xs font-bold uppercase px-3.5 py-2 rounded-full hover:bg-black transition-colors"
                  >
                    Customize
                    <ArrowRight className="w-3.5 h-3.5" />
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
