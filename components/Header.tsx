'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search,
  ShoppingCart,
  FileText,
  Menu,
  X,
  Phone,
  ChevronDown,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Box,
  Truck,
  Layers,
  Ruler
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface MegaMenuLink {
  name: string;
  href: string;
  badge?: string;
  productSlug?: string;
}

interface MegaMenuSection {
  title: string;
  links: MegaMenuLink[];
}

interface MegaMenuData {
  id: string;
  title: string;
  columns: MegaMenuSection[];
  featuredCard: {
    badge: string;
    title: string;
    description: string;
    price?: string;
    image: string;
    buttonText: string;
    productSlug?: string;
    href?: string;
  };
}

export default function Header() {
  const router = useRouter();
  const { cartCount, openCart, openCustomizer } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (menuId: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveMenuId(menuId);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenuId(null);
    }, 150);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/all-products?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  const navItemRoutes: Record<string, string> = {
    'all-products': '/all-products',
    'mailer-boxes': '/categories/mailer-boxes',
    'shipping-boxes': '/categories/shipping-boxes',
    'poly-mailers': '/categories/poly-mailers',
    'product-boxes': '/categories/product-boxes',
    'custom-boxes': '/categories/custom-boxes',
    'boxes-by-sizes': '/boxes-by-size/medium',
  };

  // Mega Menu Definitions
  const megaMenus: Record<string, MegaMenuData> = {
    'all-products': {
      id: 'all-products',
      title: 'ALL PRODUCTS',
      columns: [
        {
          title: 'Custom Boxes & Cartons',
          links: [
            { name: 'Custom Mailer Boxes', href: '/products/custom-mailer-boxes', badge: 'POPULAR', productSlug: 'custom-mailer-boxes' },
            { name: 'Custom Shipping Boxes', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
            { name: 'Custom Folding Cartons', href: '/products/custom-carton-boxes', productSlug: 'custom-carton-boxes' },
            { name: 'Custom Inserts & Dividers', href: '/categories/custom-packing' },
            { name: 'Rigid Luxury Gift Boxes', href: '/products/custom-gift-boxes', productSlug: 'custom-gift-boxes' },
          ],
        },
        {
          title: 'Mailers & Sustainability',
          links: [
            { name: 'Custom Poly Mailers', href: '/products/custom-poly-mailer', productSlug: 'custom-poly-mailer' },
            { name: '100% Compostable Mailers', href: '/products/100-compostable-polymailer', badge: 'ECO', productSlug: '100-compostable-polymailer' },
            { name: 'Recycled Honeycomb Mailers', href: '/categories/eco-friendly' },
            { name: 'Padded Bubble Shippers', href: '/categories/poly-mailers' },
            { name: 'Garment Bags & Envelopes', href: '/categories/poly-mailers' },
          ],
        },
        {
          title: 'Tape, Tissue & Stock',
          links: [
            { name: 'Custom Printed Tissue Paper', href: '/products/custom-tissue-paper', productSlug: 'custom-tissue-paper' },
            { name: 'Reinforced Water-Activated Tape', href: '/products/custom-tape', productSlug: 'custom-tape' },
            { name: 'Custom Roll Stickers & Labels', href: '/products/custom-stickers', productSlug: 'custom-stickers' },
            { name: 'Unbranded Stock Mailers', href: '/products/blank-mailer', productSlug: 'blank-mailer' },
            { name: 'Unbranded Wholesale Shippers', href: '/products/blank-shipper', productSlug: 'blank-shipper' },
          ],
        },
      ],
      featuredCard: {
        badge: 'FREE SAMPLING',
        title: 'Complete Packaging Kit',
        description: 'Touch and feel our flutes, papers, and print finishes before placing a production run.',
        image: '/images/arka/free-samples-hero.jpg',
        buttonText: 'ORDER FREE SAMPLES',
        href: '/free-sample',
      },
    },

    'mailer-boxes': {
      id: 'mailer-boxes',
      title: 'MAILER BOXES',
      columns: [
        {
          title: 'Mailer Styles & Material',
          links: [
            { name: 'Custom Kraft Mailer Boxes', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
            { name: 'Custom Bleached White Mailers', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
            { name: 'Unbranded Stock Kraft Mailers', href: '/products/blank-mailer', productSlug: 'blank-mailer' },
            { name: 'Literature & Document Mailers', href: '/categories/mailer-boxes' },
            { name: 'Peel-and-Seal Tab Lock Boxes', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
          ],
        },
        {
          title: 'Top Standard Sizes',
          links: [
            { name: '6" x 4" x 3" (Cosmetics & Jewelry)', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
            { name: '8" x 6" x 4" (Books & Accessories)', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
            { name: '9" x 6" x 4" (Most Popular D2C)', href: '/products/custom-mailer-boxes', badge: 'TOP PICK', productSlug: 'custom-mailer-boxes' },
            { name: '10" x 7" x 3" (Subscription Kits)', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
            { name: '12" x 9" x 4" (Apparel & Footwear)', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
          ],
        },
        {
          title: 'Engineering Specifications',
          links: [
            { name: 'E-Flute & B-Flute Corrugated Cardboard', href: '/categories/mailer-boxes' },
            { name: 'Full Interior & Exterior CMYK Print', href: '/categories/mailer-boxes' },
            { name: 'Low 10-Unit Minimum Orders', href: '/categories/mailer-boxes' },
            { name: 'FSC® Certified 100% Recyclable', href: '/categories/mailer-boxes' },
            { name: 'Dispatched in as few as 10 business days', href: '/categories/mailer-boxes' },
          ],
        },
      ],
      featuredCard: {
        badge: 'BEST SELLER',
        title: 'Custom Mailer Boxes',
        description: 'Durable, eye-catching corrugated boxes engineered for high-impact unboxing experiences.',
        price: 'From $1.14/ea',
        image: '/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png',
        buttonText: 'CUSTOMIZE NOW',
        productSlug: 'custom-mailer-boxes',
        href: '/products/custom-mailer-boxes',
      },
    },

    'shipping-boxes': {
      id: 'shipping-boxes',
      title: 'SHIPPING BOXES',
      columns: [
        {
          title: 'Shipping Box Solutions',
          links: [
            { name: 'Custom Printed Shipping Boxes', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
            { name: 'Heavy-Duty Master Shippers', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
            { name: 'Unbranded Wholesale Shippers', href: '/products/blank-shipper', productSlug: 'blank-shipper' },
            { name: 'Full Overlap Slotted Cartons', href: '/categories/shipping-boxes' },
            { name: 'Fragile Bottle & Glass Shippers', href: '/products/custom-mug-boxes', productSlug: 'custom-mug-boxes' },
          ],
        },
        {
          title: 'Popular Dimensions',
          links: [
            { name: '8" x 8" x 8" Universal Cube', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
            { name: '10" x 10" x 10" Standard Shipper', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
            { name: '12" x 12" x 6" Flat Shipper', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
            { name: '14" x 14" x 14" Freight Shipper', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
            { name: '16" x 12" x 8" Fulfillment Master', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
          ],
        },
        {
          title: 'Durability & Standards',
          links: [
            { name: '32 ECT & 44 ECT Heavy Duty Flutes', href: '/categories/shipping-boxes' },
            { name: 'Single & Double Wall Construction', href: '/categories/shipping-boxes' },
            { name: 'Bursting Strength Tested (200 lb)', href: '/categories/shipping-boxes' },
            { name: 'Direct Flexographic & Digital Print', href: '/categories/shipping-boxes' },
          ],
        },
      ],
      featuredCard: {
        badge: 'HEAVY DUTY',
        title: 'Custom Shipping Boxes',
        description: 'Protect heavy goods in transit with certified high-compression corrugated shippers.',
        price: 'From $0.85/ea',
        image: '/images/arka/custom-boxes-shipper.png',
        buttonText: 'CONFIGURE SHIPPER',
        productSlug: 'custom-shipping-boxes',
        href: '/products/custom-shipping-boxes',
      },
    },

    'poly-mailers': {
      id: 'poly-mailers',
      title: 'POLY MAILERS',
      columns: [
        {
          title: 'Mailer Types',
          links: [
            { name: 'Custom Branded Poly Mailers', href: '/products/custom-poly-mailer', productSlug: 'custom-poly-mailer' },
            { name: '100% Compostable Poly Mailers', href: '/products/100-compostable-polymailer', badge: 'CERTIFIED', productSlug: '100-compostable-polymailer' },
            { name: '100% Recycled Plastic Mailers', href: '/categories/eco-friendly' },
            { name: 'Padded Bubble Cushion Mailers', href: '/categories/poly-mailers' },
            { name: 'Bulk 1,000-Pack Plain Mailers', href: '/products/blank-poly-mailers', productSlug: 'blank-poly-mailers' },
          ],
        },
        {
          title: 'Dimensions & Sizes',
          links: [
            { name: '6" x 9" (Jewelry & Small Goods)', href: '/products/custom-poly-mailer', productSlug: 'custom-poly-mailer' },
            { name: '9" x 12" (T-Shirts & Apparel)', href: '/products/custom-poly-mailer', productSlug: 'custom-poly-mailer' },
            { name: '10" x 13" (Hoodies & Sweaters)', href: '/products/custom-poly-mailer', productSlug: 'custom-poly-mailer' },
            { name: '12" x 15.5" (Jackets & Multi-Item)', href: '/products/custom-poly-mailer', productSlug: 'custom-poly-mailer' },
            { name: '14" x 19" (Bulky Outerwear)', href: '/products/custom-poly-mailer', productSlug: 'custom-poly-mailer' },
          ],
        },
        {
          title: 'Eco & Performance Features',
          links: [
            { name: 'BPI® & TÜV AUSTRIA Compostable', href: '/categories/eco-friendly' },
            { name: 'Tamper-Evident Dual Adhesive Strip', href: '/categories/poly-mailers' },
            { name: '100% Tear-Proof & Waterproof Seal', href: '/categories/poly-mailers' },
            { name: 'High-Density Matte Opaque Film', href: '/categories/poly-mailers' },
          ],
        },
      ],
      featuredCard: {
        badge: 'WEATHERPROOF',
        title: 'Custom Poly Mailers',
        description: 'Lightweight, water-resistant, and tamper-evident packaging for soft merchandise.',
        price: 'From $0.68/ea',
        image: '/images/arka/custom-poly-mailers_1.webp',
        buttonText: 'CUSTOMIZE MAILERS',
        productSlug: 'custom-poly-mailer',
        href: '/products/custom-poly-mailer',
      },
    },

    'product-boxes': {
      id: 'product-boxes',
      title: 'PRODUCT BOXES',
      columns: [
        {
          title: 'Carton Structures',
          links: [
            { name: 'Straight Tuck End (STE)', href: '/products/custom-carton-boxes', productSlug: 'custom-carton-boxes' },
            { name: 'Reverse Tuck End (RTE)', href: '/products/custom-carton-boxes', productSlug: 'custom-carton-boxes' },
            { name: 'Snap-Lock 1-2-3 Bottom Boxes', href: '/products/custom-carton-boxes', productSlug: 'custom-carton-boxes' },
            { name: 'Auto-Lock Pre-Glued Cartons', href: '/products/custom-carton-boxes', productSlug: 'custom-carton-boxes' },
            { name: 'PET Die-Cut Window Cartons', href: '/products/custom-carton-boxes', productSlug: 'custom-carton-boxes' },
          ],
        },
        {
          title: 'Retail Applications',
          links: [
            { name: 'Cosmetics & Skincare Packaging', href: '/products/custom-lotion-boxes', productSlug: 'custom-lotion-boxes' },
            { name: 'Fragrance & Candle Boxes', href: '/products/custom-carton-boxes', productSlug: 'custom-carton-boxes' },
            { name: 'Gourmet Food & Confection Cartons', href: '/categories/product-boxes' },
            { name: 'Electronics & Phone Case Boxes', href: '/products/custom-phone-case-boxes', productSlug: 'custom-phone-case-boxes' },
            { name: 'Apparel & Accessory Sleeves', href: '/products/custom-tie-boxes', productSlug: 'custom-tie-boxes' },
          ],
        },
        {
          title: 'Finishing Touches',
          links: [
            { name: '18pt - 24pt SBS Paperboard', href: '/categories/product-boxes' },
            { name: 'Soft-Touch Matte & High-Gloss UV', href: '/categories/product-boxes' },
            { name: 'Metallic Foil Stamping (Gold/Silver)', href: '/categories/product-boxes' },
            { name: 'Multi-Level Embossing & Debossing', href: '/categories/product-boxes' },
          ],
        },
      ],
      featuredCard: {
        badge: 'RETAIL READY',
        title: 'Custom Folding Cartons',
        description: 'Sleek paperboard boxes tailor-made for shelf presence, beauty, and consumer goods.',
        price: 'From $0.42/ea',
        image: '/images/arka/custom-carton-boxes_1.webp',
        buttonText: 'DESIGN FOLDING CARTON',
        productSlug: 'custom-carton-boxes',
        href: '/products/custom-carton-boxes',
      },
    },

    'custom-boxes': {
      id: 'custom-boxes',
      title: 'CUSTOM BOXES',
      columns: [
        {
          title: 'Lifestyle & Retail',
          links: [
            { name: 'Custom Shoe & Footwear Boxes', href: '/products/custom-shoe-boxes', productSlug: 'custom-shoe-boxes' },
            { name: 'Luxury Magnetic Closure Gift Boxes', href: '/products/custom-gift-boxes', productSlug: 'custom-gift-boxes' },
            { name: 'Apparel & Streetwear Boxes', href: '/products/custom-tie-boxes', productSlug: 'custom-tie-boxes' },
            { name: 'Ceramic Mug & Drinkware Boxes', href: '/products/custom-mug-boxes', productSlug: 'custom-mug-boxes' },
            { name: 'Retail Point-of-Purchase Cartons', href: '/products/custom-retail-boxes', productSlug: 'custom-retail-boxes' },
          ],
        },
        {
          title: 'Industry Solutions',
          links: [
            { name: 'Cosmetic & Dropper Bottle Boxes', href: '/products/custom-lotion-boxes', productSlug: 'custom-lotion-boxes' },
            { name: 'Smartphone & Tech Retail Boxes', href: '/products/custom-phone-case-boxes', productSlug: 'custom-phone-case-boxes' },
            { name: 'Subscription & PR Unboxing Kits', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
            { name: 'Heavy Freight Courier Cartons', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
            { name: 'Bespoke Engineered Trays & Foam', href: '/categories/custom-packing' },
          ],
        },
        {
          title: 'Specialty Engineering',
          links: [
            { name: 'Custom Die-Cut Foam & Corrugated Inserts', href: '/categories/custom-packing' },
            { name: 'Two-Piece Rigid Telescope Boxes', href: '/categories/custom-packing' },
            { name: 'Drawer Pull-Out Matchbox Cartons', href: '/categories/custom-packing' },
            { name: 'Free Structural Packaging Audits', href: '/custom-order' },
          ],
        },
      ],
      featuredCard: {
        badge: 'ENGINEERED',
        title: 'Specialty & Retail Boxes',
        description: 'Bespoke structural packaging engineered to fit unique product geometries perfectly.',
        price: 'From $0.52/ea',
        image: '/images/arka/Rectangle_1472.png',
        buttonText: 'EXPLORE SPECIALTY',
        href: '/categories/custom-packing',
      },
    },

    'boxes-by-sizes': {
      id: 'boxes-by-sizes',
      title: 'BOXES BY SIZES',
      columns: [
        {
          title: 'Small (Under 8")',
          links: [
            { name: 'Browse All Small Boxes', href: '/boxes-by-size/small', badge: 'CATALOG' },
            { name: '4" x 4" x 4" Cube Mailer', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
            { name: '6" x 4" x 3" Small Standard', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
            { name: '7" x 5" x 2" Slim Mailer', href: '/products/blank-mailer', productSlug: 'blank-mailer' },
            { name: 'Cosmetic Small Cartons', href: '/products/custom-lotion-boxes', productSlug: 'custom-lotion-boxes' },
          ],
        },
        {
          title: 'Medium (8" to 12")',
          links: [
            { name: 'Browse All Medium Boxes', href: '/boxes-by-size/medium', badge: 'TOP PICK' },
            { name: '8" x 6" x 4" D2C Standard', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
            { name: '9" x 6" x 4" Most Popular Size', href: '/products/custom-mailer-boxes', badge: 'TOP PICK', productSlug: 'custom-mailer-boxes' },
            { name: '10" x 7" x 3" Kit Mailer', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
            { name: '10" x 10" x 10" Shipper', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
          ],
        },
        {
          title: 'Large (12"+)',
          links: [
            { name: 'Browse All Large Boxes', href: '/boxes-by-size/large', badge: 'HEAVY' },
            { name: '12" x 9" x 4" Apparel Master', href: '/products/custom-mailer-boxes', productSlug: 'custom-mailer-boxes' },
            { name: '12" x 12" x 6" Deep Carton', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
            { name: '14" x 14" x 14" Heavy Cargo', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
            { name: '16" x 12" x 8" Warehouse Bulk', href: '/products/custom-shipping-boxes', productSlug: 'custom-shipping-boxes' },
          ],
        },
      ],
      featuredCard: {
        badge: 'ANY DIMENSION',
        title: 'Custom Sizing Tool',
        description: 'Need an exact millimeter fit? We manufacture custom sizes with zero tooling or die fees.',
        image: '/images/arka/custom-boxes-mailer_7544b007-04d9-4d23-9007-e1ec3a304196.png',
        buttonText: 'EXPLORE SIZES',
        href: '/boxes-by-size/medium',
      },
    },
  };

  const navItemKeys = [
    'all-products',
    'mailer-boxes',
    'shipping-boxes',
    'poly-mailers',
    'product-boxes',
    'custom-boxes',
    'boxes-by-sizes',
  ];

  return (
    <>
      <header
        className={`w-full sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white shadow-sm border-b border-gray-200'
            : 'bg-white/95 backdrop-blur-md border-t border-b border-gray-200'
        }`}
      >
        <div className="max-w-[1720px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-2 lg:gap-4 relative">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0 pr-1">
            <div className="relative w-36 sm:w-44 2xl:w-52 h-10 sm:h-12">
              <Image
                src="/images/sgc-logo.svg"
                alt="SGC Printing Solutions"
                fill
                priority
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-0.5 2xl:space-x-2.5 shrink-0 h-full">
            {navItemKeys.map((key) => {
              const menu = megaMenus[key];
              const isActive = activeMenuId === key;
              const routeHref = navItemRoutes[key] || '/all-products';
              return (
                <div
                  key={key}
                  className="h-full flex items-center"
                  onMouseEnter={() => handleMouseEnter(key)}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href={routeHref}
                    onClick={() => setActiveMenuId(null)}
                    className={`text-[9px] 2xl:text-[11.5px] font-extrabold tracking-wider uppercase whitespace-nowrap transition-colors relative py-8 px-1 2xl:px-1.5 flex items-center gap-0.5 ${
                      isActive ? 'text-black' : 'text-gray-900 hover:text-black'
                    }`}
                  >
                    <span>{menu.title}</span>
                    <ChevronDown
                      className={`w-2.5 h-2.5 2xl:w-3 2xl:h-3 transition-transform duration-200 ${
                        isActive ? 'rotate-180 text-black' : 'text-gray-400'
                      }`}
                    />
                    {key === 'mailer-boxes' && (
                      <span className="hidden 2xl:inline ml-0.5 text-[8px] 2xl:text-[8.5px] bg-[#0F172A] text-white font-extrabold px-1 py-0.5 rounded leading-none">
                        POPULAR
                      </span>
                    )}
                    {/* Active Underline */}
                    <span
                      className={`absolute bottom-0 left-0 h-[2.5px] bg-[#0F172A] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </Link>
                </div>
              );
            })}

            {/* GET A QUOTE Link (Visible on 2xl+, on smaller screens START DESIGNING handles this) */}
            <div className="h-full hidden 2xl:flex items-center">
              <Link
                href="/quote"
                className="text-[9px] 2xl:text-[11.5px] font-extrabold tracking-wider uppercase whitespace-nowrap text-[#0F172A] hover:text-black py-8 px-1 2xl:px-1.5 flex items-center gap-0.5 border-b-2 border-transparent hover:border-[#0F172A] transition-all"
              >
                <span>GET A QUOTE</span>
              </Link>
            </div>

            {/* CONTACT US Link */}
            <div className="h-full flex items-center">
              <Link
                href="/contact-us"
                className="text-[9px] 2xl:text-[11.5px] font-extrabold tracking-wider uppercase whitespace-nowrap text-gray-900 hover:text-black py-8 px-1 2xl:px-1.5 flex items-center gap-0.5 border-b-2 border-transparent hover:border-[#0F172A] transition-all"
              >
                <span>CONTACT US</span>
              </Link>
            </div>

            {/* BLOG Link */}
            <div className="h-full flex items-center">
              <Link
                href="/blog"
                className="text-[9px] 2xl:text-[11.5px] font-extrabold tracking-wider uppercase whitespace-nowrap text-gray-900 hover:text-black py-8 px-1 2xl:px-1.5 flex items-center gap-0.5 border-b-2 border-transparent hover:border-[#0F172A] transition-all"
              >
                <span>BLOG</span>
              </Link>
            </div>
          </nav>

          {/* Right Action Icons & START DESIGNING CTA */}
          <div className="flex items-center space-x-1 sm:space-x-2 xl:space-x-2 shrink-0">
            {/* Header START DESIGNING CTA button */}
            <Link
              href="/products/custom-mailer-boxes"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#0F172A] text-white text-[9.5px] 2xl:text-[11px] font-extrabold uppercase tracking-wider px-2.5 2xl:px-3.5 py-1.5 2xl:py-2 rounded-full border border-[#0F172A] hover:bg-white hover:text-[#0F172A] transition-all duration-300 shadow-xs whitespace-nowrap"
            >
              <Sparkles className="w-3 h-3 shrink-0" />
              <span>START DESIGNING</span>
            </Link>

            <a
              href="tel:571-518-4134"
              className="hidden 2xl:flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider uppercase text-gray-800 hover:text-black whitespace-nowrap px-1 py-2"
              title="Speak with a packaging engineer"
            >
              <Phone className="w-3.5 h-3.5 text-[#0F172A]" />
              <span>571-518-4134</span>
            </a>

            {/* Search Icon Toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-gray-700 hover:text-black transition-colors rounded-full hover:bg-gray-100"
              aria-label="Search packaging"
            >
              <Search className="w-4 h-4 2xl:w-5 2xl:h-5" />
            </button>

            {/* Quote Request Basket Button */}
            <button
              onClick={openCart}
              className="relative p-2 text-gray-800 hover:text-black transition-colors rounded-full hover:bg-gray-100 flex items-center gap-1.5"
              aria-label="Quote Request Basket"
              title="View Quote Request Basket"
            >
              <FileText className="w-4 h-4 2xl:w-5 2xl:h-5 text-[#0F172A]" />
              <span className="hidden lg:inline text-[11px] font-black uppercase tracking-wider text-[#0F172A]">Quote</span>
              {cartCount > 0 && (
                <span className="bg-[#0F172A] text-white text-[10px] font-black rounded-full h-4 min-w-[16px] px-1 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-gray-700 hover:text-black transition-colors focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* ================= DESKTOP MEGA MENU DROPDOWN PANEL ================= */}
        {activeMenuId && megaMenus[activeMenuId] && (
          <div
            className="hidden xl:block absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-2xl transition-all duration-200 animate-fadeIn"
            onMouseEnter={() => handleMouseEnter(activeMenuId)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="max-w-[1680px] mx-auto px-6 py-8">
              <div className="grid grid-cols-12 gap-8 items-start">
                
                {/* Left 3 Columns: Categorized Navigation Links */}
                <div className="col-span-8 grid grid-cols-3 gap-8 border-r border-gray-100 pr-8">
                  {megaMenus[activeMenuId].columns.map((col, idx) => (
                    <div key={idx} className="space-y-4">
                      <div className="border-b border-gray-100 pb-2 flex items-center justify-between">
                        <h4 className="text-xs font-black uppercase tracking-wider text-black">
                          {col.title}
                        </h4>
                      </div>

                      <ul className="space-y-2.5">
                        {col.links.map((link, lIdx) => (
                          <li key={lIdx}>
                            <Link
                              href={link.href}
                              onClick={() => setActiveMenuId(null)}
                              className="text-xs font-semibold text-gray-600 hover:text-[#0F172A] hover:translate-x-1 transition-all flex items-center justify-between group/link py-1"
                            >
                              <span className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-gray-300 group-hover/link:bg-[#0F172A] transition-colors" />
                                {link.name}
                              </span>
                              {link.badge && (
                                <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-gray-100 text-[#0F172A] group-hover/link:bg-[#0F172A] group-hover/link:text-white transition-colors">
                                  {link.badge}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Right Column: High-Impact Featured Product Card */}
                <div className="col-span-4 pl-2">
                  <div className="bg-[#f8fafc] rounded-2xl p-6 border border-gray-200 flex flex-col justify-between h-full group/card hover:shadow-md transition-all">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-black uppercase tracking-wider bg-[#0F172A] text-white px-2 py-0.5 rounded">
                          {megaMenus[activeMenuId].featuredCard.badge}
                        </span>
                        {megaMenus[activeMenuId].featuredCard.price && (
                          <span className="text-xs font-black text-black">
                            {megaMenus[activeMenuId].featuredCard.price}
                          </span>
                        )}
                      </div>

                      <h4 className="text-sm font-black uppercase text-black leading-tight">
                        {megaMenus[activeMenuId].featuredCard.title}
                      </h4>
                      <p className="text-xs text-gray-500 font-medium mt-1 leading-relaxed">
                        {megaMenus[activeMenuId].featuredCard.description}
                      </p>
                    </div>

                    <div className="relative w-full h-32 my-3 flex items-center justify-center">
                      <Image
                        src={megaMenus[activeMenuId].featuredCard.image}
                        alt={megaMenus[activeMenuId].featuredCard.title}
                        fill
                        className="object-contain group-hover/card:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <Link
                      href={
                        megaMenus[activeMenuId].featuredCard.href ||
                        (megaMenus[activeMenuId].featuredCard.productSlug
                          ? `/products/${megaMenus[activeMenuId].featuredCard.productSlug}`
                          : '/all-products')
                      }
                      onClick={() => setActiveMenuId(null)}
                      className="w-full text-center bg-[#0F172A] text-white font-extrabold text-xs uppercase tracking-wider py-2.5 rounded-full hover:bg-black transition-colors shadow-sm inline-block"
                    >
                      {megaMenus[activeMenuId].featuredCard.buttonText}
                    </Link>
                  </div>
                </div>
              </div>

              {/* Bottom Quick Help Strip inside Mega Menu */}
              <div className="mt-8 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center space-x-6">
                  <span className="flex items-center gap-1.5 font-semibold text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Low 10-Unit MOQs
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5 font-semibold text-gray-700">
                    <Ruler className="w-4 h-4 text-[#0F172A]" />
                    Custom Dimensions Available
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5 font-semibold text-gray-700">
                    <ShieldCheck className="w-4 h-4 text-[#0F172A]" />
                    FSC® Certified Eco-Friendly
                  </span>
                </div>

                <Link
                  href="/#samples"
                  onClick={() => setActiveMenuId(null)}
                  className="font-bold text-[#0F172A] hover:underline flex items-center gap-1"
                >
                  Need help choosing? Talk to a packaging specialist →
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ================= SEARCH OVERLAY ================= */}
        {searchOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-b border-gray-200 px-6 py-4 shadow-md transition-all">
            <form onSubmit={handleSearchSubmit} className="max-w-4xl mx-auto flex items-center gap-3">
              <Search className="w-5 h-5 text-gray-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search mailer boxes, shipping boxes, tape, cartons, poly mailers..."
                className="w-full text-sm outline-none bg-transparent placeholder-gray-400 text-black py-1 font-medium"
                autoFocus
              />
              <button
                type="submit"
                className="text-xs font-bold uppercase tracking-wider bg-[#0F172A] text-white px-4 py-2 rounded-full hover:bg-black transition-colors"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs font-bold uppercase tracking-wider text-gray-500 hover:text-black px-2 py-1"
              >
                Close
              </button>
            </form>
          </div>
        )}

        {/* ================= MOBILE MEGA MENU ACCORDION DRAWER ================= */}
        {mobileMenuOpen && (
          <div className="xl:hidden absolute top-full left-0 w-full h-[calc(100dvh-5rem)] bg-white overflow-y-auto border-t border-gray-200 shadow-2xl pt-4 pb-20 px-6 animate-fadeIn">
            {/* Quick Action in Mobile Drawer */}
            <div className="pb-4 mb-2 border-b border-gray-100 sm:hidden">
              <Link
                href="/products/custom-mailer-boxes"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 bg-[#0F172A] text-white text-xs font-black uppercase tracking-wider py-3 rounded-xl shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-[#C59B27]" />
                <span>START DESIGNING BOXES</span>
              </Link>
            </div>
            <div className="flex flex-col space-y-2">
              {navItemKeys.map((key) => {
                const menu = megaMenus[key];
                const isExpanded = expandedMobileMenu === key;
                return (
                  <div key={key} className="border-b border-gray-100 py-2">
                    <button
                      onClick={() => setExpandedMobileMenu(isExpanded ? null : key)}
                      className="w-full flex items-center justify-between text-base font-bold uppercase text-gray-900 py-2 text-left"
                    >
                      <span>{menu.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="pl-3 pr-1 py-3 space-y-4 bg-gray-50 rounded-xl my-2 text-xs">
                        {menu.columns.map((col, idx) => (
                          <div key={idx} className="space-y-1.5">
                            <h5 className="font-black text-gray-400 uppercase tracking-wider text-[10px]">
                              {col.title}
                            </h5>
                            <ul className="space-y-1">
                              {col.links.map((link, lIdx) => (
                                <li key={lIdx}>
                                  <Link
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-gray-700 hover:text-black font-semibold py-1 block flex items-center justify-between"
                                  >
                                    <span>{link.name}</span>
                                    {link.badge && (
                                      <span className="text-[9px] bg-gray-200 text-black font-bold px-1 rounded">
                                        {link.badge}
                                      </span>
                                    )}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Quick Navigation Items */}
              <div className="border-b border-gray-100 py-1 space-y-1">
                <Link
                  href="/quote"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between text-sm font-bold uppercase text-[#0F172A] py-2 text-left"
                >
                  <span>GET A QUOTE</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/contact-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between text-sm font-bold uppercase text-gray-900 py-2 text-left"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </Link>
                <Link
                  href="/blog"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between text-sm font-bold uppercase text-gray-900 py-2 text-left"
                >
                  <span>BLOG & GUIDES</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </Link>
                <Link
                  href="/free-sample"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between text-sm font-bold uppercase text-gray-900 py-2 text-left"
                >
                  <span>SAMPLE KITS</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-between text-sm font-bold uppercase text-gray-900 py-2 text-left"
                >
                  <span>ABOUT SGC</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                </Link>
              </div>

              {/* Bottom Actions */}
              <div className="pt-6 border-t border-gray-200 space-y-3">
                <a
                  href="tel:571-518-4134"
                  className="flex items-center gap-2 text-sm font-semibold text-gray-700"
                >
                  <Phone className="w-4 h-4 text-[#0F172A]" />
                  +1 (571) 518-4134
                </a>
                <Link
                  href="/products/custom-mailer-boxes"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full bg-[#0F172A] text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-full flex items-center justify-center gap-2 shadow-md block text-center"
                >
                  <Sparkles className="w-4 h-4" />
                  START 3D DESIGN
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
