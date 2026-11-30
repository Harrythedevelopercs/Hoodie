import AboutUsView from '@/components/content/AboutUsView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | SGC Printing Solutions',
  description: 'Learn about SGC Printing Solutions, our mission, sustainable values, and low minimum custom packaging manufacturing.'
};

export default function AboutPage() {
  return <AboutUsView />;
}
