'use client';

import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, CheckCircle2, Quote } from 'lucide-react';
import { Review } from '@/lib/db';

interface ReviewsCarouselProps {
  reviews: Review[];
}

export default function ReviewsCarousel({ reviews }: ReviewsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  if (!reviews || reviews.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-gray-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-4xl font-black uppercase text-black tracking-tight mb-2">
          WHAT THEY SAY ABOUT <span className="highlight-badge">SGC</span>
        </h2>
        <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-500 mb-12">
          OUR REPUTATION IS BUILT UPON TRUST AND CUSTOMER SATISFACTION.
        </p>

        {/* Featured Testimonial Card */}
        <div className="relative max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-gray-200">
          <Quote className="w-12 h-12 text-gray-200 absolute top-6 left-6" />

          {/* Star rating */}
          <div className="flex justify-center text-amber-500 gap-1 mb-4">
            {[...Array(reviews[currentIndex].rating)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>

          <h3 className="text-lg sm:text-2xl font-black text-black uppercase tracking-tight mb-4">
            &ldquo;{reviews[currentIndex].title}&rdquo;
          </h3>

          <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium mb-8">
            {reviews[currentIndex].content}
          </p>

          <div className="flex items-center justify-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#0F172A] text-white font-black text-sm flex items-center justify-center">
              {reviews[currentIndex].author.charAt(0)}
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm text-black uppercase">
                  {reviews[currentIndex].author}
                </span>
                {reviews[currentIndex].is_verified === 1 && (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    Verified Buyer
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400 font-medium">
                {reviews[currentIndex].company_name || 'E-Commerce Brand'}
              </p>
            </div>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8 pt-6 border-t border-gray-100">
            <button
              onClick={prev}
              className="p-2 rounded-full border border-gray-200 hover:border-black hover:bg-[#0F172A] hover:text-white transition-colors"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs font-bold text-gray-400 tracking-widest">
              {currentIndex + 1} / {reviews.length}
            </span>

            <button
              onClick={next}
              className="p-2 rounded-full border border-gray-200 hover:border-black hover:bg-[#0F172A] hover:text-white transition-colors"
              aria-label="Next review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
