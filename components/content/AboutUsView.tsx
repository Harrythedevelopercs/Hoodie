'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Box,
  Leaf,
  Users,
  CheckCircle2,
  ArrowRight,
  ChevronRight
} from 'lucide-react';

export default function AboutUsView() {
  return (
    <div className="bg-white min-h-screen pt-4 pb-20">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol className="flex items-center gap-2 text-xs font-semibold text-gray-500">
          <li>
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
          </li>
          <li>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          </li>
          <li className="text-black font-bold">About Us</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-16 lg:py-24 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] bg-white border border-gray-200 px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0F172A]" />
              THE SGC MISSION
            </div>
            <h1 className="text-3xl sm:text-5xl font-black uppercase text-black tracking-tight leading-tight mb-6">
              Empowering Brands Through Sustainable, Custom Packaging
            </h1>
            <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed mb-8">
              We started SGC Printing Solutions with a straightforward conviction: every growing business deserves world-class branded packaging without the prohibitive barrier of 5,000-unit minimum orders or weeks of opaque back-and-forth negotiations.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-700">
              <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full border border-gray-200">
                <Box className="w-4 h-4 text-[#0F172A]" />
                Starting at 10 Units
              </span>
              <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full border border-gray-200">
                <Leaf className="w-4 h-4 text-emerald-600" />
                100% FSC® Certified Eco-Corrugated
              </span>
              <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full border border-gray-200">
                <Truck className="w-4 h-4 text-[#0F172A]" />
                Ships in ~10 Business Days
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Narrative */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-4/3 rounded-3xl overflow-hidden border border-gray-200 bg-[#f8fafc] shadow-md">
            <Image
              src="/images/arka/hero_bg.jpg"
              alt="SGC Printing Solutions Craftsmanship"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-black tracking-tight">
              Reinventing How Businesses Design & Order Packaging
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Traditional packaging manufacturers were designed for Fortune 500 corporations with massive warehouses and six-figure packaging budgets. If you needed fewer than 5,000 boxes, you were either forced to settle for plain, generic brown boxes or pay exorbitant setup fees.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              SGC Printing Solutions changed that equation forever. By combining direct-to-digital high-definition CMYK printing with automated precision die-cutting, we eliminated plates and setup fees. Now, a boutique launching a 50-box seasonal drop receives the exact same razor-sharp print quality and structural integrity as an enterprise shipping 50,000 boxes.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div>
                <div className="text-3xl font-black text-black">10,000+</div>
                <div className="text-xs text-gray-500 font-semibold uppercase mt-0.5">D2C & Retail Brands Served</div>
              </div>
              <div>
                <div className="text-3xl font-black text-black">99.8%</div>
                <div className="text-xs text-gray-500 font-semibold uppercase mt-0.5">On-Time Production Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <section className="bg-[#f8fafc] rounded-3xl p-8 sm:p-12 border border-gray-200">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-black tracking-tight mb-3">
              The Four Pillars of SGC Printing Solutions
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium">
              Every box, mailer, tape roll, and carton we produce is governed by four uncompromising commitments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-[#0F172A] mb-4">
                  <Box className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-black uppercase text-black mb-2">10-Unit Low MOQs</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Start with as few as 10 custom printed boxes. Test new product designs or unboxing concepts without tying up working capital.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-[#0F172A] mb-4">
                  <Leaf className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="text-sm font-black uppercase text-black mb-2">100% Eco-Friendly</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  FSC® certified paperboard, soy-based non-toxic inks, and compostable biopolymers that decompose naturally.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-[#0F172A] mb-4">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-black uppercase text-black mb-2">Interactive 3D Studio</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Visualize your packaging in real-time 3D before placing an order. Upload your logos and see exact volume discounts instantly.
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-[#0F172A] mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-black uppercase text-black mb-2">Quality Guarantee</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Every order includes a free 24-hour digital vector pre-flight check by our structural packaging engineers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="text-center py-8">
          <h3 className="text-2xl font-black uppercase text-black mb-4">
            Ready to Elevate Your Brand's Unboxing Experience?
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/all-products"
              className="bg-[#0F172A] text-white text-xs font-black uppercase tracking-wider px-8 py-3.5 rounded-full hover:bg-black transition-colors shadow-md"
            >
              EXPLORE CATALOG
            </Link>
            <Link
              href="/contact-us"
              className="bg-gray-100 text-black text-xs font-black uppercase tracking-wider px-8 py-3.5 rounded-full hover:bg-gray-200 transition-colors"
            >
              CONTACT A SPECIALIST
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
