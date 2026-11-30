'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function FreeSamplesSection() {
  return (
    <section id="samples" className="bg-[#0F172A] py-12 lg:py-20 relative overflow-hidden text-white">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          {/* Text description */}
          <div className="max-w-xl text-left">
            <span className="inline-block text-xs font-black uppercase tracking-widest text-white/90 mb-2 bg-white/10 border border-white/20 px-3 py-1 rounded-full">
              RISK-FREE SAMPLING
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-[1.1] uppercase">
              Get free samples. Put us to the test!
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-300 font-medium leading-relaxed">
              We&apos;re confident that you will love our materials, print sharpness, and turnaround. Order your sample kit today; when you return to place a full order within 30 days of delivery, we credit the sample cost 100% back to your account!
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#products"
                className="inline-flex items-center justify-center rounded-full bg-white text-[#0F172A] font-black text-sm uppercase tracking-[2px] px-8 py-4 hover:bg-gray-100 transition-colors shadow-lg"
              >
                ORDER SAMPLES
              </Link>
              <span className="text-xs font-bold text-gray-300 uppercase tracking-wide">
                ✓ Free shipping included in sample pack
              </span>
            </div>
          </div>

          {/* Sample Hero Image */}
          <div className="w-full lg:w-1/2 flex items-center justify-center">
            <div className="relative w-full max-w-[540px] h-[340px] sm:h-[420px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
              <Image
                src="/images/arka/free-samples-hero.jpg"
                alt="SGC Printing Solutions Free Packaging Samples Kit"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
