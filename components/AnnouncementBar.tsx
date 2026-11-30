'use client';

import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-[#0F172A] text-white py-2 px-4 text-xs md:text-sm font-medium relative text-center">
      <div className="max-w-7xl mx-auto pr-8">
        <span>
          Lead times for standard and rush orders may lengthen starting in November, with holiday closures November 25-29 and December 24 - January 3. Please plan your order dates accordingly.
        </span>
      </div>
      <button
        onClick={() => setIsVisible(false)}
        aria-label="Close Announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-1 rounded-full transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
