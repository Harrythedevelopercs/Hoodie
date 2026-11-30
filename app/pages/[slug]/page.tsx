import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import AboutUsView from '@/components/content/AboutUsView';
import ContactUsView from '@/components/content/ContactUsView';
import SustainabilityView from '@/components/content/SustainabilityView';
import FaqView from '@/components/content/FaqView';
import ArtworkGuidelinesView from '@/components/content/ArtworkGuidelinesView';
import DielineRequestView from '@/components/content/DielineRequestView';
import CustomOrderView from '@/components/content/CustomOrderView';
import FreeSampleView from '@/components/content/FreeSampleView';
import InspirationView from '@/components/content/InspirationView';
import PolicyView from '@/components/content/PolicyView';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const validPages = [
  'about',
  'contact-us',
  'sustainability',
  'faq',
  'artwork-guidelines',
  'dieline-request',
  'custom-order',
  'free-sample',
  'inspiration',
  'privacy-policy',
  'terms',
  'terms-of-service',
  'shipping-policy',
  'refund-policy'
];

export async function generateStaticParams() {
  return validPages.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const titleMap: Record<string, string> = {
    'about': 'About Us | SGC Printing Solutions',
    'contact-us': 'Contact Customer Support | SGC Printing Solutions',
    'sustainability': '100% Sustainable Packaging & FSC® Standards | SGC Printing Solutions',
    'faq': 'Frequently Asked Questions & Packaging Help | SGC Printing Solutions',
    'artwork-guidelines': 'Artwork & Pre-Press Guidelines | SGC Printing Solutions',
    'dieline-request': 'Download Free Vector Dielines | SGC Printing Solutions',
    'custom-order': 'Custom High-Volume & Enterprise Packaging | SGC Printing Solutions',
    'free-sample': 'Order a Custom Packaging Sample Kit | SGC Printing Solutions',
    'inspiration': 'Packaging Design Gallery & Case Studies | SGC Printing Solutions',
    'privacy-policy': 'Privacy Policy | SGC Printing Solutions',
    'terms': 'Terms of Service | SGC Printing Solutions',
    'terms-of-service': 'Terms of Service | SGC Printing Solutions',
    'shipping-policy': 'Shipping Policy & Transit Times | SGC Printing Solutions',
    'refund-policy': 'Refund & Quality Guarantee Policy | SGC Printing Solutions'
  };

  return {
    title: titleMap[slug] || 'SGC Printing Solutions',
    description: 'Custom packaging manufactured to perfection with low minimum orders and fast turnarounds.'
  };
}

export default async function DynamicContentPage({ params }: PageProps) {
  const { slug } = await params;

  switch (slug) {
    case 'about':
      return <AboutUsView />;
    case 'contact-us':
      return <ContactUsView />;
    case 'sustainability':
      return <SustainabilityView />;
    case 'faq':
      return <FaqView />;
    case 'artwork-guidelines':
      return <ArtworkGuidelinesView />;
    case 'dieline-request':
      return <DielineRequestView />;
    case 'custom-order':
      return <CustomOrderView />;
    case 'free-sample':
      return <FreeSampleView />;
    case 'inspiration':
      return <InspirationView />;
    case 'privacy-policy':
      return <PolicyView type="privacy" />;
    case 'terms':
    case 'terms-of-service':
      return <PolicyView type="terms" />;
    case 'shipping-policy':
      return <PolicyView type="shipping" />;
    case 'refund-policy':
      return <PolicyView type="refund" />;
    default:
      notFound();
  }
}
