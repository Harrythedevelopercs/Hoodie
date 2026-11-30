'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-gray-800">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <div className="relative w-48 sm:w-56 h-14">
              <Image
                src="/images/sgc-logo-white.svg"
                alt="SGC Printing Solutions Logo"
                fill
                className="object-contain object-left"
              />
            </div>
            <p className="text-xs sm:text-sm text-gray-400 max-w-sm leading-relaxed">
              SGC Printing Solutions is the premier custom packaging partner for fast-growing direct-to-consumer and retail brands. Low minimum orders, rapid production, and 100% sustainable materials.
            </p>

            <div className="space-y-2 text-xs text-gray-300">
              <a
                href="tel:571-518-4134"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-gray-400" />
                <span>+1 (571) 518-4134</span>
              </a>
              <a
                href="mailto:support@sgcprintingsolutions.com"
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-gray-400" />
                <span>support@sgcprintingsolutions.com</span>
              </a>
              <div className="flex items-center gap-2.5 text-gray-400">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>San Francisco, California, USA</span>
              </div>
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h4 className="text-xs font-black tracking-widest uppercase text-white mb-4">
              Products
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-400">
              <li><Link href="/products/custom-mailer-boxes" className="hover:text-white transition-colors">Custom Mailer Boxes</Link></li>
              <li><Link href="/products/custom-shipping-boxes" className="hover:text-white transition-colors">Custom Shipping Boxes</Link></li>
              <li><Link href="/products/custom-folding-cartons" className="hover:text-white transition-colors">Custom Folding Cartons</Link></li>
              <li><Link href="/products/custom-poly-mailers" className="hover:text-white transition-colors">Custom Poly Mailers</Link></li>
              <li><Link href="/products/custom-tissue-paper" className="hover:text-white transition-colors">Custom Tissue Paper</Link></li>
              <li><Link href="/products/custom-packing-tape" className="hover:text-white transition-colors">Custom Packing Tape</Link></li>
              <li><Link href="/products/custom-stickers" className="hover:text-white transition-colors">Custom Roll Stickers</Link></li>
              <li><Link href="/collections/unbranded" className="hover:text-white transition-colors">Non-Branded Wholesale</Link></li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-xs font-black tracking-widest uppercase text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-400">
              <li><Link href="/about" className="hover:text-white transition-colors">About SGC Printing</Link></li>
              <li><Link href="/sustainability" className="hover:text-white transition-colors">Sustainability & FSC®</Link></li>
              <li><Link href="/free-sample" className="hover:text-white transition-colors">Sample Pack Request</Link></li>
              <li><Link href="/custom-order" className="hover:text-white transition-colors">Custom Enterprise Quote</Link></li>
              <li><Link href="/inspiration" className="hover:text-white transition-colors">Packaging Inspiration</Link></li>
              <li><Link href="/contact-us" className="hover:text-white transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="text-xs font-black tracking-widest uppercase text-white mb-4">
              Resources & Help
            </h4>
            <ul className="space-y-2 text-xs font-medium text-gray-400">
              <li><Link href="/blog" className="hover:text-white transition-colors">Packaging Blog & Insights</Link></li>
              <li><Link href="/artwork-guidelines" className="hover:text-white transition-colors">Artwork & Pre-Press Guide</Link></li>
              <li><Link href="/dieline-request" className="hover:text-white transition-colors">Download Dieline Templates</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ & Help Center</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-white transition-colors">Shipping & Freight</Link></li>
              <li><Link href="/refund-policy" className="hover:text-white transition-colors">Quality Guarantee & Refunds</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 SGC Printing Solutions Inc. All rights reserved.</p>

          <div className="flex items-center space-x-6">
            <span className="text-gray-400">FSC® Certified C123456</span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-400">Made with 100% Recycled Fibers</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
