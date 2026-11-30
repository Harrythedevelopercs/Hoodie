'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, X } from 'lucide-react';

export default function StickyOrderBadge() {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      aria-label="Free Samples quick access"
      className="hidden sm:block fixed bottom-6 right-6 z-30"
    >
      {expanded ? (
        <div className="bg-[#0F172A] text-white font-black p-5 rounded-2xl shadow-2xl border border-gray-700 flex flex-col gap-2.5 max-w-[280px] animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-white">
              <Sparkles className="w-4 h-4 text-white" />
              FREE SAMPLES
            </div>
            <button
              onClick={() => setExpanded(false)}
              aria-label="Close free samples card"
              className="p-1 hover:bg-white/10 rounded-full transition-colors text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs font-medium leading-snug text-gray-300">
            Put our print & box quality to the test before placing your bulk production run.
          </p>

          <Link
            href="/free-sample"
            onClick={() => setExpanded(false)}
            className="inline-block text-center bg-white text-[#0F172A] text-xs uppercase tracking-wider font-extrabold py-2.5 px-4 rounded-full hover:bg-gray-100 transition-colors shadow-sm"
          >
            REQUEST SAMPLES
          </Link>
        </div>
      ) : (
        <button
          onClick={() => setExpanded(true)}
          className="bg-[#0F172A] text-white font-black text-xs uppercase tracking-wider py-3 px-4 rounded-full shadow-2xl border border-gray-700 flex items-center gap-2 hover:bg-black hover:scale-105 transition-all"
          title="Free Samples Kit"
        >
          <Sparkles className="w-4 h-4 text-white" />
          <span>FREE SAMPLES</span>
        </button>
      )}
    </aside>
  );
}
