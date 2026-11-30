'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  HelpCircle,
  Search,
  ChevronDown,
  Sparkles,
  ChevronRight,
  Box,
  Truck,
  RotateCcw,
  Palette,
  FileText
} from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqCategory {
  id: string;
  title: string;
  icon: any;
  items: FaqItem[];
}

export default function FaqView() {
  const [activeCategory, setActiveCategory] = useState<string>('getting-started');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const faqCategories: FaqCategory[] = [
    {
      id: 'getting-started',
      title: 'Getting Started & Ordering',
      icon: Box,
      items: [
        {
          question: "What is the SGC Printing Solutions process, step by step?",
          answer: "First, select your packaging type and dimensions. Second, customize in our real-time 3D studio or upload your vector dieline files. Third, receive your free digital art proof within 24 hours. Once you approve the proof, your packaging immediately enters production, and you receive automated tracking the moment it ships!"
        },
        {
          question: "How is my price determined?",
          answer: "Your price is determined strictly by the packaging model, chosen dimensions, board grade, and production quantity tier. Printing on the exterior of the box in full photographic CMYK is included! There are zero plate fees and zero die-cut setup charges."
        },
        {
          question: "Can I order a physical sample before placing a full production run?",
          answer: "Yes! You can order our Complete Free Packaging Sample Kit to evaluate our board flutes, paper weights, and print finishes. If you order a 1-unit custom digital prototype, the cost is 100% credited back onto your account when you place your production order within 30 days."
        },
        {
          question: "What are your minimum order quantities (MOQs)?",
          answer: "Our minimum order quantity starts at just 10 units for custom mailer boxes, corrugated shippers, and folding cartons. Poly mailers and stock cartons start at 25 units."
        }
      ]
    },
    {
      id: 'proofing-design',
      title: 'Proofing & Artwork Guidelines',
      icon: Palette,
      items: [
        {
          question: "What file formats should I submit for my artwork?",
          answer: "For vector logos and dielines, we recommend PDF, Adobe Illustrator (.ai), or EPS files with all fonts converted to outlines. For raster artwork, photos, or patterns, provide 300 DPI resolution files in TIFF, PSD, or PNG format."
        },
        {
          question: "What color mode should I design in?",
          answer: "Always design in CMYK (Cyan, Magenta, Yellow, Black). RGB color models used by computer screens are converted to CMYK for commercial printing, which can cause subtle color shifts if not pre-formatted."
        },
        {
          question: "How long does proofing take?",
          answer: "Our structural packaging engineers inspect and deliver your digital 2D and 3D proof within 24 hours of placing your order. You have unlimited revisions until you are completely satisfied with the layout."
        },
        {
          question: "Do I have to re-upload artwork when placing a reorder?",
          answer: "No! We keep all your approved dieline files and CMYK color profiles securely archived. Reordering takes less than 30 seconds from your account dashboard."
        }
      ]
    },
    {
      id: 'printing-materials',
      title: 'Printing & Materials',
      icon: FileText,
      items: [
        {
          question: "Can I print on both the inside and outside of the box?",
          answer: "Yes! You can choose Outside Only, Inside Only, or Full Dual-Sided (Inside & Outside) printing. Interior printing is one of the highest-converting unboxing touchpoints for D2C brands."
        },
        {
          question: "What is the difference between E-Flute and B-Flute corrugated board?",
          answer: "E-Flute is approximately 1/16\" thick with 90 flutes per foot, providing a smooth, high-density surface ideal for high-resolution retail graphics. B-Flute is approximately 1/8\" thick, providing extra puncture resistance and compression strength for heavier shipping parcels."
        },
        {
          question: "Are your inks eco-friendly and food-safe?",
          answer: "Yes. SGC uses certified water-based soy and vegetable inks that are non-toxic, emit zero VOCs (volatile organic compounds), and comply with FDA guidelines for food and cosmetic packaging."
        }
      ]
    },
    {
      id: 'shipping-turnaround',
      title: 'Shipping & Turnaround Times',
      icon: Truck,
      items: [
        {
          question: "What is your standard production turnaround time?",
          answer: "Standard production is approximately 10 business days from the moment your digital proof is approved. Stock/unbranded cartons ship within 24-48 hours."
        },
        {
          question: "Do you offer expedited rush production?",
          answer: "Yes! Expedited 5-7 business day rush production is available for time-sensitive product launches and seasonal promotions. Contact our support team for rush schedules."
        },
        {
          question: "How does Carbon-Neutral Shipping work?",
          answer: "Through our logistics partnerships, 100% of the greenhouse gas emissions generated during transit are calculated and offset through certified forestry conservation and renewable energy credits."
        }
      ]
    },
    {
      id: 'returns-guarantee',
      title: 'Quality Guarantee & Refunds',
      icon: RotateCcw,
      items: [
        {
          question: "What is your 100% Quality Guarantee?",
          answer: "If your packaging arrives with any structural defect, manufacturing flaw, or print variance that deviates from your approved proof, we will immediately reprint and expedite replacement cartons at zero cost to you."
        },
        {
          question: "Can I cancel my order once placed?",
          answer: "You may cancel or amend your order anytime prior to approving your digital proof. Once your proof is signed off and paperboard is fed into our high-speed die-cut presses, orders cannot be cancelled."
        }
      ]
    }
  ];

  const currentCat = faqCategories.find((c) => c.id === activeCategory) || faqCategories[0];

  // Search filtering
  const filteredCategories = searchQuery.trim()
    ? faqCategories.map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.answer.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })).filter((cat) => cat.items.length > 0)
    : [currentCat];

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
          <li className="text-black font-bold">Frequently Asked Questions</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-16 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#0F172A] bg-white border border-gray-200 px-3.5 py-1.5 rounded-full mb-4 shadow-sm">
              <HelpCircle className="w-3.5 h-3.5 text-[#0F172A]" />
              HELP CENTER & FAQS
            </div>
            <h1 className="text-3xl sm:text-5xl font-black uppercase text-black tracking-tight leading-tight mb-4">
              How Can We Help You?
            </h1>
            <p className="text-sm sm:text-base text-gray-600 font-medium leading-relaxed mb-8">
              Find instant answers to questions regarding box dimensions, file preparation, volume pricing tiers, sustainability certifications, and delivery timelines.
            </p>

            {/* Search Input */}
            <div className="relative max-w-xl">
              <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by keyword (e.g. proofing, dielines, turnaround, sample)..."
                className="w-full pl-12 pr-4 py-3.5 bg-white text-xs rounded-full border border-gray-300 focus:outline-none focus:border-[#0F172A] text-black shadow-sm font-medium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Selector Tabs */}
        {!searchQuery.trim() && (
          <div className="flex flex-wrap items-center gap-2.5 mb-10">
            {faqCategories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setOpenIndex(0);
                  }}
                  className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs font-black uppercase tracking-wider transition-all shrink-0 ${
                    isActive
                      ? 'bg-[#0F172A] text-white shadow-sm'
                      : 'bg-[#f8fafc] text-gray-700 hover:bg-gray-200 border border-gray-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.title}
                </button>
              );
            })}
          </div>
        )}

        {/* FAQs Accordion */}
        <div className="space-y-8 max-w-4xl">
          {filteredCategories.map((cat) => (
            <div key={cat.id} className="space-y-3">
              {searchQuery.trim() && (
                <h2 className="text-lg font-black uppercase text-black pt-4">
                  {cat.title}
                </h2>
              )}
              {cat.items.map((item, idx) => {
                const isOpen = !searchQuery.trim() ? openIndex === idx : true;
                return (
                  <div
                    key={idx}
                    className="border border-gray-200 rounded-2xl overflow-hidden bg-[#f8fafc] transition-all"
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full text-left p-5 flex items-center justify-between text-xs sm:text-sm font-bold text-black"
                    >
                      <span className="flex items-center gap-3">
                        <HelpCircle className="w-4 h-4 text-[#0F172A] shrink-0" />
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-500 transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-xs text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Still have questions banner */}
        <div className="mt-16 bg-[#f8fafc] p-8 sm:p-10 rounded-3xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl">
          <div>
            <h3 className="text-lg font-black uppercase text-black mb-1">
              Still Can't Find What You're Looking For?
            </h3>
            <p className="text-xs text-gray-600 font-medium">
              Our packaging specialists are standing by to answer custom engineering questions.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:571-518-4134"
              className="bg-[#0F172A] hover:bg-black text-white text-xs font-black uppercase tracking-wider py-3 px-5 rounded-full transition-colors"
            >
              CALL 571-518-4134
            </a>
            <Link
              href="/contact-us"
              className="bg-white hover:bg-gray-100 text-black border border-gray-300 text-xs font-black uppercase tracking-wider py-3 px-5 rounded-full transition-colors"
            >
              EMAIL US
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
