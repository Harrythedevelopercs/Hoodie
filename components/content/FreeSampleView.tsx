'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Box,
  Layers,
  CheckCircle2,
  Package,
  Award,
  ChevronRight,
  CreditCard
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function FreeSampleView() {
  const { addToCart } = useCart();
  const [selectedKit, setSelectedKit] = useState('ecommerce');
  const [kitAdded, setKitAdded] = useState(false);

  const sampleKits = [
    {
      id: 'ecommerce',
      name: 'E-Commerce Box & Mailer Kit',
      price: 15.00,
      description: 'The definitive kit for D2C brands. Includes E-flute kraft and white corrugated mailers, water-activated tape, custom stickers, and poly mailer samples.',
      includes: [
        'E-Flute White & Kraft Mailer Samples',
        'Heavy-Duty RSC Shipping Board Swatch',
        'Biodegradable Poly Mailer with Tear Strip',
        'Custom Gummed Kraft Paper Tape Strip',
        'Matte & Gloss Finish Swatches'
      ],
      image: '/images/products/mailer-boxes.png'
    },
    {
      id: 'luxury',
      name: 'Luxury Cosmetics & Retail Kit',
      price: 20.00,
      description: 'Engineered for luxury skincare, cosmetics, and boutique retail. Includes SBS folding cartons, soft-touch coatings, spot UV, and metallic foil stamping.',
      includes: [
        '18pt SBS Folding Carton with Tuck Top',
        'Soft-Touch Velvet Matte Finish Proof',
        'Metallic Gold Foil & Blind Deboss Sample',
        'Spot UV High-Gloss Contrast Swatch',
        'Custom Printed Tissue Paper Sheet (17gsm)'
      ],
      image: '/images/products/folding-cartons.png'
    },
    {
      id: 'sustainable',
      name: '100% Circular Eco-Kit',
      price: 15.00,
      description: 'Highlighting our highest-post-consumer-waste materials. 100% FSC® certified, printed with non-toxic algae and soy-based inks.',
      includes: [
        '100% Post-Consumer Recycled Kraft Box',
        'Certified Home-Compostable Mailer Pouch',
        'Recyclable Kraft Paper Cushioning Wrap',
        'Water-Activated Paper Tape',
        'FSC® Sustainability Certification Guide'
      ],
      image: '/images/products/shipping-boxes.png'
    }
  ];

  const currentKit = sampleKits.find((k) => k.id === selectedKit) || sampleKits[0];

  const handleOrderSample = () => {
    addToCart({
      productSlug: `sample-kit-${currentKit.id}`,
      title: `Sample Kit: ${currentKit.name}`,
      unitPrice: currentKit.price,
      quantity: 1,
      image: currentKit.image,
      size: 'Sample Pack',
      material: 'Multi-Material Swatch Pack',
      printSides: 'Both'
    });
    setKitAdded(true);
    setTimeout(() => setKitAdded(false), 3000);
  };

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
          <li className="text-black font-bold">Sample Kits</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-16 lg:py-20 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] bg-white border border-gray-200 px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0F172A]" />
              FEEL THE SGC QUALITY FIRSTHAND
            </div>
            <h1 className="text-3xl sm:text-5xl font-black uppercase text-black tracking-tight leading-tight mb-6">
              Sample Kits Delivered Directly To Your Door
            </h1>
            <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed mb-6">
              Inspect board thickness, test fluting rigidity, and feel premium coatings before placing your production run. Every sample pack fee is <span className="font-bold text-black underline decoration-amber-500">100% refunded as a credit</span> on your first custom order!
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-700">
              <span className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-full border border-gray-200 shadow-sm">
                <Award className="w-4 h-4 text-amber-500" />
                100% Fee Credited on First Order
              </span>
              <span className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-full border border-gray-200 shadow-sm">
                <Truck className="w-4 h-4 text-[#0F172A]" />
                Ships in 24 to 48 Hours
              </span>
              <span className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-full border border-gray-200 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                FSC® Certified Materials Included
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Kits Selection Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-black mb-3">
            Choose Your Curated Sample Pack
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 font-medium">
            Each kit is prepared by our structural packaging specialists and includes exact paper swatches, print resolutions, and finish comparisons.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sampleKits.map((kit) => {
            const isSelected = selectedKit === kit.id;
            return (
              <div
                key={kit.id}
                onClick={() => setSelectedKit(kit.id)}
                className={`cursor-pointer rounded-2xl border-2 transition-all p-6 sm:p-8 flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#0F172A] bg-white shadow-xl ring-2 ring-[#0F172A]/10 scale-[1.02]'
                    : 'border-gray-200 bg-white hover:border-gray-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-black uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-1 rounded-md">
                      Sample Pack
                    </span>
                    <span className="text-2xl font-black text-black">
                      ${kit.price.toFixed(2)}
                    </span>
                  </div>

                  <h3 className="text-lg font-black uppercase text-black mb-2">
                    {kit.name}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-6">
                    {kit.description}
                  </p>

                  <div className="border-t border-gray-100 pt-4 mb-6">
                    <h4 className="text-[11px] font-black uppercase tracking-wider text-gray-700 mb-3">
                      Included In This Kit:
                    </h4>
                    <ul className="space-y-2 text-xs text-gray-600 font-medium">
                      {kit.includes.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <div
                    className={`w-full py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-center transition-colors ${
                      isSelected
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }`}
                  >
                    {isSelected ? 'Selected Kit' : 'Select This Kit'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Kit Action Card */}
        <div className="mt-12 bg-[#f8fafc] border border-gray-200 rounded-2xl p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-[#0F172A] mb-1 block">
              Ready to Order
            </span>
            <h3 className="text-xl font-black uppercase text-black mb-1">
              {currentKit.name} — ${currentKit.price.toFixed(2)}
            </h3>
            <p className="text-xs text-gray-500 max-w-xl">
              Ships via Expedited Priority Mail with a voucher code for a ${currentKit.price.toFixed(2)} rebate on your future full production order.
            </p>
          </div>

          <button
            onClick={handleOrderSample}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#0F172A] text-white text-xs font-black uppercase tracking-widest hover:bg-black transition-all flex items-center justify-center gap-2.5 shadow-md flex-shrink-0"
          >
            <Package className="w-4 h-4" />
            {kitAdded ? 'Added to Quote Request! ✓' : 'Add Sample Pack to Quote'}
          </button>
        </div>
      </section>

      {/* How the Rebate Works Section */}
      <section className="bg-gray-50 border-y border-gray-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black uppercase tracking-tight text-center text-black mb-12">
            How The 100% Sample Rebate Works
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center space-y-3">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-black font-black text-lg">
                1
              </div>
              <h3 className="text-sm font-black uppercase text-black">Order Your Kit</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Order your sample pack for $15–$20. We package and dispatch it within 24 to 48 hours directly to your business.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center space-y-3">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-black font-black text-lg">
                2
              </div>
              <h3 className="text-sm font-black uppercase text-black">Inspect & Test Fit</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Check material calipers, print sharpness, rigidity, and how your products seat inside our standard corrugated flutes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 text-center space-y-3">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto text-amber-700 font-black text-lg">
                3
              </div>
              <h3 className="text-sm font-black uppercase text-black">Get 100% Credited</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Enter your sample pack promo voucher at checkout on your first custom order, and the entire sample kit price is deducted immediately.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
