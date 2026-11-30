import ArtworkGuidelinesView from '@/components/content/ArtworkGuidelinesView';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Artwork & Pre-Press Guidelines | SGC Printing Solutions',
  description: 'Detailed pre-press artwork specifications: CMYK color space, vector vs raster, bleed limits, safe zones, and dielines.'
};

export default function ArtworkGuidelinesPage() {
  return <ArtworkGuidelinesView />;
}
