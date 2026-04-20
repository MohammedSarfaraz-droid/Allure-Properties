import Hero from '../components/sections/Hero';
import BrandPhilosophy from '../components/sections/BrandPhilosophy';
import AboutStory from '../components/sections/AboutStory';
import StatisticsBar from '../components/sections/StatisticsBar';
import ServicesSection from '../components/sections/ServicesSection';
import ImageMagazineSpread from '../components/sections/ImageMagazineSpread';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import MembershipsSection from '../components/sections/MembershipsSection';
import Testimonials from '../components/sections/Testimonials';
import ClosingCTA from '../components/sections/ClosingCTA';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <BrandPhilosophy />
      <AboutStory />
      <StatisticsBar />
      <ServicesSection />
      <ImageMagazineSpread />
      <WhyChooseUs />
      <MembershipsSection />
      <Testimonials />
      <ClosingCTA />
    </main>
  );
}
