'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  const brandLogos = [
    { src: '/images/arka/Vector_5.png', alt: 'Partner Brand 1' },
    { src: '/images/arka/Layer_1_2_d2d3d569-b137-4fcc-913f-4c0b5435ea9b.png', alt: 'Partner Brand 2' },
    { src: '/images/arka/Vector_4.png', alt: 'Partner Brand 3' },
    { src: '/images/arka/Layer_1_3_42f4ae68-ec95-49d7-a774-ad1a7fa2f996.png', alt: 'Partner Brand 4' },
    { src: '/images/arka/Yelp_Logo_2.png', alt: 'Yelp Rating' },
  ];

  return (
    <section className="relative w-full bg-[#F8FAFC] overflow-hidden min-h-[580px] lg:min-h-[640px] flex flex-col justify-between border-b border-gray-200">
      {/* Background Hero Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/arka/hero_bg.jpg"
          alt="SGC Printing Solutions Custom Boxes"
          fill
          priority
          className="object-cover object-center lg:object-right opacity-95"
        />
        {/* Soft gradient overlay on mobile/left to ensure high contrast text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent lg:w-3/5" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-16 pt-16 lg:pt-28 pb-12 w-full">
        <div className="max-w-2xl bg-white/40 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-6 sm:p-8 lg:p-0 rounded-2xl">
          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black text-black leading-[1.08] tracking-[-0.03em] uppercase">
            Eco-Friendly Custom Packaging for Your Brand
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-900 font-medium leading-snug max-w-xl">
            Thousands of businesses save up to 20% on average by switching to SGC Printing Solutions.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#samples"
              className="inline-flex items-center justify-center rounded-full bg-[#0F172A] text-white font-extrabold text-sm uppercase tracking-[2px] px-8 py-4 border border-[#0F172A] hover:bg-white hover:text-[#0F172A] transition-all duration-300 shadow-md"
            >
              TRY US
            </Link>

            <Link
              href="#products"
              className="inline-flex items-center justify-center rounded-full bg-white text-black font-extrabold text-sm uppercase tracking-[1.5px] px-7 py-4 border border-black hover:bg-[#0F172A] hover:text-white transition-all duration-300 shadow-sm"
            >
              EXPLORE PRODUCTS
            </Link>
          </div>
        </div>
      </div>

      {/* Brand Trust Strip */}
      <div className="relative z-10 w-full bg-white/95 border-t border-b border-gray-100 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="text-xs sm:text-sm font-black tracking-widest text-gray-800 uppercase text-center md:text-left">
            1,000,000+ BUSINESSES TRUST US WITH THEIR PRINTING.
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {brandLogos.map((logo, index) => (
              <div key={index} className="relative h-6 sm:h-7 w-20 sm:w-24 grayscale hover:grayscale-0 transition-all opacity-80 hover:opacity-100">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
