import QuotePageView from '@/components/content/QuotePageView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Complete Your Quote Request | SGC Printing Solutions',
  description: 'Enter your business details to receive a comprehensive packaging proposal and volume pricing schedule.'
};

export default function CheckoutPage() {
  return <QuotePageView />;
}
