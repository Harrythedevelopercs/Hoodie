'use client';

import React from 'react';
import Link from 'next/link';
import {
  FileText,
  Download,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Palette,
  Layers,
  Sparkles
} from 'lucide-react';

export default function ArtworkGuidelinesView() {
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
          <li className="text-black font-bold">Artwork Guidelines</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] bg-white border border-gray-200 px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
              <FileText className="w-3.5 h-3.5 text-[#0F172A]" />
              PRE-PRESS SPECIFICATIONS
            </div>
            <h1 className="text-3xl sm:text-5xl font-black uppercase text-black tracking-tight leading-tight mb-4">
              Packaging Artwork & Dieline Guidelines
            </h1>
            <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed mb-6">
              Follow these technical artwork standards to guarantee perfect fold alignments, razor-sharp vector reproduction, and vibrant color density on all your custom boxes and mailers.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/dieline-request"
                className="bg-[#0F172A] hover:bg-black text-white text-xs font-black uppercase tracking-wider py-3 px-6 rounded-full transition-colors flex items-center gap-2 shadow-sm"
              >
                <Download className="w-4 h-4" />
                DOWNLOAD VECTOR DIELINES
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Core Rules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-200">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#0F172A] mb-4 shadow-xs">
              <Palette className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-black uppercase text-black mb-2">1. Color Mode: CMYK Only</h3>
            <p className="text-xs text-gray-600 leading-relaxed font-medium">
              Always set your design files to CMYK color space. Images in RGB or Pantone will be converted during pre-flight, which can result in unexpected color saturation shifts.
            </p>
          </div>

          <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-200">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#0F172A] mb-4 shadow-xs">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-black uppercase text-black mb-2">2. Resolution: 300+ DPI</h3>
            <p className="text-xs text-gray-600 leading-relaxed font-medium">
              All raster photos, textures, or pattern images must be at least 300 DPI at 100% scale. Web images (72 DPI) will appear pixelated when printed at commercial scale.
            </p>
          </div>

          <div className="bg-[#f8fafc] p-6 rounded-3xl border border-gray-200">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#0F172A] mb-4 shadow-xs">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-black uppercase text-black mb-2">3. Convert Fonts to Outlines</h3>
            <p className="text-xs text-gray-600 leading-relaxed font-medium">
              Convert all text and typography into vector paths/outlines (Ctrl/Cmd + Shift + O in Illustrator) to prevent missing font substitutions during RIP processing.
            </p>
          </div>
        </div>

        {/* Dieline Anatomy Guide */}
        <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-10 shadow-sm">
          <h2 className="text-xl sm:text-2xl font-black uppercase text-black tracking-tight mb-3">
            Understanding Dieline Lines & Margins
          </h2>
          <p className="text-xs text-gray-500 mb-8 max-w-2xl font-medium">
            When designing on an SGC dieline template, keep your artwork organized on separate layers from our technical guide lines.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-red-50/60 border border-red-200">
              <div className="inline-block px-2.5 py-1 rounded bg-red-600 text-white font-extrabold text-[10px] uppercase mb-2">
                Solid Red Line
              </div>
              <h4 className="text-sm font-bold text-black mb-1">Cutting Edge (Trim Line)</h4>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                This is where the physical rotary or flatbed steel rule die cuts the paperboard. Do not place critical text right against this line.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200">
              <div className="inline-block px-2.5 py-1 rounded bg-emerald-600 text-white font-extrabold text-[10px] uppercase mb-2">
                Dashed Green Line
              </div>
              <h4 className="text-sm font-bold text-black mb-1">Crease Line (Score / Fold)</h4>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Indicates where the box panel folds. Pay careful attention to text alignment across folds, as images crossing creases will bend at 90 degrees.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-blue-50/60 border border-blue-200">
              <div className="inline-block px-2.5 py-1 rounded bg-blue-600 text-white font-extrabold text-[10px] uppercase mb-2">
                Solid Blue Line
              </div>
              <h4 className="text-sm font-bold text-black mb-1">Bleed Zone (0.125" / 3mm)</h4>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Background colors and edge-to-edge patterns must extend all the way to this line to prevent accidental unprinted white borders if paper shifts slightly.
              </p>
            </div>
          </div>
        </div>

        {/* Free Pre-Flight Check Callout */}
        <div className="bg-[#f8fafc] p-8 sm:p-10 rounded-3xl border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              PEACE OF MIND PRE-FLIGHT
            </div>
            <h3 className="text-lg sm:text-xl font-black uppercase text-black mb-1">
              Unsure if your artwork is 100% print-ready?
            </h3>
            <p className="text-xs text-gray-600 max-w-xl leading-relaxed font-medium">
              Don’t worry! When you upload your artwork, our senior prepress technicians inspect your vectors, resolution, and alignments. If anything requires adjustment, we fix it and notify you before printing.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="bg-[#0F172A] hover:bg-black text-white text-xs font-black uppercase tracking-wider py-3.5 px-6 rounded-full transition-colors shrink-0 shadow-sm"
          >
            REQUEST FREE ART AUDIT
          </Link>
        </div>

      </div>
    </div>
  );
}
