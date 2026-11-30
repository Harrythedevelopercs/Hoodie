'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/db';
import { useCart } from '@/context/CartContext';
import { ArrowRight, Box } from 'lucide-react';

interface NonBrandedSectionProps {
  products: Product[];
}

export default function NonBrandedSection({ products }: NonBrandedSectionProps) {
  const { openCustomizer } = useCart();
  const unbrandedProducts = products.filter((p) => p.is_unbranded === 1);

  return (
    <section id="non-branded" className="py-16 lg:py-20 bg-[#f8f9fa] border-t border-b border-gray-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-black tracking-tight">
            WE DO <span className="highlight-badge">NON-BRANDED PACKAGING</span> TOO
          </h2>
          <p className="mt-3 text-xs sm:text-sm font-semibold tracking-wider text-gray-600 uppercase">
            HIGH-GRADE STOCK MAILING & SHIPPING SUPPLIES READY FOR IMMEDIATE DISPATCH AT WHOLESALE BULK RATES.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {unbrandedProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-300 rounded-xl overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
            >
              <div className="relative w-full aspect-square bg-[#f5f5f5] p-6 flex items-center justify-center overflow-hidden">
                <Link href={`/products/${product.slug}`} className="relative w-full h-full block">
                  <Image
                    src={product.image_url}
                    alt={product.title}
                    width={340}
                    height={340}
                    className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <span className="absolute top-4 right-4 bg-gray-900 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                  STOCK SHIPMENT
                </span>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="text-lg font-bold text-black uppercase tracking-tight hover:text-[#0F172A] transition-colors">
                      {product.title}
                    </h3>
                  </Link>
                  <p className="mt-1 text-xs text-gray-500 leading-relaxed">
                    {product.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-gray-400">
                      Starting at
                    </span>
                    <span className="text-base font-extrabold text-black">
                      ${product.starting_price.toFixed(2)}{product.unit_label}
                    </span>
                  </div>

                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider bg-[#0F172A] text-white px-4 py-2 rounded-full hover:bg-black transition-colors"
                  >
                    Select Size
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
