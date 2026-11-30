'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  ArrowRight,
  ChevronRight,
  Filter,
  CheckCircle2,
  Box,
  Layers,
  Heart
} from 'lucide-react';

export default function InspirationView() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = [
    'All',
    'Cosmetics & Beauty',
    'Apparel & Fashion',
    'Food & Beverage',
    'Tech & Electronics',
    'Wellness & Supplements'
  ];

  const projects = [
    {
      id: 1,
      brand: 'Lumina Botanicals',
      category: 'Cosmetics & Beauty',
      title: 'Minimalist Two-Piece Rigid Skincare Box with Gold Foil',
      image: '/images/products/mailer-boxes.png',
      specs: '100% Recycled Kraft Board • Metallic Gold Foil Stamp • Custom Pulp Insert',
      stat: '+48% Unboxing Social Shares',
      slug: 'custom-mailer-boxes'
    },
    {
      id: 2,
      brand: 'Nordic Apparel Co.',
      category: 'Apparel & Fashion',
      title: 'Monochrome Roll-End Corrugated Mailer with Inside Flood Print',
      image: '/images/products/shipping-boxes.png',
      specs: 'E-Flute Corrugated • Double-Sided CMYK Print • Anti-Scuff Matte Finish',
      stat: '100% Plastic Elimination',
      slug: 'custom-mailer-boxes'
    },
    {
      id: 3,
      brand: 'Roast & Revel Coffee',
      category: 'Food & Beverage',
      title: 'Eco-Friendly Kraft Standup Coffee Cartons & Custom Water Tape',
      image: '/images/products/folding-cartons.png',
      specs: 'FSC® Certified Natural Kraft • Soy-Based Inks • Reinforced Water-Activated Tape',
      stat: '32% Freight Weight Reduction',
      slug: 'custom-folding-cartons'
    },
    {
      id: 4,
      brand: 'Aura Sound Labs',
      category: 'Tech & Electronics',
      title: 'High-Density Molded Pulp Cavity Box for Wireless Audio',
      image: '/images/products/mailer-boxes.png',
      specs: 'Drop-Test ISTA 3A Certified • Recycled Molded Pulp Tray • Magnetic Closure Lid',
      stat: '0.01% Transit Damage Rate',
      slug: 'custom-shipping-boxes'
    },
    {
      id: 5,
      brand: 'Pure Organics Daily',
      category: 'Wellness & Supplements',
      title: 'Soft-Touch Matte Vitamin Tuck Boxes with High-Gloss Spot UV',
      image: '/images/products/folding-cartons.png',
      specs: '18pt SBS Cardstock • Spot UV Gloss Texture • Recyclable Vegetable Varnish',
      stat: '+35% Repeat Retail Order Rate',
      slug: 'custom-folding-cartons'
    },
    {
      id: 6,
      brand: 'Veloce Activewear',
      category: 'Apparel & Fashion',
      title: 'Biodegradable Dual-Adhesive Return Poly Mailers',
      image: '/images/products/poly-mailers.png',
      specs: 'Plant-Based Bio-Resin • Reversible Return Strip • Waterproof Seal',
      stat: '85% Faster Packing Speed',
      slug: 'custom-poly-mailers'
    }
  ];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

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
          <li className="text-black font-bold">Inspiration Gallery</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-16 lg:py-20 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] bg-white border border-gray-200 px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0F172A]" />
              UNBOXING EXCELLENCE
            </div>
            <h1 className="text-3xl sm:text-5xl font-black uppercase text-black tracking-tight leading-tight mb-6">
              Packaging Design Inspiration & Brand Case Studies
            </h1>
            <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed mb-6">
              Explore how direct-to-consumer and retail brands leverage SGC Printing Solutions custom boxes, eco-mailers, and tailored embellishments to create unforgettable unboxing moments.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-[#0F172A] text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Project Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-gray-400 transition-all flex flex-col justify-between shadow-sm hover:shadow-md"
            >
              <div>
                <div className="relative h-64 bg-gray-50 flex items-center justify-center p-8 border-b border-gray-100">
                  <div className="relative w-full h-full transform group-hover:scale-105 transition-transform duration-300">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="absolute top-4 left-4 text-[10px] font-black uppercase tracking-wider bg-white/95 px-2.5 py-1 rounded-md border border-gray-200 text-gray-800 shadow-sm">
                    {project.category}
                  </span>
                  <span className="absolute bottom-4 right-4 text-[10px] font-bold bg-[#0F172A] text-white px-2.5 py-1 rounded-md shadow-sm">
                    {project.stat}
                  </span>
                </div>

                <div className="p-6">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">
                    {project.brand}
                  </span>
                  <h3 className="text-base font-black uppercase text-black leading-snug mb-3 group-hover:text-[#0F172A] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed">
                    {project.specs}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-gray-100 flex items-center justify-between">
                <Link
                  href={`/products/${project.slug}`}
                  className="text-xs font-black uppercase tracking-wider text-[#0F172A] hover:text-black flex items-center gap-1.5 transition-colors"
                >
                  Configure This Box Style
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0F172A] text-white rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <span className="text-xs font-black uppercase tracking-wider text-amber-400 mb-2 block">
              READY TO BRING YOUR PACKAGING CONCEPT TO LIFE?
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mb-4">
              Order a Custom Sample Kit or Download Free Dielines
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Order physical samples of all our papers and finishes for just $15 (100% credited on your first order), or request free vector dielines tailored to your dimensions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto flex-shrink-0">
            <Link
              href="/free-sample"
              className="px-6 py-3.5 rounded-xl bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-gray-100 text-center transition-colors shadow-sm"
            >
              Order Sample Kit ($15)
            </Link>
            <Link
              href="/dieline-request"
              className="px-6 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-wider hover:bg-white/20 text-center transition-colors"
            >
              Download Dielines
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
