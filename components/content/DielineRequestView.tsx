'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Download,
  FileText,
  Box,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  Send
} from 'lucide-react';

export default function DielineRequestView() {
  const [requested, setRequested] = useState(false);
  const [customForm, setCustomForm] = useState({
    name: '',
    email: '',
    boxType: 'Custom Mailer Box',
    length: '',
    width: '',
    depth: '',
    unit: 'inches'
  });

  const dielines = [
    { title: 'Custom Mailer Box 6" x 4" x 3"', file: 'SGC-Mailer-6x4x3-Dieline.pdf', size: '1.2 MB' },
    { title: 'Custom Mailer Box 8" x 6" x 4"', file: 'SGC-Mailer-8x6x4-Dieline.pdf', size: '1.4 MB' },
    { title: 'Custom Mailer Box 9" x 6" x 4" (Popular)', file: 'SGC-Mailer-9x6x4-Dieline.pdf', size: '1.4 MB' },
    { title: 'Custom Mailer Box 10" x 7" x 3"', file: 'SGC-Mailer-10x7x3-Dieline.pdf', size: '1.5 MB' },
    { title: 'Custom Mailer Box 12" x 9" x 4"', file: 'SGC-Mailer-12x9x4-Dieline.pdf', size: '1.8 MB' },
    { title: 'Custom Shipping Box 8" x 8" x 8"', file: 'SGC-Shipper-8x8x8-Dieline.pdf', size: '1.1 MB' },
    { title: 'Custom Shipping Box 10" x 10" x 10"', file: 'SGC-Shipper-10x10x10-Dieline.pdf', size: '1.3 MB' },
    { title: 'Custom Shipping Box 12" x 12" x 6"', file: 'SGC-Shipper-12x12x6-Dieline.pdf', size: '1.4 MB' },
    { title: 'Custom Folding Carton STE 3" x 3" x 5"', file: 'SGC-Carton-3x3x5-Dieline.pdf', size: '980 KB' },
    { title: 'Custom Folding Carton RTE 4" x 2" x 6"', file: 'SGC-Carton-4x2x6-Dieline.pdf', size: '1.0 MB' },
    { title: 'Custom Poly Mailer 9" x 12"', file: 'SGC-PolyMailer-9x12-Dieline.pdf', size: '650 KB' },
    { title: 'Custom Poly Mailer 12" x 15.5"', file: 'SGC-PolyMailer-12x15-Dieline.pdf', size: '720 KB' }
  ];

  const handleDownload = (filename: string) => {
    alert(`Downloading vector template: ${filename}`);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRequested(true);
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
          <li className="text-black font-bold">Dieline Library & Requests</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] bg-white border border-gray-200 px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
              <Download className="w-3.5 h-3.5 text-[#0F172A]" />
              PRODUCTION TEMPLATES
            </div>
            <h1 className="text-3xl sm:text-5xl font-black uppercase text-black tracking-tight leading-tight mb-4">
              Download Vector Dieline Templates
            </h1>
            <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
              Download exact vector dielines formatted with bleed lines, safe zones, and crease markings for Adobe Illustrator, Photoshop, and InDesign. Need custom dimensions? Request a bespoke template below at zero charge.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Standard Dielines Grid */}
        <div>
          <h2 className="text-xl sm:text-2xl font-black uppercase text-black tracking-tight mb-2">
            Top Standard Dieline Templates (Instant Download)
          </h2>
          <p className="text-xs text-gray-500 mb-6 font-medium">
            Vector PDF format compatible with Adobe Illustrator and Affinity Designer.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {dielines.map((d, idx) => (
              <div
                key={idx}
                className="bg-[#f8fafc] p-5 rounded-2xl border border-gray-200 flex items-center justify-between hover:border-gray-400 transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0 pr-2">
                  <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#0F172A] shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-black truncate uppercase">
                      {d.title}
                    </div>
                    <div className="text-[10px] text-gray-500 font-medium">
                      PDF • {d.size}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleDownload(d.file)}
                  className="p-2.5 rounded-full bg-white hover:bg-[#0F172A] hover:text-white text-gray-800 border border-gray-200 shadow-xs transition-colors shrink-0"
                  title={`Download ${d.file}`}
                  aria-label={`Download ${d.file}`}
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Dimension Request Form */}
        <div className="bg-[#f8fafc] p-8 sm:p-12 rounded-3xl border border-gray-200">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-black uppercase text-black tracking-tight mb-2">
              Need a Custom Dimension Dieline?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed mb-8">
              We manufacture custom box dimensions down to the exact millimeter with zero die tooling charges. Submit your desired dimensions below and our packaging engineers will generate and email your custom dieline within 4 hours.
            </p>

            {requested ? (
              <div className="bg-white p-6 rounded-2xl border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="text-sm font-black uppercase text-black">
                  Custom Dieline Request Received!
                </h4>
                <p className="text-xs text-gray-600">
                  Our engineering team is creating your vector dieline template and will email it to {customForm.email || 'your email'} shortly.
                </p>
                <button
                  onClick={() => setRequested(false)}
                  className="text-xs font-bold text-[#0F172A] hover:underline pt-2 block mx-auto"
                >
                  Request another dimension
                </button>
              </div>
            ) : (
              <form onSubmit={handleCustomSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customForm.name}
                      onChange={(e) => setCustomForm({ ...customForm, name: e.target.value })}
                      className="w-full text-xs p-3 rounded-xl border border-gray-300 bg-white text-black font-medium focus:outline-none focus:border-[#0F172A]"
                      placeholder="Alex Taylor"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={customForm.email}
                      onChange={(e) => setCustomForm({ ...customForm, email: e.target.value })}
                      className="w-full text-xs p-3 rounded-xl border border-gray-300 bg-white text-black font-medium focus:outline-none focus:border-[#0F172A]"
                      placeholder="alex@brand.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                      Packaging Structure
                    </label>
                    <select
                      value={customForm.boxType}
                      onChange={(e) => setCustomForm({ ...customForm, boxType: e.target.value })}
                      className="w-full text-xs p-3 rounded-xl border border-gray-300 bg-white text-black font-medium focus:outline-none focus:border-[#0F172A]"
                    >
                      <option>Custom Mailer Box (Roll End Tuck)</option>
                      <option>Custom Shipping Box (RSC)</option>
                      <option>Folding Carton (Straight Tuck)</option>
                      <option>Rigid Magnetic Luxury Box</option>
                      <option>Custom Foam / Partition Insert</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                      Length (L)
                    </label>
                    <input
                      type="text"
                      required
                      value={customForm.length}
                      onChange={(e) => setCustomForm({ ...customForm, length: e.target.value })}
                      className="w-full text-xs p-3 rounded-xl border border-gray-300 bg-white text-black font-medium focus:outline-none focus:border-[#0F172A]"
                      placeholder="e.g. 10.5"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1">
                      Width (W) x Depth (D)
                    </label>
                    <input
                      type="text"
                      required
                      value={customForm.width}
                      onChange={(e) => setCustomForm({ ...customForm, width: e.target.value })}
                      className="w-full text-xs p-3 rounded-xl border border-gray-300 bg-white text-black font-medium focus:outline-none focus:border-[#0F172A]"
                      placeholder="e.g. 8.0 x 3.5"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-[#0F172A] hover:bg-black text-white text-xs font-black uppercase tracking-wider py-3.5 px-8 rounded-full transition-colors flex items-center gap-2 shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  REQUEST FREE CUSTOM DIELINE
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
