'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight, ShieldCheck, FileText, Truck, RefreshCw, Mail, Phone } from 'lucide-react';

interface PolicyViewProps {
  type: 'privacy' | 'terms' | 'shipping' | 'refund';
}

export default function PolicyView({ type }: PolicyViewProps) {
  const policyConfigs = {
    privacy: {
      title: 'Privacy Policy',
      subtitle: 'How SGC Printing Solutions collects, uses, and safeguards your personal and business data.',
      icon: ShieldCheck,
      lastUpdated: 'November 2026',
      sections: [
        {
          heading: '1. Information We Collect',
          content: 'We collect information directly provided by you when requesting quotes, placing packaging orders, uploading artwork files, or contacting our customer service department. This includes your name, company name, billing and shipping address, email address, phone number, and artwork files. We do not store full credit card numbers on our servers; payments are processed securely through Level-1 PCI-compliant payment gateways.'
        },
        {
          heading: '2. How We Use Your Information',
          content: 'Your information is used strictly to fulfill your custom packaging orders, generate production dielines, coordinate freight and parcel delivery, provide customer support, and send order status notifications. We never sell, rent, or trade your personal or business data to third-party marketing brokers.'
        },
        {
          heading: '3. Artwork & Intellectual Property Protection',
          content: 'All proprietary vector files, logos, dielines, and trademarked branding assets uploaded to SGC Printing Solutions remain your exclusive intellectual property. We only use your artwork files to manufacture your ordered packaging goods and conduct quality pre-flight inspections.'
        },
        {
          heading: '4. Cookies & Analytics',
          content: 'We utilize essential session cookies to manage your shopping cart state, maintain customizer configuration selections, and analyze anonymous site traffic patterns through privacy-focused analytics to improve site usability.'
        },
        {
          heading: '5. Your Rights & Data Requests',
          content: 'You have the right to request access to, correction of, or deletion of your personal data stored with SGC Printing Solutions. To submit a data request, please email support@sgcprintingsolutions.com.'
        }
      ]
    },
    terms: {
      title: 'Terms of Service',
      subtitle: 'The legal terms governing your use of SGC Printing Solutions packaging manufacturing services.',
      icon: FileText,
      lastUpdated: 'November 2026',
      sections: [
        {
          heading: '1. Acceptance of Terms',
          content: 'By accessing this website, placing a custom packaging order, or approving an electronic digital proof, you agree to be bound by these Terms of Service and all applicable laws and regulations.'
        },
        {
          heading: '2. Artwork Approval & Proofing Policy',
          content: 'Prior to manufacturing, SGC provides a digital 2D/3D prepress proof. It is the customer’s sole responsibility to review spelling, sizing, barcode readability, bleed margins, and layout before giving formal written approval. Once approved for press, production begins immediately and cancellations or artwork alterations cannot be accommodated.'
        },
        {
          heading: '3. Manufacturing Tolerances & Color Matching',
          content: 'Standard industry manufacturing variance of ±1/16 inch (1.5mm) on cut lines and folds applies to all corrugated and paperboard items. Color reproduction adheres to ISO 12647 G7 master standards. Due to the natural substrate variations in raw kraft and unbleached corrugated fiber, ink appearance on kraft will naturally vary from coated bleached white paper.'
        },
        {
          heading: '4. Production Lead Times',
          content: 'Standard production turnarounds are estimated at 10 to 14 business days from the date of final digital proof approval. Expedited rush production (6 to 8 business days) is available upon request for an additional fee.'
        },
        {
          heading: '5. Limitation of Liability',
          content: 'In no event shall SGC Printing Solutions Inc. be liable for indirect, incidental, or consequential damages resulting from production delays, shipping carrier delays, or misuse of packaging materials beyond the invoiced value of the order.'
        }
      ]
    },
    shipping: {
      title: 'Shipping Policy',
      subtitle: 'Freight and parcel delivery guidelines, carrier transit times, and packaging receiving protocol.',
      icon: Truck,
      lastUpdated: 'November 2026',
      sections: [
        {
          heading: '1. Parcel & Pallet Freight Options',
          content: 'Orders under 1,000 units are typically shipped via FedEx Ground, UPS Ground, or Priority Mail. High-volume orders exceeding 1,000 units or 150 lbs are professionally palletized, strapped, shrink-wrapped, and dispatched via LTL (Less-Than-Truckload) freight carriers.'
        },
        {
          heading: '2. Free Standard Shipping Qualification',
          content: 'SGC Printing Solutions offers Free Standard Ground Shipping on eligible custom packaging orders exceeding $500 within the 48 contiguous United States. Alaska, Hawaii, Puerto Rico, and international shipments are quoted based on live carrier rates.'
        },
        {
          heading: '3. Delivery Timelines & Tracking',
          content: 'Once your order leaves our manufacturing facility, standard ground transit takes between 2 to 5 business days depending on destination zone. You will receive an automated dispatch notification with real-time tracking numbers.'
        },
        {
          heading: '4. Receiving Pallet Deliveries',
          content: 'For freight pallet deliveries, please ensure your delivery facility has a loading dock or request a liftgate service during checkout. Inspect the outer shrink-wrap and note any visible freight transit damage directly on the carrier’s Bill of Lading (BOL) before signing.'
        }
      ]
    },
    refund: {
      title: 'Refund & Quality Guarantee Policy',
      subtitle: 'Our 100% Quality Commitment to zero-defect packaging manufacturing.',
      icon: RefreshCw,
      lastUpdated: 'November 2026',
      sections: [
        {
          heading: '1. SGC 100% Quality Guarantee',
          content: 'Every packaging unit we ship is manufactured according to your approved digital proof and agreed specifications. If your order contains a manufacturing defect, incorrect dimensions, or significant printing variance attributable to our press run, we will reprint your order or issue a full credit.'
        },
        {
          heading: '2. Custom Goods Policy',
          content: 'Because custom packaging is manufactured specifically with your unique artwork, branding, and dimensions, custom printed products cannot be restocked or returned for change of mind once approved and printed.'
        },
        {
          heading: '3. How to Report an Issue',
          content: 'If you discover a manufacturing defect upon delivery, please notify us within 14 calendar days of receipt at support@sgcprintingsolutions.com. Include your order number, a brief description of the issue, and clear photos of the defect. Our quality assurance team will review and respond within 1 business day.'
        },
        {
          heading: '4. Sample Pack 100% Credit Guarantee',
          content: 'Sample pack purchases are 100% creditable toward your first custom packaging production order! Enter your sample pack voucher code during checkout on your production run to deduct the full sample kit fee.'
        }
      ]
    }
  };

  const current = policyConfigs[type] || policyConfigs.privacy;
  const Icon = current.icon;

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
          <li className="text-black font-bold">{current.title}</li>
        </ol>
      </nav>

      {/* Header */}
      <section className="bg-[#f8fafc] border-y border-gray-200 py-16 mb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-full border border-gray-200 shadow-sm mb-4">
            <Icon className="w-6 h-6 text-[#0F172A]" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-black uppercase text-black tracking-tight mb-4">
            {current.title}
          </h1>
          <p className="text-sm sm:text-base text-gray-600 font-medium max-w-2xl mx-auto mb-4">
            {current.subtitle}
          </p>
          <span className="text-xs font-bold text-gray-400">
            Last Updated: {current.lastUpdated}
          </span>
        </div>
      </section>

      {/* Policy Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-10">
          {current.sections.map((sec, idx) => (
            <div key={idx} className="border-b border-gray-100 pb-8 last:border-0">
              <h2 className="text-lg font-black uppercase text-black mb-3">
                {sec.heading}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                {sec.content}
              </p>
            </div>
          ))}

          {/* Contact Box */}
          <div className="bg-[#f8fafc] border border-gray-200 rounded-2xl p-6 sm:p-8 mt-12">
            <h3 className="text-base font-black uppercase text-black mb-2">
              Questions Regarding Our Policies?
            </h3>
            <p className="text-xs text-gray-600 mb-6 leading-relaxed">
              If you have any questions regarding our terms, shipping protocol, quality guarantee, or data privacy, our legal and support team is here to assist.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-bold">
              <a
                href="mailto:support@sgcprintingsolutions.com"
                className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-lg border border-gray-200 text-gray-800 hover:text-black hover:border-gray-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#0F172A]" />
                support@sgcprintingsolutions.com
              </a>
              <a
                href="tel:571-518-4134"
                className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-lg border border-gray-200 text-gray-800 hover:text-black hover:border-gray-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#0F172A]" />
                +1 (571) 518-4134
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
