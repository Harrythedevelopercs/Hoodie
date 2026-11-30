import DielineRequestView from '@/components/content/DielineRequestView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Download Free Packaging Dielines | SGC Printing Solutions',
  description: 'Download standard vector packaging dielines (Adobe Illustrator, PDF, EPS) or generate custom dimensions for free.'
};

export default function DielineRequestPage() {
  return <DielineRequestView />;
}
