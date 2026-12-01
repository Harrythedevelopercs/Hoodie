import ContactUsView from '@/components/content/ContactUsView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | SGC Printing Solutions',
  description: 'Reach our packaging support specialists via phone, email, or our live inquiry form.'
};

export default function ContactUsPage() {
  return <ContactUsView />;
}
