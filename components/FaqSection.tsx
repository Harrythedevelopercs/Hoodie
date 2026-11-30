'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What types of custom packaging does your company offer?',
      a: 'We specialize in a comprehensive array of custom packaging solutions, including custom mailer boxes, corrugated shipping boxes, folding carton retail boxes, poly mailers, compostable mailers, branded tissue paper, and reinforced water-activated tape. Each product is engineered with both durability and stunning aesthetics.',
    },
    {
      q: 'Is there a minimum order quantity for custom packaging?',
      a: 'We believe premium packaging shouldn’t require thousands in upfront capital. That’s why we offer industry-low minimum order quantities starting at just 10 units for custom boxes, allowing you to launch with confidence, test new designs, and preserve cash flow.',
    },
    {
      q: "What's the difference between stock packaging and custom packaging?",
      a: 'Stock packaging refers to generic, plain brown or white boxes with standard fixed dimensions. Custom packaging is engineered to your product’s precise specifications, displaying full exterior and interior CMYK artwork, personalized brand messaging, and bespoke dieline inserts.',
    },
    {
      q: 'Can I get a prototype or sample of my custom packaging before placing a large order?',
      a: 'Yes, absolutely! You can order our comprehensive sample pack to touch and feel our flutes, papers, and print finishes. We also credit 100% of your sample cost back to your account when you place your production order within 30 days of delivery.',
    },
    {
      q: 'What are the standard production lead times?',
      a: 'Standard orders produce and ship in approximately 10 to 14 business days. For urgent campaigns or holiday rushes, we offer expedited rush turnaround options that get boxes out the door in as fast as 5 to 7 business days.',
    },
    {
      q: 'Are all SGC packaging materials eco-friendly and recyclable?',
      a: 'Yes! Sustainability is at our core. All corrugated boxes are manufactured from FSC® certified post-consumer recycled fibers, printed with soy- and water-based non-toxic inks, and are 100% curbside recyclable and compostable.',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-black tracking-tight">
            NEW TO PACKAGING? READ OUR <span className="highlight-badge">FAQS</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm font-semibold tracking-wider text-gray-500 uppercase">
            FIND ANSWERS TO COMMON QUESTIONS ABOUT OUR PRODUCTS AND SERVICES.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-gray-200 rounded-2xl overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 bg-[#fbfbfb] hover:bg-gray-50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 uppercase tracking-tight">
                    {faq.q}
                  </h3>
                  <div
                    className={`w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-[#0F172A] text-white' : 'text-gray-700'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="p-6 sm:p-7 pt-0 bg-[#fbfbfb] text-sm text-gray-600 leading-relaxed font-medium border-t border-gray-100">
                    <p className="pt-4">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
