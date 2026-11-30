'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Box,
  Layers,
  CheckCircle2,
  Phone,
  Mail,
  Send,
  HelpCircle,
  FileCheck,
  ChevronRight
} from 'lucide-react';

export default function CustomOrderView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    packagingType: 'custom-mailer-boxes',
    quantity: '2,500 - 10,000 units',
    dimensions: '',
    finish: 'Standard Matte',
    customInserts: 'No',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          finishes: formData.finish,
          notes: `Packaging Category: ${formData.packagingType}\nTarget Run: ${formData.quantity}\nDimensions: ${formData.dimensions}\nCustom Inserts: ${formData.customInserts}\nProject Notes: ${formData.notes}`,
          items: [
            {
              id: formData.packagingType,
              productSlug: formData.packagingType,
              title: `Enterprise Order: ${formData.packagingType}`,
              size: formData.dimensions || 'Custom Size',
              quantity: parseInt(formData.quantity) || 2500,
              unitPrice: 0.85,
              material: formData.finish,
              printSides: 'Custom'
            }
          ]
        })
      });
    } catch (err) {
      console.error('Error submitting enterprise quote:', err);
    } finally {
      setSubmitting(false);
      setSubmitted(true);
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
          <li className="text-black font-bold">Custom Enterprise Orders</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-16 lg:py-20 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] bg-white border border-gray-200 px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0F172A]" />
              ENTERPRISE & HIGH VOLUME PACKAGING
            </div>
            <h1 className="text-3xl sm:text-5xl font-black uppercase text-black tracking-tight leading-tight mb-6">
              Bespoke Structural Design & High-Volume Manufacturing
            </h1>
            <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed mb-8">
              Need custom rigid setups, molded pulp inserts, foil-stamped luxury boxes, or volume orders exceeding 10,000 units? SGC Printing Solutions partners with your brand to engineer cost-effective, high-impact packaging manufactured to exact tolerances.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <span className="block text-2xl font-black text-black">Up to 60%</span>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Volume Tier Savings</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <span className="block text-2xl font-black text-black">1:1 Engineer</span>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Dedicated Structural Lead</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <span className="block text-2xl font-black text-black">100% FSC®</span>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Certified Sustainable</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                <span className="block text-2xl font-black text-black">Warehousing</span>
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Just-In-Time Releases</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid: Form + Capabilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Quote Request Form */}
          <div className="lg:col-span-7 bg-[#f8fafc] border border-gray-200 rounded-2xl p-6 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black uppercase text-black">Custom Quote Received!</h3>
                <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                  Thank you for submitting your custom packaging specs. An SGC packaging specialist will review your dimensions and volume tiers and respond within 24 business hours.
                </p>
                <div className="pt-6">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#0F172A] text-white text-xs font-bold uppercase tracking-wider hover:bg-black transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-xl font-black uppercase tracking-tight text-black mb-2">
                    Request a Custom Enterprise Quote
                  </h2>
                  <p className="text-xs text-gray-500 font-medium">
                    Provide your packaging specs below and our structural engineering team will deliver a comprehensive proposal with sample availability and volume pricing.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0F172A]"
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
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0F172A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@brand.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0F172A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0F172A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Packaging Category
                    </label>
                    <select
                      value={formData.packagingType}
                      onChange={(e) => setFormData({ ...formData, packagingType: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0F172A] bg-white"
                    >
                      <option value="custom-mailer-boxes">Custom Corrugated Mailer Boxes</option>
                      <option value="custom-shipping-boxes">Heavy-Duty Shipping Cartons (RSC)</option>
                      <option value="custom-folding-cartons">Folding Product Cartons & SBS</option>
                      <option value="rigid-luxury-boxes">Rigid Setup / Two-Piece Luxury Boxes</option>
                      <option value="poly-mailers">Eco Poly Mailers & Bubble Mailers</option>
                      <option value="custom-inserts">Custom Molded Foam / Pulp Inserts</option>
                      <option value="other">Other Bespoke Format</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Target Run Volume
                    </label>
                    <select
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0F172A] bg-white"
                    >
                      <option value="1,000 - 2,500 units">1,000 - 2,500 units</option>
                      <option value="2,500 - 5,000 units">2,500 - 5,000 units</option>
                      <option value="5,000 - 15,000 units">5,000 - 15,000 units</option>
                      <option value="15,000 - 50,000 units">15,000 - 50,000 units</option>
                      <option value="50,000+ units">50,000+ units (National Freight)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Approx Dimensions (L x W x D in inches)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 10 x 8 x 4 in"
                      value={formData.dimensions}
                      onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0F172A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                      Finishes & Embellishments
                    </label>
                    <select
                      value={formData.finish}
                      onChange={(e) => setFormData({ ...formData, finish: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0F172A] bg-white"
                    >
                      <option value="Standard Matte">Standard Matte Aqueous</option>
                      <option value="High Gloss UV">High Gloss UV Flood</option>
                      <option value="Soft-Touch Velvet">Soft-Touch Velvet Laminate</option>
                      <option value="Spot UV + Emboss">Spot UV + Embossing</option>
                      <option value="Metallic Foil Stamping">Metallic Foil Stamping</option>
                      <option value="Uncoated Natural Kraft">Uncoated Natural Raw Kraft</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1">
                    Project Notes & Target Delivery Timeline
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your product weight, fragile interior requirements, target target delivery date, or any special specifications..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:border-[#0F172A]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-lg bg-[#0F172A] text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Send className="w-4 h-4" />
                  Submit Custom Quote Request
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Capabilities & Guarantees */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
              <h3 className="text-lg font-black uppercase text-black tracking-tight mb-4">
                What SGC Enterprise Delivers
              </h3>
              <ul className="space-y-4 text-xs sm:text-sm text-gray-600">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-black block">Rapid Prototyping & CAD Samples</strong>
                    Receive functional unprinted CAD structural white samples in as little as 3 business days to test your product fit.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-black block">FSC® & G7 Master Certified Printing</strong>
                    Precise color calibration across runs ensures your brand Pantone values match consistently across packaging formats.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-black block">Warehouse Warehousing & Blanket POs</strong>
                    Lock in maximum 50k unit pricing while taking scheduled weekly or monthly pallet releases to preserve cash flow and warehouse space.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-black block">Custom Molded & Corrugated Inserts</strong>
                    Protect fragile bottles, luxury cosmetics, or electronics with drop-test verified custom-fit cavity inserts.
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 space-y-4">
              <h3 className="text-lg font-black uppercase tracking-tight text-white">
                Speak With a Packaging Specialist Now
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed">
                Have a rush launch or need immediate pricing for a board presentation? Our enterprise team is available Monday through Friday 8am – 5pm PT.
              </p>
              <div className="pt-2 space-y-2 text-xs font-semibold">
                <a
                  href="tel:571-518-4134"
                  className="flex items-center gap-3 bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors text-white"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call (571) 518-4134</span>
                </a>
                <a
                  href="mailto:support@sgcprintingsolutions.com"
                  className="flex items-center gap-3 bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-colors text-white"
                >
                  <Mail className="w-4 h-4 text-amber-400" />
                  <span>support@sgcprintingsolutions.com</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
