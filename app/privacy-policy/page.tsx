import PolicyView from '@/components/content/PolicyView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | SGC Printing Solutions',
  description: 'How SGC Printing Solutions collects, uses, and safeguards customer personal and intellectual property data.'
};

export default function PrivacyPolicyPage() {
  return <PolicyView type="privacy" />;
}
