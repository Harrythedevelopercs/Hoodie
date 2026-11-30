import ContactUsView from '@/components/content/ContactUsView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | SGC Printing Solutions',
  description: 'Reach our packaging support specialists via phone, email, live inquiry form, or office consultation.'
};

export default function ContactPage() {
  return <ContactUsView />;
}
