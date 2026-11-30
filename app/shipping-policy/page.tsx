import PolicyView from '@/components/content/PolicyView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy | SGC Printing Solutions',
  description: 'Freight, LTL pallet, and ground shipping timelines, free freight thresholds, and parcel receiving guidelines.'
};

export default function ShippingPolicyPage() {
  return <PolicyView type="shipping" />;
}
