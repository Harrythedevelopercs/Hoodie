'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { X, Check, ShieldCheck, Sparkles, Box, Truck } from 'lucide-react';

export default function ProductModal() {
  const { activeProduct, closeCustomizer, addToCart } = useCart();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('Kraft (Eco Brown)');
  const [selectedPrint, setSelectedPrint] = useState<string>('Outside Only');
  const [selectedQty, setSelectedQty] = useState<number>(50);

  // Parse sizes and tiers
  const sizes: string[] = activeProduct?.sizes_json
    ? JSON.parse(activeProduct.sizes_json)
    : ['8" x 6" x 4"', '9" x 6" x 4"', '10" x 7" x 3"', '12" x 9" x 4"'];

  interface Tier {
    qty: number;
    price: number;
  }

  const volumeTiers: Tier[] = activeProduct?.volume_pricing_json
    ? JSON.parse(activeProduct.volume_pricing_json)
    : [
        { qty: 10, price: 3.5 },
        { qty: 50, price: 2.2 },
        { qty: 100, price: 1.6 },
        { qty: 250, price: 1.3 },
        { qty: 500, price: 1.14 },
      ];

  useEffect(() => {
    if (sizes.length > 0) {
      setSelectedSize(sizes[0]);
    }
    if (volumeTiers.length > 0) {
      setSelectedQty(volumeTiers[1]?.qty || volumeTiers[0].qty);
    }
  }, [activeProduct]);

  if (!activeProduct) return null;

  // Calculate unit price from tiers
  let unitPrice = activeProduct.starting_price;
  for (let i = volumeTiers.length - 1; i >= 0; i--) {
    if (selectedQty >= volumeTiers[i].qty) {
      unitPrice = volumeTiers[i].price;
      break;
    }
  }

  // Adjust for double-sided print
  if (selectedPrint === 'Outside & Inside') {
    unitPrice += 0.35;
  }

  const totalPrice = Number((selectedQty * unitPrice).toFixed(2));

  const handleAddToCart = () => {
    addToCart({
      productSlug: activeProduct.slug,
      title: activeProduct.title,
      size: selectedSize,
      quantity: selectedQty,
      unitPrice,
      image: activeProduct.image_url,
      material: selectedMaterial,
      printSides: selectedPrint,
    });
    closeCustomizer();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn"
    >
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-300 flex flex-col md:flex-row max-h-[92vh]">
        {/* Close Button */}
        <button
          onClick={closeCustomizer}
          className="absolute top-4 right-4 z-30 p-2 rounded-full bg-white/90 hover:bg-[#0F172A] hover:text-white text-gray-800 transition-colors shadow-md"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product 3D / Render Preview */}
        <div className="w-full md:w-1/2 bg-[#fcfcfc] p-6 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-100">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider text-[#0F172A] bg-gray-100 border border-gray-200 px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#0F172A]" />
              SGC 3D STUDIO PREVIEW
            </div>
            <h3 id="modal-product-title" className="text-xl sm:text-2xl font-black uppercase text-black">
              {activeProduct.title}
            </h3>
            <p className="text-xs text-gray-500 font-medium mt-1">
              {activeProduct.subtitle || activeProduct.category_name}
            </p>
          </div>

          <div className="relative w-full aspect-square max-h-[300px] sm:max-h-[360px] my-4 flex items-center justify-center">
            <Image
              src={activeProduct.image_url}
              alt={activeProduct.title}
              fill
              className="object-contain"
            />
          </div>

          <div className="bg-white rounded-xl p-3 border border-gray-200 text-xs text-gray-600 flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-bold text-gray-800">
              <Box className="w-4 h-4 text-[#0F172A]" />
              Material:
            </span>
            <span className="font-semibold">{selectedMaterial}</span>
          </div>
        </div>

        {/* Right: Customization Controls */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between">
          <div className="space-y-6">
            {/* Size selection */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-black mb-2">
                1. Select Size (L x W x D)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`text-xs font-bold py-2.5 px-3 rounded-lg border text-center transition-all ${
                      selectedSize === s
                        ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-xs'
                        : 'bg-gray-50 text-gray-800 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Material selection */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-black mb-2">
                2. Material Finish
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['Kraft (Eco Brown)', 'Bleached White', 'Premium Coated'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedMaterial(m)}
                    className={`text-xs font-bold py-2 px-3 rounded-lg border text-left transition-all ${
                      selectedMaterial === m
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Print Placement */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-black mb-2">
                3. Print Placement
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['Outside Only', 'Outside & Inside'].map((p) => (
                  <button
                    key={p}
                    onClick={() => setSelectedPrint(p)}
                    className={`text-xs font-bold py-2 px-3 rounded-lg border text-left transition-all ${
                      selectedPrint === p
                        ? 'border-[#0F172A] bg-[#0F172A] text-white'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {p} {p.includes('&') && <span className="text-[10px] opacity-80">(+$0.35/ea)</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Volume Tiers */}
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-black mb-2">
                4. Select Quantity (Volume Discounts)
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                {volumeTiers.map((tier) => (
                  <button
                    key={tier.qty}
                    onClick={() => setSelectedQty(tier.qty)}
                    className={`py-2 px-1 text-center rounded-lg border transition-all ${
                      selectedQty === tier.qty
                        ? 'bg-[#0F172A] text-white border-[#0F172A] font-extrabold shadow-sm'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-gray-400 font-semibold'
                    }`}
                  >
                    <div className="text-xs">{tier.qty} pcs</div>
                    <div className="text-[10px] opacity-75">${tier.price.toFixed(2)}/ea</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing Summary & Add To Quote CTA */}
          <div className="mt-8 pt-6 border-t border-gray-200 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs text-gray-500 font-bold uppercase block">
                  Estimated Total for {selectedQty} units
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  (~${unitPrice.toFixed(2)}/unit • Volume rates apply)
                </span>
              </div>
              <div className="text-2xl font-black text-black">
                ~${totalPrice.toFixed(2)}
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full bg-[#0F172A] text-white font-black uppercase text-sm py-4 rounded-full tracking-[2px] hover:bg-black transition-colors shadow-lg flex items-center justify-center gap-2"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              ADD TO QUOTE REQUEST
            </button>

            <div className="flex items-center justify-center gap-4 text-[11px] text-gray-500 font-medium">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-[#0F172A]" />
                Ships in ~10 business days
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                FSC® Certified
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
