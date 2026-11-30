import { getAllProducts, getReviews } from '@/lib/db';
import Hero from '@/components/Hero';
import ValueProps from '@/components/ValueProps';
import BestSellersSection from '@/components/BestSellersSection';
import NonBrandedSection from '@/components/NonBrandedSection';
import PromoBanners from '@/components/PromoBanners';
import ExperienceComparison from '@/components/ExperienceComparison';
import HowItWorks from '@/components/HowItWorks';
import SimpleIdea from '@/components/SimpleIdea';
import FreeSamplesSection from '@/components/FreeSamplesSection';
import InspirationGallery from '@/components/InspirationGallery';
import CustomPackingSection from '@/components/CustomPackingSection';
import ReviewsCarousel from '@/components/ReviewsCarousel';
import FaqSection from '@/components/FaqSection';
import SubscribeBlock from '@/components/SubscribeBlock';

export default function HomePage() {
  const products = getAllProducts();
  const reviews = getReviews();

  return (
    <>
      <Hero />
      <ValueProps />
      <BestSellersSection products={products} />
      <NonBrandedSection products={products} />
      <PromoBanners />
      <ExperienceComparison />
      <HowItWorks />
      <SimpleIdea />
      <FreeSamplesSection />
      <InspirationGallery />
      <CustomPackingSection products={products} />
      <ReviewsCarousel reviews={reviews} />
      <FaqSection />
      <SubscribeBlock />
    </>
  );
}
