import InspirationView from '@/components/content/InspirationView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Packaging Design Inspiration & Case Studies | SGC Printing Solutions',
  description: 'Explore custom box and unboxing designs from real D2C and retail brands powered by SGC Printing Solutions.'
};

export default function InspirationPage() {
  return <InspirationView />;
}
