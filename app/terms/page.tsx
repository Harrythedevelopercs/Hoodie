import PolicyView from '@/components/content/PolicyView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | SGC Printing Solutions',
  description: 'Terms and conditions governing custom packaging manufacturing, proof approvals, and commercial printing orders.'
};

export default function TermsPage() {
  return <PolicyView type="terms" />;
}
