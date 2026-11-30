'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import {
  FileText,
  Trash2,
  Plus,
  Minus,
  CheckCircle2,
  Clock,
  Mail,
  Phone,
  ShieldCheck,
  Send,
  ChevronRight,
  Package,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function QuotePageView() {
  const { items, updateQuantity, removeItem, clearCart, cartCount, subtotal } = useCart();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    targetDelivery: '',
    finishes: 'Standard Matte Aqueous',
    notes: '',
    includeSwatches: true
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedQuoteId, setSubmittedQuoteId] = useState<string | null>(null);

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const quoteId = `SGC-Q-${randomNum}`;

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          quoteId,
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          city: formData.city,
          state: formData.state,
          zip: formData.zip,
          targetDelivery: formData.targetDelivery,
          finishes: formData.finishes,
          notes: formData.notes,
          includeSwatches: formData.includeSwatches,
          items: items.map((it) => ({
            id: it.id,
            productSlug: it.productSlug,
            title: it.title,
            size: it.size,
            quantity: it.quantity,
            unitPrice: it.unitPrice,
            material: it.material,
            printSides: it.printSides
          }))
        })
      });

      const data = await res.json();
      setSubmittedQuoteId(data.quoteId || quoteId);
      clearCart();
    } catch (err) {
      console.error('Error submitting quote:', err);
      setSubmittedQuoteId(quoteId);
      clearCart();
    } finally {
      setSubmitting(false);
    }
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
          <li className="text-black font-bold">Quote Request</li>
        </ol>
      </nav>

      {/* Header Banner */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-12 lg:py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] bg-white border border-gray-200 px-3.5 py-1.5 rounded-full mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#0F172A]" />
              100% QUOTE-BASED PACKAGING PARTNER
            </div>
            <h1 className="text-3xl sm:text-4xl font-black uppercase text-black tracking-tight leading-tight mb-3">
              Request a Custom Packaging Quote
            </h1>
            <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
              We specialize in custom-tailored runs with volume tier discounting. Review your packaging specifications below and submit your request. Our structural engineers will review your geometry and email a formal PDF proposal within 24 business hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SUCCESS CONFIRMATION */}
        {submittedQuoteId ? (
          <div className="max-w-2xl mx-auto bg-[#f8fafc] border border-gray-200 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-sm">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="inline-block text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3.5 py-1 rounded-full border border-emerald-200">
                Quote Request Successfully Submitted
              </span>
              <h2 className="text-3xl font-black uppercase text-black">
                Thank You, {formData.name || 'Valued Partner'}!
              </h2>
              <p className="text-xs font-bold text-gray-400 tracking-widest">
                QUOTE REFERENCE ID: <span className="text-[#0F172A] font-black text-sm">{submittedQuoteId}</span>
              </p>
            </div>

            <p className="text-sm text-gray-600 max-w-lg mx-auto leading-relaxed">
              Our prepress team is preparing your custom structural dieline and volume pricing schedule. A formal proposal has been logged and will be delivered to <strong className="text-black">{formData.email || 'your email'}</strong> within 24 business hours.
            </p>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 text-left max-w-lg mx-auto space-y-3 text-xs text-gray-700">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#0F172A] shrink-0" />
                <span>Response Time: <strong>Within 24 business hours</strong></span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Includes <strong>Free 3D Pre-Press Digital Proof</strong></span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#0F172A] shrink-0" />
                <span>Immediate inquiries: <strong>+1 (571) 518-4134</strong></span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/all-products"
                className="px-8 py-4 bg-[#0F172A] hover:bg-black text-white text-xs font-black uppercase tracking-wider rounded-full transition-colors shadow-sm text-center"
              >
                Browse More Packaging
              </Link>
              <a
                href="tel:571-518-4134"
                className="px-8 py-4 bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 text-xs font-bold uppercase tracking-wider rounded-full transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#0F172A]" />
                Call (571) 518-4134
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Selected Items Review */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black uppercase tracking-tight text-black flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#0F172A]" />
                  Selected Packaging Items ({items.length})
                </h2>
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-gray-400 hover:text-red-600 font-semibold underline"
                  >
                    Clear all items
                  </button>
                )}
              </div>

              {items.length === 0 ? (
                <div className="bg-[#f8fafc] border border-gray-200 rounded-2xl p-8 text-center space-y-4">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto text-gray-400 border border-gray-200">
                    <Package className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold uppercase text-black">
                    No Products In Your Quote Basket
                  </h3>
                  <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                    You can still fill out the form on the right for a general custom packaging inquiry, or select items from our catalog to get specific dimension-based pricing.
                  </p>
                  <Link
                    href="/all-products"
                    className="inline-flex items-center gap-2 bg-[#0F172A] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-full hover:bg-black transition-colors"
                  >
                    Explore Catalog
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="divide-y divide-gray-100 border border-gray-200 rounded-2xl bg-white overflow-hidden shadow-xs">
                    {items.map((item) => (
                      <div key={item.id} className="p-4 sm:p-5 flex gap-4 items-start">
                        <div className="relative w-20 h-20 bg-slate-100 rounded-xl p-2 border border-gray-200 shrink-0">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-contain"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start">
                            <h4 className="text-sm font-bold text-black uppercase truncate">
                              {item.title}
                            </h4>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-gray-400 hover:text-red-500 p-1"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <p className="text-xs text-gray-500 mt-1 font-medium">
                            Size: <strong className="text-gray-700">{item.size}</strong>
                            {item.material ? ` • ${item.material}` : ''}
                            {item.printSides ? ` • ${item.printSides}` : ''}
                          </p>

                          <div className="mt-3 flex items-center justify-between">
                            {/* Quantity buttons */}
                            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 10)}
                                className="p-1.5 hover:bg-gray-100 text-gray-600"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-3 text-xs font-bold text-black min-w-[36px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 10)}
                                className="p-1.5 hover:bg-gray-100 text-gray-600"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            {/* Estimated Unit Price */}
                            <div className="text-right">
                              <span className="text-[10px] text-gray-400 uppercase font-semibold block">
                                Est. Unit Price
                              </span>
                              <span className="text-sm font-black text-black">
                                ~${item.unitPrice.toFixed(2)}/ea
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Disclaimer */}
                  <div className="bg-[#f8fafc] border border-gray-200 rounded-xl p-4 text-xs text-gray-600 space-y-1">
                    <div className="font-bold text-black flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      How SGC Quote Pricing Works
                    </div>
                    <p className="text-[11px] leading-relaxed text-gray-500">
                      Estimated unit prices are indicative based on base flute and standard ink coverage. Your formal PDF quote will include volume tier discounts, bulk freight savings, and custom embellishment options (spot UV, foil, emboss).
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Quote Request Form */}
            <div className="lg:col-span-6 bg-[#f8fafc] border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="mb-6">
                <span className="text-xs font-black uppercase tracking-wider text-[#0F172A] mb-1 block">
                  Official Quote Request
                </span>
                <h3 className="text-xl font-black uppercase text-black">
                  Enter Your Business Details
                </h3>
                <p className="text-xs text-gray-500 font-medium mt-1">
                  Our packaging engineers review every request and respond within 24 business hours. Zero credit card or payment required.
                </p>
              </div>

              <form onSubmit={handleSubmitQuote} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Company / Brand *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Acme Co."
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (571) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      City & State (For Freight Rates)
                    </label>
                    <input
                      type="text"
                      placeholder="San Francisco, CA"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Zip / Postal *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="94107"
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Desired Delivery Timeline
                    </label>
                    <select
                      value={formData.targetDelivery}
                      onChange={(e) => setFormData({ ...formData, targetDelivery: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                    >
                      <option value="Flexible (Standard 10-14 days)">Flexible (Standard 10-14 days)</option>
                      <option value="Rush (6-8 business days)">Rush Production (6-8 business days)</option>
                      <option value="1-2 Months">1 to 2 Months (Future Launch)</option>
                      <option value="Quarterly Releases">Scheduled Pallet Blanket Orders</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Finish / Embellishment
                    </label>
                    <select
                      value={formData.finishes}
                      onChange={(e) => setFormData({ ...formData, finishes: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                    >
                      <option value="Standard Matte Aqueous">Standard Matte Aqueous</option>
                      <option value="High Gloss UV">High Gloss UV Coating</option>
                      <option value="Soft-Touch Velvet">Soft-Touch Velvet Laminate</option>
                      <option value="Spot UV + Foil Stamping">Spot UV + Metallic Foil Stamp</option>
                      <option value="Uncoated Natural Raw Kraft">Uncoated Natural Raw Kraft</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Project Notes & Dimensions (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your product weight, fragile interior requirements, custom inserts, or any exact sizing needs..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                  />
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={formData.includeSwatches}
                    onChange={(e) => setFormData({ ...formData, includeSwatches: e.target.checked })}
                    className="w-4 h-4 rounded border-gray-300 text-[#0F172A] focus:ring-0 mt-0.5"
                  />
                  <span className="text-xs text-gray-700 font-medium leading-relaxed">
                    Yes, please mail me physical paper and flute material swatches for testing
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#0F172A] hover:bg-black text-white font-black uppercase text-xs py-4 px-6 rounded-full tracking-[2px] transition-all flex items-center justify-center gap-2 shadow-md hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'GENERATING QUOTE REQUEST...' : 'SUBMIT QUOTE REQUEST'}
                </button>

                <div className="flex items-center justify-center gap-2 text-[11px] font-medium text-gray-500 pt-1 text-center">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% Free • No Payment Required • Formal Proposal in 24 Hours</span>
                </div>
              </form>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
