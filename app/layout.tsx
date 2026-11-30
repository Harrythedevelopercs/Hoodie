import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import ProductModal from '@/components/ProductModal';
import StickyOrderBadge from '@/components/StickyOrderBadge';

export const metadata: Metadata = {
  title: 'Eco-Friendly Custom Packaging for Your Brand | SGC Printing Solutions',
  description:
    'SGC Printing Solutions provides custom packaging designed for growing brands. Low minimums starting at 10 units, 10-day turnaround, 3D design studio. Custom mailer boxes, shippers, poly mailers, tissue, and tape.',
  keywords: [
    'SGC Printing Solutions',
    'custom packaging',
    'custom boxes',
    'mailer boxes',
    'eco-friendly packaging',
    'shipping boxes',
    'poly mailers',
  ],
  icons: {
    icon: '/images/sgc-logo.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#1E293B] antialiased selection:bg-black selection:text-white">
        <CartProvider>
          <AnnouncementBar />
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
          <CartDrawer />
          <ProductModal />
          <StickyOrderBadge />
        </CartProvider>
      </body>
    </html>
  );
}
