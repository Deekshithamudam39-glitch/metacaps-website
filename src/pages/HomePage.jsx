import { useEffect } from 'react';
import HeroSection from '../sections/HeroSection';
import CompanyIntroSection from '../sections/CompanyIntroSection';
import WhyChooseSection from '../sections/WhyChooseSection';
import LeadershipSection from '../sections/LeadershipSection';
import PillarsSection from '../sections/PillarsSection';
import DeliveryProcessSection from '../sections/DeliveryProcessSection';
import UpcomingProductsSection from '../sections/UpcomingProductsSection';
import OrganizationsSection from '../sections/OrganizationsSection';
import GlobalOfficesSection from '../sections/GlobalOfficesSection';
import CtaBand from '../sections/CtaBand';

export default function HomePage({ onOpenDrawer }) {
  useEffect(() => {
    document.title = 'Meta Caps IT Solutions | Enterprise Software, AI & Cloud Engineering';
  }, []);

  return (
    <>
      <div id="home" data-nav-section="/">
        <HeroSection onOpenDrawer={onOpenDrawer} />
      </div>

      <div id="about" data-nav-section="/about">
        <CompanyIntroSection />
        <WhyChooseSection />
        <LeadershipSection />
      </div>

      <div id="services" data-nav-section="/services">
        <PillarsSection />
        <DeliveryProcessSection />
        <UpcomingProductsSection />
        <OrganizationsSection />
      </div>

      <div id="contact" data-nav-section="/contact">
        <GlobalOfficesSection surface="white" />
        <CtaBand onOpenDrawer={onOpenDrawer} />
      </div>
    </>
  );
}
