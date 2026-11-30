'use client';

import React from 'react';
import Image from 'next/image';

export default function HowItWorks() {
  const steps = [
    {
      step: 'STEP 1',
      title: 'Pick your box',
      description: 'Select your packaging type, standard dimensions, or custom sizing that best fits your product line.',
      image: '/images/arka/how-it-works-step1.png',
    },
    {
      step: 'STEP 2',
      title: 'Design in 3D',
      description: 'Use our real-time online 3D design studio to position your artwork, or download a die-line template to design in Illustrator.',
      image: '/images/arka/how-it-works-step2.png',
    },
    {
      step: 'STEP 3',
      title: 'Delivered to your door',
      description: 'Relax as our certified manufacturing facilities produce, inspect, and ship your boxes right to your doorstep in as few as 10 days.',
      image: '/images/arka/how-it-works-step3.png',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#F8FAFC] border-t border-b border-gray-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-black uppercase text-center text-black tracking-tight mb-12 sm:mb-16">
          HOW IT WORKS - 3 SIMPLE STEPS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {steps.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center bg-white group hover:shadow-lg transition-all duration-300"
            >
              {/* Step Image */}
              <div className="relative w-full h-44 mb-6 flex items-end justify-center">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={220}
                  height={170}
                  className="object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Step Pill */}
              <div className="mb-4">
                <span className="inline-block bg-[#0F172A] text-white text-xs font-black tracking-widest uppercase px-4 py-1.5 rounded-full shadow-xs">
                  {item.step}
                </span>
              </div>

              {/* Step Title */}
              <h3 className="text-xl font-black uppercase text-black mb-2 tracking-tight">
                {item.title}
              </h3>

              {/* Step Description */}
              <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed max-w-xs">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
