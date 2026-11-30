import FaqView from '@/components/content/FaqView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions & Help Center | SGC Printing Solutions',
  description: 'Instant answers to questions on order minimums, lead times, dielines, print resolutions, proofing, and shipping.'
};

export default function FaqPage() {
  return <FaqView />;
}
