import SustainabilityView from '@/components/content/SustainabilityView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sustainability & FSC® Certification | SGC Printing Solutions',
  description: 'Our commitment to 100% circular, FSC® certified eco-corrugated paper, non-toxic algae inks, and zero plastic packaging.'
};

export default function SustainabilityPage() {
  return <SustainabilityView />;
}
