import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { Categories } from '../components/Categories';
import { FeaturesSection } from '../components/FeaturesSection';
import { HowItWorks } from '../components/HowItWorks';
import { Testimonials } from '../components/Testimonials';
import { CTASection } from '../components/CTASection';
import { FooterSection } from '../components/FooterSection';

export function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <Categories />
      <FeaturesSection />
      <HowItWorks />
      <Testimonials />
      <CTASection />
      <FooterSection />
    </div>
  );
}
