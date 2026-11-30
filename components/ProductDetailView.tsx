'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Star,
  ShieldCheck,
  Truck,
  Box,
  Sparkles,
  Download,
  ChevronRight,
  Check,
  ArrowRight,
  Layers,
  HelpCircle,
  FileText,
  RotateCcw
} from 'lucide-react';
import { ParsedProduct, Review } from '@/lib/db';
import { useCart } from '@/context/CartContext';

interface ProductDetailViewProps {
  product: ParsedProduct;
  relatedProducts: ParsedProduct[];
  reviews: Review[];
}

export default function ProductDetailView({
  product,
  relatedProducts,
  reviews
}: ProductDetailViewProps) {
  const { addToCart, openCustomizer } = useCart();

  const [selectedImage, setSelectedImage] = useState<string>(product.gallery_images[0] || product.image_url);
  const [selectedMaterial, setSelectedMaterial] = useState<string>(product.material_options[0] || 'Standard');
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'Standard');
  const [selectedPrintId, setSelectedPrintId] = useState<string>(product.print_options[0]?.id || 'outside');
  const [selectedQty, setSelectedQty] = useState<number>(product.volume_pricing[0]?.qty || product.min_quantity || 10);
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'faqs' | 'dieline'>('specs');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);

  // Compute pricing based on selected quantity and print multiplier
  const selectedPrint = product.print_options.find((p) => p.id === selectedPrintId) || product.print_options[0];
  const printMultiplier = selectedPrint?.multiplier || 1.0;

  // Find tier price
  const matchedTier = [...product.volume_pricing]
    .sort((a, b) => b.qty - a.qty)
    .find((tier) => selectedQty >= tier.qty) || product.volume_pricing[0];

  const baseTierPrice = matchedTier ? matchedTier.price : product.starting_price;
  const unitPrice = Number((baseTierPrice * printMultiplier).toFixed(2));
  const totalPrice = Number((unitPrice * selectedQty).toFixed(2));

  // Highest tier price for calculating savings percentage
  const highestUnitPrice = product.volume_pricing[0]?.price || baseTierPrice;
  const savingsPct = Math.max(0, Math.round(((highestUnitPrice - baseTierPrice) / highestUnitPrice) * 100));

  const handleAddToCart = () => {
    addToCart({
      productSlug: product.slug,
      title: product.title,
      size: selectedSize,
      quantity: selectedQty,
      unitPrice,
      image: selectedImage,
      material: selectedMaterial,
      printSides: selectedPrint?.name || 'Outside Only'
    });
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 3000);
  };

  const handleOpen3D = () => {
    openCustomizer(product);
  };

  return (
    <div className="bg-white min-h-screen pt-4 pb-20">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <ol className="flex items-center flex-wrap gap-2 text-xs font-semibold text-gray-500">
          <li>
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
          </li>
          <li>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          </li>
          <li>
            <Link href="/all-products" className="hover:text-black transition-colors">
              Products
            </Link>
          </li>
          <li>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          </li>
          <li>
            <Link
              href={`/categories/${product.category}`}
              className="hover:text-black transition-colors"
            >
              {product.category_name}
            </Link>
          </li>
          <li>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          </li>
          <li className="text-black font-bold truncate max-w-[200px] sm:max-w-none">
            {product.title}
          </li>
        </ol>
      </nav>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left Column: Gallery & Visual Studio */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="sticky top-28 space-y-6">
              {/* Main Image Container */}
              <div className="relative aspect-square w-full bg-slate-100 rounded-3xl border border-gray-200 overflow-hidden shadow-sm flex items-center justify-center p-8 group">
                {product.badge && (
                  <span className="absolute top-5 left-5 z-10 text-[11px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#0F172A] text-white shadow-sm">
                    {product.badge}
                  </span>
                )}

                <button
                  onClick={handleOpen3D}
                  className="absolute top-5 right-5 z-10 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/95 hover:bg-[#0F172A] text-black hover:text-white border border-gray-300 shadow-sm transition-all"
                  title="Open interactive 3D Studio"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  3D Preview
                </button>

                <div className="relative w-full h-full max-h-[420px] transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={selectedImage}
                    alt={product.title}
                    fill
                    priority
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Thumbnail Selector */}
              {product.gallery_images && product.gallery_images.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {product.gallery_images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 bg-slate-100 p-1.5 ${
                        selectedImage === img
                          ? 'border-[#0F172A] ring-2 ring-gray-200'
                          : 'border-gray-200 hover:border-gray-400 opacity-80 hover:opacity-100'
                      }`}
                      aria-label={`View angle ${idx + 1}`}
                    >
                      <Image
                        src={img}
                        alt={`${product.title} view ${idx + 1}`}
                        fill
                        className="object-contain"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Trust Badges Bar */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
                <div className="bg-[#f8fafc] p-3 rounded-2xl border border-gray-100 text-center">
                  <Box className="w-5 h-5 mx-auto mb-1 text-[#0F172A]" />
                  <div className="text-[11px] font-bold text-black uppercase">Low 10 MOQs</div>
                  <div className="text-[10px] text-gray-500">Order as few as 10</div>
                </div>
                <div className="bg-[#f8fafc] p-3 rounded-2xl border border-gray-100 text-center">
                  <ShieldCheck className="w-5 h-5 mx-auto mb-1 text-[#0F172A]" />
                  <div className="text-[11px] font-bold text-black uppercase">FSC® Certified</div>
                  <div className="text-[10px] text-gray-500">100% Recyclable</div>
                </div>
                <div className="bg-[#f8fafc] p-3 rounded-2xl border border-gray-100 text-center">
                  <Truck className="w-5 h-5 mx-auto mb-1 text-[#0F172A]" />
                  <div className="text-[11px] font-bold text-black uppercase">Fast Transit</div>
                  <div className="text-[10px] text-gray-500">Ships ~10 days</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Packaging Configurator & Ordering Studio */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="space-y-6">
              
              {/* Product Header */}
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-gray-500 mb-2">
                  <span>{product.category_name}</span>
                  <span>•</span>
                  <span>{product.lead_time}</span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-black uppercase text-black tracking-tight leading-tight">
                  {product.title}
                </h1>
                
                {product.subtitle && (
                  <p className="text-base font-semibold text-gray-600 mt-1">
                    {product.subtitle}
                  </p>
                )}

                {/* Rating & Reviews */}
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex items-center text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-black">{product.rating}</span>
                  <span className="text-xs text-gray-400">
                    ({product.reviews_count} verified reviews)
                  </span>
                </div>
              </div>

              {/* Short Description */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {product.description}
              </p>

              {/* Step 1: Material Selection */}
              {product.material_options && product.material_options.length > 0 && (
                <div className="space-y-2.5 pt-2 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-black uppercase tracking-wider text-black">
                      1. Select Material Finish
                    </label>
                    <span className="text-xs text-gray-500 font-semibold">{selectedMaterial}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {product.material_options.map((mat) => (
                      <button
                        key={mat}
                        onClick={() => setSelectedMaterial(mat)}
                        className={`p-3 text-left rounded-xl border text-xs transition-all flex items-center justify-between ${
                          selectedMaterial === mat
                            ? 'border-[#0F172A] bg-[#0F172A] text-white font-bold shadow-sm'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400 font-medium'
                        }`}
                      >
                        <span className="truncate">{mat}</span>
                        {selectedMaterial === mat && <Check className="w-4 h-4 shrink-0 ml-1 text-white" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Dimensions / Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="space-y-2.5 pt-2 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-black uppercase tracking-wider text-black">
                      2. Select Dimensions (L x W x D)
                    </label>
                    <span className="text-xs text-gray-500 font-semibold">{selectedSize}</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {product.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSize(sz)}
                        className={`p-2.5 text-center rounded-xl border text-xs transition-all ${
                          selectedSize === sz
                            ? 'border-[#0F172A] bg-[#0F172A] text-white font-bold shadow-sm'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400 font-medium'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Print Placement */}
              {product.print_options && product.print_options.length > 0 && (
                <div className="space-y-2.5 pt-2 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-black uppercase tracking-wider text-black">
                      3. Print Placement
                    </label>
                    <span className="text-xs text-gray-500 font-semibold">{selectedPrint?.name}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {product.print_options.map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setSelectedPrintId(opt.id)}
                        className={`p-3 text-center rounded-xl border text-xs transition-all ${
                          selectedPrintId === opt.id
                            ? 'border-[#0F172A] bg-[#0F172A] text-white font-bold shadow-sm'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-gray-400 font-medium'
                        }`}
                      >
                        <div className="truncate">{opt.name}</div>
                        {opt.multiplier > 1 && (
                          <div className={`text-[10px] mt-0.5 ${selectedPrintId === opt.id ? 'text-gray-300' : 'text-gray-500'}`}>
                            +{Math.round((opt.multiplier - 1) * 100)}%
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Quantity & Volume Discount Tiers */}
              <div className="space-y-2.5 pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-black uppercase tracking-wider text-black">
                    4. Select Quantity
                  </label>
                  {savingsPct > 0 && (
                    <span className="text-[11px] font-extrabold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                      Save {savingsPct}% per unit
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {product.volume_pricing.map((tier) => {
                    const isSelected = selectedQty === tier.qty;
                    const tierUnitPrice = (tier.price * printMultiplier).toFixed(2);
                    return (
                      <button
                        key={tier.qty}
                        onClick={() => setSelectedQty(tier.qty)}
                        className={`p-2.5 text-center rounded-xl border transition-all ${
                          isSelected
                            ? 'border-[#0F172A] bg-[#0F172A] text-white font-extrabold shadow-sm'
                            : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-400 font-semibold'
                        }`}
                      >
                        <div className="text-xs">{tier.qty}</div>
                        <div className={`text-[10px] mt-0.5 ${isSelected ? 'text-gray-300' : 'text-gray-500'}`}>
                          ${tierUnitPrice}/ea
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pricing Calculation Summary Box */}
              <div className="bg-[#f8fafc] rounded-2xl p-5 border border-gray-200 space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-xs text-gray-500 font-bold uppercase block">
                      Estimated Quote Total ({selectedQty} units)
                    </span>
                    <span className="text-xs text-gray-500 font-semibold">
                      ~${unitPrice.toFixed(2)} per unit (Volume discounts apply)
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Estimated</span>
                    <div className="text-3xl font-black text-black">
                      ~${totalPrice.toFixed(2)}
                    </div>
                  </div>
                </div>

                {/* Free Proof & Quote Guarantee */}
                <div className="text-xs font-bold text-gray-700 flex items-center gap-1.5 pt-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-800">
                    100% Free Pre-Press 3D Proof & Structural Quote (Zero Commitment)
                  </span>
                </div>

                {/* Primary CTA Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-[#0F172A] hover:bg-black text-white font-black uppercase text-xs py-4 px-6 rounded-full tracking-[1.5px] transition-all shadow-md flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Box className="w-4 h-4" />
                    {addedSuccess ? 'ADDED TO QUOTE BASKET! ✓' : 'ADD TO QUOTE REQUEST'}
                  </button>

                  <button
                    onClick={handleOpen3D}
                    className="w-full bg-white hover:bg-gray-100 text-[#0F172A] border-2 border-[#0F172A] font-black uppercase text-xs py-4 px-6 rounded-full tracking-[1.5px] transition-all shadow-sm flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Sparkles className="w-4 h-4" />
                    DESIGN IN 3D
                  </button>
                </div>

                <div className="flex items-center justify-center gap-4 text-[11px] text-gray-500 font-medium pt-1">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0F172A]" />
                    Free 24hr Digital Proof
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <RotateCcw className="w-3.5 h-3.5 text-[#0F172A]" />
                    100% Quality Guaranteed
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <div className="flex items-center gap-4 border-b border-gray-200 overflow-x-auto">
            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-4 text-xs font-black uppercase tracking-wider transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'specs'
                  ? 'border-[#0F172A] text-[#0F172A]'
                  : 'border-transparent text-gray-500 hover:text-black'
              }`}
            >
              Specifications & Materials
            </button>
            <button
              onClick={() => setActiveTab('features')}
              className={`pb-4 text-xs font-black uppercase tracking-wider transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'features'
                  ? 'border-[#0F172A] text-[#0F172A]'
                  : 'border-transparent text-gray-500 hover:text-black'
              }`}
            >
              Key Features & Benefits
            </button>
            <button
              onClick={() => setActiveTab('dieline')}
              className={`pb-4 text-xs font-black uppercase tracking-wider transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'dieline'
                  ? 'border-[#0F172A] text-[#0F172A]'
                  : 'border-transparent text-gray-500 hover:text-black'
              }`}
            >
              Artwork Guidelines & Dielines
            </button>
            <button
              onClick={() => setActiveTab('faqs')}
              className={`pb-4 text-xs font-black uppercase tracking-wider transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'faqs'
                  ? 'border-[#0F172A] text-[#0F172A]'
                  : 'border-transparent text-gray-500 hover:text-black'
              }`}
            >
              FAQs ({product.faqs.length})
            </button>
          </div>

          {/* Tab Content */}
          <div className="py-8">
            {/* Specs Tab */}
            {activeTab === 'specs' && (
              <div className="space-y-6 max-w-4xl">
                <h3 className="text-lg font-black uppercase text-black">
                  Engineering Specifications
                </h3>
                <div className="bg-[#f8fafc] rounded-2xl border border-gray-200 overflow-hidden divide-y divide-gray-200">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div key={key} className="grid grid-cols-1 sm:grid-cols-3 p-4 text-xs">
                      <span className="font-bold text-gray-800">{key}</span>
                      <span className="sm:col-span-2 text-gray-600 mt-1 sm:mt-0 font-medium">
                        {val}
                      </span>
                    </div>
                  ))}
                  <div className="grid grid-cols-1 sm:grid-cols-3 p-4 text-xs">
                    <span className="font-bold text-gray-800">Lead Time</span>
                    <span className="sm:col-span-2 text-gray-600 mt-1 sm:mt-0 font-medium">
                      {product.lead_time} (Expedited rush production available)
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 p-4 text-xs">
                    <span className="font-bold text-gray-800">Minimum Order</span>
                    <span className="sm:col-span-2 text-gray-600 mt-1 sm:mt-0 font-medium">
                      {product.min_quantity} units
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Features Tab */}
            {activeTab === 'features' && (
              <div className="space-y-6 max-w-4xl">
                <h3 className="text-lg font-black uppercase text-black">
                  Product Overview & Key Features
                </h3>
                {product.long_description && (
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {product.long_description}
                  </p>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {product.features.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 bg-[#f8fafc] p-4 rounded-xl border border-gray-100"
                    >
                      <div className="w-5 h-5 rounded-full bg-[#0F172A] text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                      <span className="text-xs font-semibold text-gray-800 leading-snug">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Dieline & Artwork Tab */}
            {activeTab === 'dieline' && (
              <div className="space-y-6 max-w-4xl">
                <h3 className="text-lg font-black uppercase text-black">
                  Artwork Preparation & Dieline Downloads
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Design directly onto our production dieline templates to ensure perfect fold alignment, safe zones, and bleed margins.
                </p>

                <div className="bg-[#f8fafc] p-6 rounded-2xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white border border-gray-300 flex items-center justify-center text-[#0F172A] shadow-sm">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-black uppercase">
                        {product.dieline_filename || `${product.title} Production Dieline`}
                      </div>
                      <div className="text-xs text-gray-500">
                        Vector PDF / Illustrator compatible format (300 DPI)
                      </div>
                    </div>
                  </div>

                  <a
                    href={`/dielines/${product.dieline_filename || 'template.pdf'}`}
                    download
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`Downloading ${product.dieline_filename || 'template.pdf'}...`);
                    }}
                    className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-black text-white text-xs font-black uppercase tracking-wider py-3 px-6 rounded-full transition-colors shadow-sm shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    DOWNLOAD DIELINE
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                  <div className="p-4 bg-white rounded-xl border border-gray-200">
                    <div className="font-bold text-xs uppercase text-black mb-1">Color Mode</div>
                    <div className="text-xs text-gray-600">CMYK process or Pantone Solid Coated spot colors.</div>
                  </div>
                  <div className="p-4 bg-white rounded-xl border border-gray-200">
                    <div className="font-bold text-xs uppercase text-black mb-1">Resolution</div>
                    <div className="text-xs text-gray-600">Minimum 300 DPI for photographic or raster images.</div>
                  </div>
                  <div className="p-4 bg-white rounded-xl border border-gray-200">
                    <div className="font-bold text-xs uppercase text-black mb-1">Bleed Zone</div>
                    <div className="text-xs text-gray-600">Include a 0.125” (3mm) bleed beyond cutting edges.</div>
                  </div>
                </div>
              </div>
            )}

            {/* FAQs Tab */}
            {activeTab === 'faqs' && (
              <div className="space-y-4 max-w-4xl">
                <h3 className="text-lg font-black uppercase text-black mb-4">
                  Frequently Asked Questions
                </h3>
                {product.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="border border-gray-200 rounded-2xl overflow-hidden transition-all bg-[#f8fafc]"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full text-left p-5 flex items-center justify-between text-xs sm:text-sm font-bold text-black"
                      >
                        <span className="flex items-center gap-2.5">
                          <HelpCircle className="w-4 h-4 text-[#0F172A]" />
                          {faq.question}
                        </span>
                        <span className="text-lg font-light text-gray-500">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 text-xs text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-black uppercase text-black tracking-tight">
                Customer Reviews
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Real feedback from businesses ordering custom packaging from SGC Printing Solutions.
              </p>
            </div>
            <div className="flex items-center gap-3 bg-[#f8fafc] px-4 py-2.5 rounded-2xl border border-gray-200">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-black text-black">{product.rating} / 5.0</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#f8fafc] p-6 rounded-2xl border border-gray-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center text-amber-500">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    {rev.is_verified === 1 && (
                      <span className="text-[10px] font-bold uppercase text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <Check className="w-3 h-3 stroke-[3]" /> Verified Buyer
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-black mb-1">
                    "{rev.title}"
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed mb-4">
                    {rev.content}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-200 flex items-center justify-between text-[11px] text-gray-500 font-medium">
                  <span className="font-bold text-black">{rev.author}</span>
                  {rev.company_name && <span>{rev.company_name}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Packaging Grid */}
        {relatedProducts && relatedProducts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-gray-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-black uppercase text-black tracking-tight">
                  You May Also Like
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  Complimentary packaging solutions to complete your brand experience.
                </p>
              </div>
              <Link
                href="/all-products"
                className="text-xs font-black uppercase tracking-wider text-[#0F172A] hover:underline flex items-center gap-1"
              >
                View Catalog <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rel) => (
                <div
                  key={rel.id}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
                >
                  <div className="relative aspect-square w-full bg-[#f8fafc] p-6 flex items-center justify-center">
                    {rel.badge && (
                      <span className="absolute top-3 left-3 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#0F172A] text-white">
                        {rel.badge}
                      </span>
                    )}
                    <Image
                      src={rel.image_url}
                      alt={rel.title}
                      fill
                      className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                        {rel.category_name}
                      </div>
                      <h3 className="text-sm font-bold text-black uppercase group-hover:text-[#0F172A] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {rel.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                          From
                        </span>
                        <span className="text-sm font-black text-black">
                          ${rel.starting_price.toFixed(2)}
                          <span className="text-[10px] font-normal text-gray-500">{rel.unit_label}</span>
                        </span>
                      </div>
                      <Link
                        href={`/products/${rel.slug}`}
                        className="bg-[#0F172A] hover:bg-black text-white text-[11px] font-black uppercase tracking-wider px-3.5 py-2 rounded-full transition-colors"
                      >
                        CONFIGURE
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
