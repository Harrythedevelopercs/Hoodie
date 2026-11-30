'use client';

import React from 'react';
import Image from 'next/image';
import { Check, X } from 'lucide-react';

export default function ExperienceComparison() {
  const typicalPoints = [
    { text: 'HIGH MOQS (1,000+ UNITS REQUIRED)' },
    { text: 'LONG LEAD TIMES (4-8 WEEKS WAIT)' },
    { text: 'UNCLEAR PRICING & HIDDEN DIE FEES' },
    { text: 'LIMITED DESIGN FLEXIBILITY' },
    { text: 'WASTEFUL NON-RECYCLABLE PRACTICES' },
  ];

  const arkaPoints = [
    { text: 'LOW MOQS (ORDER AS FEW AS 10 UNITS)' },
    { text: 'FAST TURNAROUND (DELIVERED IN ~10 DAYS)' },
    { text: '100% TRANSPARENT VOLUME PRICING' },
    { text: 'ONLINE 3D DESIGN STUDIO & INSTANT PROOFS' },
    { text: '100% RECYCLED & FSC CERTIFIED MATERIALS' },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-black">
            WHY GO <span className="highlight-word">SGC</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base font-bold uppercase tracking-wider text-black">
            PACKAGING THAT WORKS SMARTER FOR YOUR BRAND.
          </p>
          <p className="mt-2 text-xs sm:text-sm text-gray-600 uppercase tracking-wide max-w-2xl mx-auto leading-relaxed">
            PREMIUM CUSTOM PACKAGING WITH TRANSPARENT PRICING, FAST TURNAROUND, LOW MINIMUMS, AND SUSTAINABLE MATERIALS DESIGNED FOR GROWING BUSINESSES.
          </p>
        </div>

        {/* Side by side comparison cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Typical Experience */}
          <div className="bg-[#f8f9fa] rounded-2xl p-6 sm:p-10 border border-gray-200 flex flex-col justify-between">
            <div>
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-black uppercase text-gray-900 tracking-tight">
                  THE TYPICAL EXPERIENCE
                </h3>
                <p className="text-xs font-bold uppercase text-gray-500 tracking-wider mt-1">
                  OVERPAYING FOR SUBPAR QUALITY
                </p>
              </div>

              <ul className="space-y-4">
                {typicalPoints.map((point, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center shrink-0 text-xs font-bold">
                      <X className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-gray-700 tracking-wide uppercase">
                      {point.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-gray-200/60 text-xs text-gray-500 font-medium">
              Outdated manufacturing pipelines designed only for Fortune 500 budgets.
            </div>
          </div>

          {/* SGC Experience */}
          <div className="bg-white rounded-2xl p-6 sm:p-10 border-2 border-[#0F172A] flex flex-col justify-between shadow-lg relative">
            <div>
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-black uppercase text-black tracking-tight flex items-center gap-2">
                  THE SGC EXPERIENCE
                  <span className="text-[10px] bg-[#0F172A] text-white font-black px-2 py-0.5 rounded uppercase">
                    MODERN
                  </span>
                </h3>
                <p className="text-xs font-bold uppercase text-gray-600 tracking-wider mt-1">
                  PAYING THE RIGHT PRICE FOR PROVEN RESULTS
                </p>
              </div>

              <ul className="space-y-4">
                {arkaPoints.map((point, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#0F172A] text-white flex items-center justify-center shrink-0 text-xs font-bold">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span className="text-xs sm:text-sm font-extrabold text-black tracking-wide uppercase">
                      {point.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-gray-100 text-xs text-gray-900 font-semibold">
              Engineered specifically for creators, independent brands, and fast-growing businesses.
            </div>
          </div>
        </div>

        {/* FSC Badge Callout */}
        <div className="mt-12 max-w-2xl mx-auto bg-[#F8FAFC] border border-gray-200 rounded-2xl p-5 flex items-center gap-5">
          <div className="relative w-14 h-14 shrink-0">
            <Image
              src="/images/arka/fsc-logo.png"
              alt="FSC Certified Sustainable"
              fill
              className="object-contain"
            />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase text-[#0F172A] tracking-wider">
              FSC® CERTIFIED SUSTAINABLE PACKAGING
            </h4>
            <p className="text-xs text-gray-600 mt-0.5 font-medium">
              All of our boxes are made using post-consumer recycled cardboard and certified sustainably managed forest fibers. 100% recyclable and printed with non-toxic water-based inks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
