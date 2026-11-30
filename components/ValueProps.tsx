'use client';

import React from 'react';
import Image from 'next/image';

export default function ValueProps() {
  const props = [
    {
      title: 'Low Minimums',
      subtitle: 'Only order what you need.',
      image: '/images/arka/Frame_428.png',
    },
    {
      title: 'Sustainable Options',
      subtitle: 'Options for a better world.',
      image: '/images/arka/Frame_432.png',
    },
    {
      title: 'Fully Customizable',
      subtitle: 'Your size, your colors, your brand.',
      image: '/images/arka/Frame_433_0bb1965a-0b07-40b5-bb76-2c75790a53ab.png',
    },
    {
      title: 'Quick Turnaround',
      subtitle: 'Get it when you need it.',
      image: '/images/arka/Frame_436.png',
    },
  ];

  return (
    <section className="bg-white py-10 border-b border-gray-100">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 items-center justify-between">
          {props.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-center sm:justify-start gap-4 p-2 group"
            >
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-full bg-[#f8f9fa] p-2 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={56}
                  height={56}
                  className="object-contain"
                />
              </div>

              <div>
                <h3 className="text-base sm:text-lg font-bold text-black tracking-tight leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-500 font-medium">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
