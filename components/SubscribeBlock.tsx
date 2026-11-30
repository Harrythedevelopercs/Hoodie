'use client';

import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function SubscribeBlock() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="py-14 sm:py-20 bg-[#f4f5f7] border-t border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <span className="text-xs font-black uppercase tracking-widest text-[#0F172A] mb-2 inline-block">
          JOIN 1,000,000+ MERCHANTS
        </span>
        <h2 className="text-2xl sm:text-4xl font-black uppercase text-black tracking-tight">
          GET 10% OFF YOUR FIRST ORDER
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-gray-600 max-w-lg mx-auto font-medium">
          Subscribe for early access to volume discounts, sustainable unboxing guides, and direct packaging advice from our structural engineers.
        </p>

        {isSubmitted ? (
          <div className="mt-8 inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 py-3 px-6 rounded-full text-sm font-bold animate-fadeIn">
            <Check className="w-4 h-4 text-emerald-600" />
            Thank you! Your 10% coupon code is on its way to your inbox.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="w-full sm:flex-1 h-12 px-5 rounded-full border border-gray-300 bg-white text-sm outline-none focus:border-black transition-colors"
            />
            <button
              type="submit"
              className="w-full sm:w-auto h-12 px-8 rounded-full bg-[#0F172A] text-white font-black text-xs uppercase tracking-wider hover:bg-black transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              SUBSCRIBE
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
