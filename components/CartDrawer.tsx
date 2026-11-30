'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import {
  X,
  Trash2,
  Plus,
  Minus,
  FileText,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Phone,
  Mail,
  Send,
  Clock,
  HelpCircle,
  Package
} from 'lucide-react';

export default function CartDrawer() {
  const { isCartOpen, closeCart, items, updateQuantity, removeItem, clearCart, cartCount, subtotal } = useCart();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    zip: '',
    notes: '',
    requestSwatches: false
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedQuoteId, setSubmittedQuoteId] = useState<string | null>(null);

  if (!isCartOpen) return null;

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const randomQuoteNum = Math.floor(10000 + Math.random() * 90000);
    const quoteId = `SGC-Q-${randomQuoteNum}`;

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
          zip: formData.zip,
          notes: formData.notes,
          includeSwatches: formData.requestSwatches,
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
      // Fallback display
      setSubmittedQuoteId(quoteId);
      clearCart();
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedQuoteId(null);
    closeCart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer */}
      <aside
        aria-label="Quote Request Drawer"
        className="absolute inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10"
      >
        <div className="w-screen max-w-lg bg-white shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-gray-100 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-slate-100 text-[#0F172A] rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black uppercase text-black tracking-tight">
                  Quote Request Basket
                </h2>
                <p className="text-[11px] text-gray-500 font-medium">
                  {items.length === 0
                    ? 'No products added yet'
                    : `${items.length} item(s) selected • No payment required`}
                </p>
              </div>
            </div>

            <button
              onClick={closeCart}
              className="p-2 text-gray-400 hover:text-black rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close quote drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Value Banner */}
          {!submittedQuoteId && (
            <div className="bg-[#f8fafc] px-6 py-2.5 border-b border-gray-200 flex items-center gap-2 text-[11px] font-bold text-gray-700">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% Free Custom Quotes • 24hr Digital Proofs • Zero Obligation</span>
            </div>
          )}

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
            
            {/* SUCCESS STATE */}
            {submittedQuoteId ? (
              <div className="text-center py-10 space-y-5">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div className="space-y-2">
                  <span className="inline-block text-xs font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Quote Request Received
                  </span>
                  <h3 className="text-2xl font-black uppercase text-black">
                    Thank You, {formData.name || 'Valued Customer'}!
                  </h3>
                  <p className="text-xs font-bold text-gray-400 tracking-widest">
                    REFERENCE ID: <span className="text-[#0F172A] font-black">{submittedQuoteId}</span>
                  </p>
                </div>

                <div className="bg-[#f8fafc] border border-gray-200 rounded-2xl p-5 text-left space-y-3 max-w-sm mx-auto text-xs text-gray-600 font-medium">
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" />
                    <span>
                      Our packaging engineers are preparing your formal quote and 3D dieline proof.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" />
                    <span>
                      A detailed PDF proposal will be sent to <strong className="text-black">{formData.email || 'your email'}</strong> within 24 business hours.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="w-4 h-4 text-[#0F172A] shrink-0 mt-0.5" />
                    <span>
                      Need immediate assistance? Call our direct engineering line at <strong className="text-black">+1 (571) 518-4134</strong>.
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex flex-col gap-2.5">
                  <button
                    onClick={handleReset}
                    className="w-full bg-[#0F172A] hover:bg-black text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-full transition-colors shadow-md"
                  >
                    Done & Browse More Packaging
                  </button>
                  <a
                    href="tel:571-518-4134"
                    className="w-full bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 text-xs font-bold uppercase tracking-wider py-3.5 rounded-full transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#0F172A]" />
                    Call (571) 518-4134 Now
                  </a>
                </div>
              </div>
            ) : items.length === 0 ? (
              /* EMPTY STATE */
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                  <Package className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-gray-900 uppercase">
                  Your quote basket is empty
                </h3>
                <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto leading-relaxed">
                  Select your desired box styles, dimensions, and estimated quantities to generate an official custom quote.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={closeCart}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-[#0F172A] text-white text-xs font-black uppercase tracking-wider px-6 py-3 rounded-full hover:bg-black transition-colors"
                  >
                    Explore Products
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <Link
                    href="/custom-order"
                    onClick={closeCart}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-gray-100 text-gray-800 text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-full hover:bg-gray-200 transition-colors"
                  >
                    Custom Enterprise Quote
                  </Link>
                </div>
              </div>
            ) : (
              /* ITEMS + QUOTE FORM */
              <>
                {/* Selected Products List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-gray-700">
                    <span>1. Selected Packaging Specs</span>
                    <button
                      onClick={clearCart}
                      className="text-gray-400 hover:text-red-600 text-[11px] font-semibold lowercase underline"
                    >
                      clear all
                    </button>
                  </div>

                  <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl bg-white overflow-hidden">
                    {items.map((item) => (
                      <div key={item.id} className="p-3.5 flex gap-3.5 items-start">
                        <div className="relative w-16 h-16 bg-slate-100 rounded-lg p-1.5 border border-gray-200 shrink-0">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-contain"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-start gap-2">
                            <h4 className="text-xs font-bold text-black uppercase truncate">
                              {item.title}
                            </h4>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-gray-400 hover:text-red-500 p-0.5"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <p className="text-[11px] text-gray-500 mt-0.5 font-medium">
                            Size: <span className="font-semibold text-gray-700">{item.size}</span>
                            {item.material ? ` • ${item.material}` : ''}
                            {item.printSides ? ` • ${item.printSides}` : ''}
                          </p>

                          <div className="mt-2.5 flex items-center justify-between">
                            {/* Quantity buttons */}
                            <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 10)}
                                className="p-1 hover:bg-gray-100 text-gray-600"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-2.5 h-2.5" />
                              </button>
                              <span className="px-2 text-xs font-bold text-black min-w-[32px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 10)}
                                className="p-1 hover:bg-gray-100 text-gray-600"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-2.5 h-2.5" />
                              </button>
                            </div>

                            {/* Estimated Price Indicator */}
                            <div className="text-right">
                              <span className="text-[10px] text-gray-400 block uppercase font-medium">
                                Est. Unit Price
                              </span>
                              <span className="text-xs font-black text-black">
                                ~${item.unitPrice.toFixed(2)}/ea
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quote Request Form */}
                <form onSubmit={handleSubmitQuote} className="space-y-4 pt-2 border-t border-gray-100">
                  <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-gray-700">
                    <span>2. Where Should We Send Your Quote?</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Sarah Jenkins"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                        Company / Brand *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Lumina Goods Co."
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="sarah@luminagoods.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                      Delivery Zip Code / City (For Freight Quotes)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 94107 San Francisco, CA"
                      value={formData.zip}
                      onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-600 mb-1">
                      Project Notes / Special Finishes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Need foil stamping, inside printing, or rush delivery by next month..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-gray-300 text-xs focus:outline-none focus:border-[#0F172A] bg-white"
                    />
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={formData.requestSwatches}
                      onChange={(e) => setFormData({ ...formData, requestSwatches: e.target.checked })}
                      className="w-4 h-4 rounded border-gray-300 text-[#0F172A] focus:ring-0"
                    />
                    <span className="text-xs text-gray-700 font-medium">
                      Also include free material swatch samples in my quote package
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#0F172A] hover:bg-black text-white font-black uppercase text-xs py-4 px-6 rounded-full tracking-[2px] transition-all flex items-center justify-center gap-2 shadow-lg hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? 'GENERATING QUOTE REQUEST...' : 'SUBMIT QUOTE REQUEST'}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-gray-400 pt-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Zero commitment • No credit card required • 24hr response</span>
                  </div>
                </form>
              </>
            )}

          </div>

          {/* Footer Assistance */}
          {!submittedQuoteId && (
            <div className="p-4 bg-[#f8fafc] border-t border-gray-200 flex items-center justify-between text-xs text-gray-600">
              <span className="font-semibold">Need custom dielines or high-volume help?</span>
              <a
                href="tel:571-518-4134"
                className="font-bold text-black hover:underline flex items-center gap-1 text-[11px]"
              >
                <Phone className="w-3.5 h-3.5 text-[#0F172A]" />
                (571) 518-4134
              </a>
            </div>
          )}

        </div>
      </aside>
    </div>
  );
}
