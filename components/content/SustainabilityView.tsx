'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Leaf,
  Recycle,
  ShieldCheck,
  Truck,
  Droplet,
  ChevronRight,
  Sparkles,
  TreePine,
  Check
} from 'lucide-react';

export default function SustainabilityView() {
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
          <li className="text-black font-bold">Sustainability</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-16 lg:py-24 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] bg-white border border-gray-200 px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
              <Leaf className="w-3.5 h-3.5 text-emerald-600" />
              PLANET-FIRST PACKAGING
            </div>
            <h1 className="text-3xl sm:text-5xl font-black uppercase text-black tracking-tight leading-tight mb-6">
              Circular, Responsible & 100% Recyclable Materials
            </h1>
            <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed mb-8">
              At SGC Printing Solutions, packaging begins with respect for the planet. We refuse to manufacture single-use plastic waste that sits in landfills for centuries. Every carton, mailer, tape roll, and sheet of tissue we produce is engineered for a circular lifecycle.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-700">
              <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full border border-gray-200">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                FSC® Mix Certified
              </span>
              <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full border border-gray-200">
                <Recycle className="w-4 h-4 text-[#0F172A]" />
                100% Curbside Recyclable
              </span>
              <span className="flex items-center gap-1.5 bg-white px-3.5 py-2 rounded-full border border-gray-200">
                <Truck className="w-4 h-4 text-[#0F172A]" />
                Carbon Neutral Shipping
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-200 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-emerald-600 mb-4 shadow-xs">
                <TreePine className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black uppercase text-black mb-2">FSC® Certified Sourcing</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Our paperboard and corrugated flutes originate exclusively from FSC-certified forests, guaranteeing zero deforestation, protection of wildlife habitats, and fair labor practices.
              </p>
            </div>
          </div>

          <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-200 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-[#0F172A] mb-4 shadow-xs">
                <Recycle className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black uppercase text-black mb-2">Up to 80% Post-Consumer</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                We close the material loop by using high percentages of recycled kraft fibers in all corrugated boards, reducing virgin pulp harvesting and saving millions of gallons of water.
              </p>
            </div>
          </div>

          <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-200 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-amber-600 mb-4 shadow-xs">
                <Droplet className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black uppercase text-black mb-2">Soy-Based Non-Toxic Inks</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                We print with non-toxic, water-based, and vegetable soy inks that contain zero heavy metals or harmful volatile organic compounds (VOCs). 100% food-contact safe.
              </p>
            </div>
          </div>

          <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-200 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-emerald-600 mb-4 shadow-xs">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black uppercase text-black mb-2">Home Compostable Poly</h3>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Our compostable line is certified OK Compost HOME and BPI compliant, decomposing into organic soil matter within 180 days with zero microplastics left behind.
              </p>
            </div>
          </div>
        </div>

        {/* Comparison Table: SGC vs Traditional Packaging */}
        <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="p-6 sm:p-8 border-b border-gray-200 bg-[#f8fafc]">
            <h2 className="text-xl sm:text-2xl font-black uppercase text-black tracking-tight">
              SGC Printing Solutions vs. Traditional Packaging
            </h2>
            <p className="text-xs text-gray-500 mt-1 font-medium">
              See the direct environmental and operational contrast between our modern sustainable manufacturing and legacy packaging mills.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-gray-100/70 border-b border-gray-200 text-black uppercase font-black tracking-wider text-[11px]">
                  <th className="p-4 sm:p-5">Environmental Dimension</th>
                  <th className="p-4 sm:p-5 bg-emerald-50 text-emerald-950 font-black">SGC Printing Solutions</th>
                  <th className="p-4 sm:p-5 text-gray-500">Typical Legacy Supplier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 font-medium text-gray-700">
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-black">Forestry Certification</td>
                  <td className="p-4 sm:p-5 bg-emerald-50/50 text-emerald-900 font-bold">100% FSC® Certified Supply Chain</td>
                  <td className="p-4 sm:p-5 text-gray-500">Uncertified or Unknown Wood Sources</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-black">Ink Chemistry</td>
                  <td className="p-4 sm:p-5 bg-emerald-50/50 text-emerald-900 font-bold">Water-based, Soy & Algae Inks (Zero VOCs)</td>
                  <td className="p-4 sm:p-5 text-gray-500">Solvent-based petroleum synthetic inks</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-black">Minimum Order Waste</td>
                  <td className="p-4 sm:p-5 bg-emerald-50/50 text-emerald-900 font-bold">From 10 units (Zero dead inventory waste)</td>
                  <td className="p-4 sm:p-5 text-gray-500">5,000+ units minimum (Excess inventory discarded)</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-black">Corrugated Recyclability</td>
                  <td className="p-4 sm:p-5 bg-emerald-50/50 text-emerald-900 font-bold">100% Curbside standard recycling</td>
                  <td className="p-4 sm:p-5 text-gray-500">Often plastic-laminated, unrecyclable</td>
                </tr>
                <tr>
                  <td className="p-4 sm:p-5 font-bold text-black">Shipping Carbon Offset</td>
                  <td className="p-4 sm:p-5 bg-emerald-50/50 text-emerald-900 font-bold">100% Carbon Neutral Shipping</td>
                  <td className="p-4 sm:p-5 text-gray-500">No carbon tracking or offsets</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-8">
          <h3 className="text-2xl font-black uppercase text-black mb-4">
            Switch Your Brand to Eco-Friendly Packaging Today
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/categories/eco-friendly"
              className="bg-[#0F172A] text-white text-xs font-black uppercase tracking-wider px-8 py-3.5 rounded-full hover:bg-black transition-colors shadow-md"
            >
              BROWSE 100% ECO COLLECTION
            </Link>
            <Link
              href="/#samples"
              className="bg-gray-100 text-black text-xs font-black uppercase tracking-wider px-8 py-3.5 rounded-full hover:bg-gray-200 transition-colors"
            >
              ORDER SAMPLE KIT
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
