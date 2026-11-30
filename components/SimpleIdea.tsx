'use client';

import React from 'react';
import Image from 'next/image';

export default function SimpleIdea() {
  return (
    <section className="py-16 lg:py-24 bg-white border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">
          <div className="flex-1">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black uppercase text-black tracking-tight mb-4">
              SGC PRINTING SOLUTIONS WAS BUILT ON A SIMPLE IDEA:
            </h2>

            <p className="text-sm sm:text-base font-bold text-gray-900 uppercase leading-relaxed tracking-wide mb-4">
              GREAT PACKAGING SHOULDN&apos;T BE OUT OF REACH. WE&apos;RE HERE TO LEVEL THE PLAYING FIELD, OFFERING CUSTOM, ECO-FRIENDLY SOLUTIONS WITH LOW MOQS SO EVERY BUSINESS — FROM SOLO ENTREPRENEURS TO GROWING BRANDS — CAN SHINE.
            </p>

            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
              Our vision: A world where every brand, regardless of scale, can captivate customers at the unboxing moment without risking inventory bloat or bankrupting budgets with 10,000-unit minimums.
            </p>
          </div>

          <div className="w-full md:w-[360px] lg:w-[420px] shrink-0 flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-[380px]">
              <Image
                src="/images/arka/brand-story-hero.png"
                alt="SGC Printing Solutions Packaging Box"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
