'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function PromoBanners() {
  const cards = [
    {
      title: 'GET CUSTOM PACKAGING TODAY',
      subtitle: 'Premium branded mailers & retail boxes',
      image: '/images/arka/brand-story-hero.png',
      href: '#products',
      bgColor: 'bg-[#F8FAFC]',
      btnText: 'DESIGN PACKAGING',
    },
    {
      title: 'GET CUSTOM TISSUE TODAY',
      subtitle: 'FSC-certified printed wrapping sheets',
      image: '/images/arka/brand-tissue-paper.png',
      href: '#products',
      bgColor: 'bg-[#F1F5F9]',
      btnText: 'EXPLORE TISSUE',
    },
    {
      title: 'GET CUSTOM STICKERS TODAY',
      subtitle: 'Roll labels & die-cut vinyl stickers',
      image: '/images/arka/brand-sticker.png',
      href: '#products',
      bgColor: 'bg-[#F8FAFC]',
      btnText: 'ORDER STICKERS',
    },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className={`${card.bgColor} rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-gray-200 group hover:shadow-lg transition-all duration-300 relative overflow-hidden`}
            >
              <div className="z-10 mb-6">
                <span className="text-[11px] font-black uppercase tracking-widest text-[#0F172A]">
                  QUICK ORDER
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-black uppercase mt-1 leading-tight tracking-tight">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1.5 font-medium">
                  {card.subtitle}
                </p>
              </div>

              <div className="relative w-full h-44 my-2 z-10 flex items-center justify-center">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="z-10 pt-4">
                <Link
                  href={card.href}
                  className="inline-flex items-center justify-between w-full bg-[#0F172A] text-white font-extrabold text-xs uppercase tracking-wider py-3 px-5 rounded-full hover:bg-black transition-colors"
                >
                  <span>{card.btnText}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
