'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Camera } from 'lucide-react';

export default function InspirationGallery() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const galleryItems = [
    {
      src: '/images/arka/Inspir_material-1.jpg',
      title: 'Botanical Candle Box',
      category: 'Kraft Mailer',
    },
    {
      src: '/images/arka/custom-beard-oil-pink-box.jpg',
      title: 'Beard Grooming Kit',
      category: 'Folding Carton',
    },
    {
      src: '/images/arka/CustomMugBoxes-3.png',
      title: 'Ceramic Drinkware Box',
      category: 'Shipping Box',
    },
    {
      src: '/images/arka/CustomPhoneCaseBoxes-3.png',
      title: 'Minimalist Tech Packaging',
      category: 'Rigid Box',
    },
    {
      src: '/images/arka/hat-inspire-2.png',
      title: 'Streetwear Apparel Box',
      category: 'Mailer Box',
    },
    {
      src: '/images/arka/CustomGolfBallBoxes-2.png',
      title: 'Golf Ball Sleeves',
      category: 'Retail Box',
    },
    {
      src: '/images/arka/CustomLotionBoxes-2_2.png',
      title: 'Organic Body Butter',
      category: 'Beauty Carton',
    },
    {
      src: '/images/arka/CustomTieBoxes-2.png',
      title: 'Silk Tie Presentation',
      category: 'Gift Box',
    },
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const offset = direction === 'left' ? -340 : 340;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Camera className="w-4 h-4 text-[#0F172A]" />
              <span className="text-xs font-black uppercase tracking-widest text-[#0F172A]">
                #SGCPRINTINGSOLUTIONS
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase text-black tracking-tight">
              BE INSPIRED BY OUR <span className="highlight-badge">COMMUNITY</span>
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-gray-500 font-medium">
              See how direct-to-consumer innovators design unboxing moments that get shared across social media.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full border border-gray-300 hover:border-black hover:bg-[#0F172A] hover:text-white transition-all"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full border border-gray-300 hover:border-black hover:bg-[#0F172A] hover:text-white transition-all"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Gallery Strip */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="min-w-[260px] sm:min-w-[300px] max-w-[320px] shrink-0 snap-start bg-[#fcfcfc] rounded-2xl overflow-hidden border border-gray-200 group hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-square w-full bg-[#f6f6f6] overflow-hidden p-4">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-4 bg-white border-t border-gray-100 flex-grow">
                <span className="text-[10px] font-black tracking-wider uppercase text-gray-400">
                  {item.category}
                </span>
                <h4 className="text-sm font-bold text-black uppercase mt-0.5">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
