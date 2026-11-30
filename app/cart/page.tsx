import QuotePageView from '@/components/content/QuotePageView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Quote Request Basket | SGC Printing Solutions',
  description: 'Review your selected custom packaging products and request an official volume quote.'
};

export default function CartPage() {
  return <QuotePageView />;
}
