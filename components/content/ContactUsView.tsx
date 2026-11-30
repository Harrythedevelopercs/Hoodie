'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function ContactUsView() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    packagingType: 'Mailer Boxes',
    volume: '100 - 500 units',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          packagingType: formData.packagingType,
          quantity: formData.volume,
          message: formData.message,
          subject: `Contact Request: ${formData.packagingType} (${formData.volume})`
        })
      });
    } catch (err) {
      console.error('Error submitting contact form:', err);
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
          <li className="text-black font-bold">Contact Us</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-12 md:py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] bg-white border border-gray-200 px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0F172A]" />
              WE'RE HERE TO HELP
            </div>
            <h1 className="text-3xl sm:text-5xl font-black uppercase text-black tracking-tight leading-tight mb-4">
              Get in Touch with our Packaging Specialists
            </h1>
            <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed">
              Have a question regarding custom box dimensions, dielines, bulk production runs, or lead times? Our team of packaging engineers and specialists is ready to assist you.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Contact Info & Support Guarantee */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-xl font-black uppercase text-black tracking-tight mb-4">
                Direct Contact Channels
              </h2>
              <p className="text-xs text-gray-600 leading-relaxed mb-6">
                Reach our team directly by phone, email, or schedule a free 1-on-1 virtual structural packaging review.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-[#f8fafc] p-5 rounded-2xl border border-gray-200 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#0F172A] shrink-0 shadow-xs">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Phone Support</div>
                  <a href="tel:571-518-4134" className="text-base font-black text-black hover:underline block mt-0.5">
                    +1 (571) 518-4134
                  </a>
                  <div className="text-[11px] text-gray-500 mt-0.5">Monday – Friday: 8:00 AM – 6:00 PM PST</div>
                </div>
              </div>

              <div className="bg-[#f8fafc] p-5 rounded-2xl border border-gray-200 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#0F172A] shrink-0 shadow-xs">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Email Inquiry</div>
                  <a href="mailto:support@sgcprintingsolutions.com" className="text-base font-black text-black hover:underline block mt-0.5">
                    support@sgcprintingsolutions.com
                  </a>
                  <div className="text-[11px] text-gray-500 mt-0.5">Average response time under 2 business hours</div>
                </div>
              </div>

              <div className="bg-[#f8fafc] p-5 rounded-2xl border border-gray-200 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-[#0F172A] shrink-0 shadow-xs">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">Headquarters & Production</div>
                  <div className="text-sm font-bold text-black mt-0.5">SGC Printing Solutions</div>
                  <div className="text-[11px] text-gray-500">2445 Truxtun Rd, Suite 105, San Diego, CA 92106</div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#0F172A] text-white rounded-3xl space-y-3">
              <div className="text-xs font-black uppercase tracking-wider text-gray-300">
                24-Hour Digital Proofing SLA
              </div>
              <h3 className="text-base font-bold">
                Every custom order receives a complimentary 3D pre-flight review.
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed font-medium">
                Our pre-press technicians inspect bleed zones, vector resolution, fold crease margins, and ink densities before a single sheet of corrugated board enters manufacturing.
              </p>
            </div>
          </div>

          {/* Right Column: Contact & Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm">
              <h2 className="text-xl font-black uppercase text-black tracking-tight mb-2">
                Send Us a Message
              </h2>
              <p className="text-xs text-gray-500 mb-6 font-medium">
                Fill in your project specifications below and a dedicated packaging specialist will follow up with pricing and dielines.
              </p>

              {submitted ? (
                <div className="bg-[#f8fafc] p-8 rounded-2xl border border-emerald-200 text-center space-y-3 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h3 className="text-lg font-black uppercase text-black">
                    Inquiry Received!
                  </h3>
                  <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
                    Thank you for contacting SGC Printing Solutions. A packaging specialist has received your specifications and will follow up within 2 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-bold text-[#0F172A] hover:underline"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0F172A] bg-gray-50 text-black font-medium"
                        placeholder="Sarah"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0F172A] bg-gray-50 text-black font-medium"
                        placeholder="Miller"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0F172A] bg-gray-50 text-black font-medium"
                        placeholder="sarah@yourbrand.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0F172A] bg-gray-50 text-black font-medium"
                        placeholder="+1 (555) 019-2834"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">
                        Packaging Interest
                      </label>
                      <select
                        value={formData.packagingType}
                        onChange={(e) => setFormData({ ...formData, packagingType: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0F172A] bg-gray-50 text-black font-medium"
                      >
                        <option>Mailer Boxes</option>
                        <option>Shipping Boxes</option>
                        <option>Folding Cartons</option>
                        <option>Poly & Bubble Mailers</option>
                        <option>Tape, Tissue & Stickers</option>
                        <option>Specialty Rigid Gift Boxes</option>
                        <option>Custom Engineered Inserts</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">
                        Estimated Volume
                      </label>
                      <select
                        value={formData.volume}
                        onChange={(e) => setFormData({ ...formData, volume: e.target.value })}
                        className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0F172A] bg-gray-50 text-black font-medium"
                      >
                        <option>10 - 100 units</option>
                        <option>100 - 500 units</option>
                        <option>500 - 2,500 units</option>
                        <option>2,500 - 10,000 units</option>
                        <option>10,000+ units (Enterprise)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-gray-700 mb-1.5">
                      Project Details & Dimensions *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full text-xs p-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0F172A] bg-gray-50 text-black font-medium"
                      placeholder="Please share your required box dimensions (L x W x D), target timeline, or special requirements (e.g. interior print, foil stamping, foam inserts)..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#0F172A] hover:bg-black text-white text-xs font-black uppercase tracking-wider py-4 rounded-full transition-colors flex items-center justify-center gap-2 shadow-md"
                  >
                    <Send className="w-4 h-4" />
                    SEND INQUIRY
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
