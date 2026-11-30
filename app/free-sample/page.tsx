import FreeSampleView from '@/components/content/FreeSampleView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Order a Custom Packaging Sample Kit | SGC Printing Solutions',
  description: 'Order physical paper and fluting sample kits. 100% of the sample kit fee is credited on your first custom order!'
};

export default function FreeSamplePage() {
  return <FreeSampleView />;
}
