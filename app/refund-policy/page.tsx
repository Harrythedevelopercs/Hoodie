import PolicyView from '@/components/content/PolicyView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund & 100% Quality Guarantee Policy | SGC Printing Solutions',
  description: 'Our 100% zero-defect manufacturing guarantee, reprint policies, and sample kit 100% credit rebate terms.'
};

export default function RefundPolicyPage() {
  return <PolicyView type="refund" />;
}
