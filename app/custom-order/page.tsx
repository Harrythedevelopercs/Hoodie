import CustomOrderView from '@/components/content/CustomOrderView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Custom Enterprise Packaging Quotes | SGC Printing Solutions',
  description: 'Bespoke structural packaging engineering and high-volume volume discounts up to 60% for enterprise brands.'
};

export default function CustomOrderPage() {
  return <CustomOrderView />;
}
