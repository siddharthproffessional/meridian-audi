import Seo from '../hooks/useSeo.jsx';
import Hero from '../components/home/Hero.jsx';
import OffersBanner from '../components/home/OffersBanner.jsx';
import FeaturedCarousel from '../components/home/FeaturedCarousel.jsx';
import BrandHighlights from '../components/home/BrandHighlights.jsx';
import Testimonials from '../components/home/Testimonials.jsx';
import ServiceTeaser from '../components/home/ServiceTeaser.jsx';
import LocationMap from '../components/shared/LocationMap.jsx';

export default function Home() {
  return (
    <>
      <Seo
        title="Luxury Audi Dealership in Seattle, WA"
        description="Meridian Audi — Seattle's premier Audi dealership. Shop new Audi A-series, Q-series SUVs, and e-tron EVs, plus Audi Certified pre-owned. Transparent pricing and Audi Sport certified service."
      />
      <Hero />
      <OffersBanner />
      <FeaturedCarousel />
      <BrandHighlights />
      <Testimonials />
      <ServiceTeaser />
      <LocationMap />
    </>
  );
}
