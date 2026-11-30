'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Star,
  Search,
  SlidersHorizontal,
  Box,
  ShieldCheck,
  Truck,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Check
} from 'lucide-react';
import { Category, ParsedProduct } from '@/lib/db';
import { useCart } from '@/context/CartContext';

interface ProductCatalogViewProps {
  initialProducts: ParsedProduct[];
  categories: Category[];
  activeCategoryId?: string;
  categoryTitle?: string;
  categoryDescription?: string;
  categoryTagline?: string;
}

export default function ProductCatalogView({
  initialProducts,
  categories,
  activeCategoryId = 'all',
  categoryTitle,
  categoryDescription,
  categoryTagline
}: ProductCatalogViewProps) {
  const { openCustomizer } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>(activeCategoryId);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Filter by category
    if (selectedCategory && selectedCategory !== 'all') {
      result = result.filter(
        (p) =>
          p.category === selectedCategory ||
          (selectedCategory === 'mailer-boxes' && p.slug.includes('mailer')) ||
          (selectedCategory === 'shipping-boxes' && p.slug.includes('shipper'))
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category_name.toLowerCase().includes(q) ||
          (p.subtitle && p.subtitle.toLowerCase().includes(q))
      );
    }

    // Sort
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.starting_price - b.starting_price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.starting_price - a.starting_price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating || b.reviews_count - a.reviews_count);
    } else {
      result.sort((a, b) => b.is_best_seller - a.is_best_seller || a.id - b.id);
    }

    return result;
  }, [initialProducts, selectedCategory, searchQuery, sortBy]);

  const currentCategory = categories.find((c) => c.id === selectedCategory);
  const displayTitle = categoryTitle || currentCategory?.name || 'All Custom Packaging';
  const displayDesc =
    categoryDescription ||
    currentCategory?.description ||
    'Explore our complete collection of eco-friendly custom mailer boxes, shipping cartons, retail folding cartons, and accessories.';
  const displayTagline = categoryTagline || currentCategory?.tagline || 'Low 10-Unit MOQs • High Definition CMYK • Fast 10-Day Turnaround';

  return (
    <div className="bg-white min-h-screen pt-4 pb-24">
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
          {selectedCategory !== 'all' && (
            <>
              <li>
                <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              </li>
              <li className="text-black font-bold">
                {currentCategory?.name || selectedCategory}
              </li>
            </>
          )}
        </ol>
      </nav>

      {/* Category Hero Banner */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-12 md:py-16 mb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] bg-white border border-gray-200 px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0F172A]" />
              SGC PACKAGING STUDIO
            </div>
            <h1 className="text-3xl sm:text-5xl font-black uppercase text-black tracking-tight leading-tight mb-4">
              {displayTitle}
            </h1>
            <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed mb-6">
              {displayDesc}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-700">
              <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-gray-200">
                <Box className="w-3.5 h-3.5 text-[#0F172A]" />
                Low 10-Unit MOQs
              </span>
              <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-gray-200">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0F172A]" />
                FSC® Certified Eco-Friendly
              </span>
              <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-gray-200">
                <Truck className="w-3.5 h-3.5 text-[#0F172A]" />
                Ships in ~10 Business Days
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-[#0F172A] text-white shadow-sm'
                : 'bg-[#f8fafc] text-gray-600 hover:bg-gray-200 border border-gray-200'
            }`}
          >
            All Products ({initialProducts.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-full text-xs font-black uppercase tracking-wider transition-all shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-[#0F172A] text-white shadow-sm'
                  : 'bg-[#f8fafc] text-gray-600 hover:bg-gray-200 border border-gray-200'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#f8fafc] p-4 rounded-2xl border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search boxes, poly mailers, tape..."
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-white rounded-xl border border-gray-200 focus:outline-none focus:border-[#0F172A] text-black placeholder:text-gray-400 font-medium"
            />
          </div>

          {/* Results count & Sort */}
          <div className="flex items-center justify-between w-full md:w-auto gap-4">
            <span className="text-xs font-bold text-gray-500 whitespace-nowrap">
              Showing {filteredProducts.length} packaging products
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="text-xs font-bold text-gray-800 bg-white border border-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-[#0F172A] cursor-pointer"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-[#f8fafc] rounded-3xl border border-gray-200">
            <Box className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-black uppercase mb-1">
              No packaging products found
            </h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto mb-6">
              Try adjusting your search terms or clearing your category filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="bg-[#0F172A] text-white text-xs font-black uppercase tracking-wider px-6 py-3 rounded-full hover:bg-black transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                {/* Image Section */}
                <div className="relative aspect-square w-full bg-[#f8fafc] p-6 flex items-center justify-center overflow-hidden">
                  {p.badge && (
                    <span className="absolute top-4 left-4 z-10 text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-[#0F172A] text-white shadow-sm">
                      {p.badge}
                    </span>
                  )}

                  <button
                    onClick={() => openCustomizer(p)}
                    className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 hover:bg-[#0F172A] text-gray-800 hover:text-white border border-gray-200 shadow-sm transition-colors opacity-0 group-hover:opacity-100"
                    title="Quick 3D Customizer"
                    aria-label="Quick 3D Customizer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>

                  <Link
                    href={`/products/${p.slug}`}
                    className="relative w-full h-full block"
                  >
                    <Image
                      src={p.image_url}
                      alt={p.title}
                      fill
                      className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                </div>

                {/* Content Section */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                      <span>{p.category_name}</span>
                      <span className="flex items-center gap-1 text-amber-500">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span className="text-black font-semibold">{p.rating}</span>
                        <span className="text-gray-400">({p.reviews_count})</span>
                      </span>
                    </div>

                    <Link href={`/products/${p.slug}`}>
                      <h3 className="text-sm font-black uppercase text-black hover:text-[#0F172A] transition-colors line-clamp-1">
                        {p.title}
                      </h3>
                    </Link>

                    {p.subtitle && (
                      <p className="text-xs text-gray-500 font-medium mt-0.5 line-clamp-1">
                        {p.subtitle}
                      </p>
                    )}

                    {/* Sizes chips preview */}
                    {p.sizes && p.sizes.length > 0 && (
                      <div className="flex items-center gap-1.5 flex-wrap mt-3">
                        {p.sizes.slice(0, 3).map((sz, sIdx) => (
                          <span
                            key={sIdx}
                            className="text-[10px] font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-md"
                          >
                            {sz}
                          </span>
                        ))}
                        {p.sizes.length > 3 && (
                          <span className="text-[10px] font-bold text-gray-400">
                            +{p.sizes.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Pricing & CTA */}
                  <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                        From
                      </span>
                      <span className="text-base font-black text-black">
                        ${p.starting_price.toFixed(2)}
                        <span className="text-[10px] font-normal text-gray-500">
                          {p.unit_label}
                        </span>
                      </span>
                    </div>

                    <Link
                      href={`/products/${p.slug}`}
                      className="bg-[#0F172A] hover:bg-black text-white text-[11px] font-black uppercase tracking-wider px-4 py-2.5 rounded-full transition-all shadow-sm flex items-center gap-1"
                    >
                      CONFIGURE <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Packaging Guide Callout Banner */}
        <section className="mt-20 bg-[#f8fafc] rounded-3xl p-8 sm:p-12 border border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] mb-3">
                <Check className="w-4 h-4 text-emerald-600" />
                THE SGC ADVANTAGE
              </div>
              <h2 className="text-2xl sm:text-3xl font-black uppercase text-black tracking-tight leading-tight mb-4">
                Why Top D2C Brands Choose SGC Printing Solutions
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6 font-medium">
                We believe premium branded packaging should be accessible to businesses of all sizes. From startup test runs of 10 units to enterprise freight shipments of 50,000+ cartons, SGC ensures structural perfection, accurate CMYK reproduction, and carbon-neutral transit.
              </p>
              <div className="grid grid-cols-2 gap-4 text-xs font-bold text-gray-800">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#0F172A]" />
                  Zero Plate or Die Fees
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#0F172A]" />
                  Dedicated Structural Engineers
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#0F172A]" />
                  100% Curbside Recyclable
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#0F172A]" />
                  Pre-Flight Vector Art Check
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-base font-black uppercase text-black mb-2">
                  Need a Custom Box Size or Die-Cut Insert?
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed mb-6">
                  Our packaging specialists engineer bespoke corrugated cartons, molded pulp trays, and foam cushions tailored exactly to your bottle, jar, or product dimensions.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="tel:571-518-4134"
                  className="bg-[#0F172A] hover:bg-black text-white text-xs font-black uppercase tracking-wider py-3 px-5 rounded-full transition-colors"
                >
                  CALL (571) 518-4134
                </a>
                <Link
                  href="/free-sample"
                  className="bg-gray-100 hover:bg-gray-200 text-black text-xs font-black uppercase tracking-wider py-3 px-5 rounded-full transition-colors"
                >
                  REQUEST SAMPLE KIT
                </Link>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
