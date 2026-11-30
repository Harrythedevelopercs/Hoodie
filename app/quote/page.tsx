import QuotePageView from '@/components/content/QuotePageView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Request a Custom Packaging Quote | SGC Printing Solutions',
  description: 'Submit your custom packaging specifications, dimensions, and volume targets for a formal structural quote and free 3D digital proof.'
};

export default function QuotePage() {
  return <QuotePageView />;
}
