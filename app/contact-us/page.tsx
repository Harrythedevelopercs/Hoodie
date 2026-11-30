import ContactUsView from '@/components/content/ContactUsView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | SGC Printing Solutions',
  description: 'Reach our packaging support specialists via phone, email, live chat, or office visit.'
};

export default function ContactUsPage() {
  return <ContactUsView />;
}
