
import HeroSection from "./components/Home/HeroSection";
import FeaturedProperties from "./components/Home/FeaturedProperties";
import WhyChooseUs from "./components/Home/WhyChooseUs";
import RealEstateServices from "./components/Home/RealEstateServices";
import LatestProjects from "./components/Home/LatestProjects";
import PropertyLocations from "./components/Home/PropertyLocations";
import InvestmentBenefits from "./components/Home/InvestmentBenefits";
import PropertyBuyingGuide from "./components/Home/PropertyBuyingGuide";
import Testimonials from "./components/Home/Testimonials";
import PropertyFAQ from "./components/Home/PropertyFAQ";
import ContactCTA from "./components/Home/ContactCTA";
import HowItWorks from "./components/Home/HowItWorks";
import FestivalBanner from "./components/FestivalBanner";
import TestimonialsCorporate from "./components/Home/TestimonialsCorporate";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Main banner - Sage gradient */}
      <HeroSection />
{/* <FestivalBanner /> */}
      {/* Property discovery - White */}
      <div className="bg-white">
        <FeaturedProperties />
      </div>
      
      {/* Locations - Sage background */}
      <div className="section-fresh">
        <PropertyLocations />
      </div>

      {/* Company information - White */}
      <div className="bg-white">
        <WhyChooseUs />
      </div>
      
      {/* Services - Sage soft */}
      <div className="bg-sage-soft">
        <RealEstateServices />
      </div>
      
      {/* How it works - White */}
      <div className="bg-white">
        <HowItWorks />
      </div>
      
      {/* SEO and helpful content - Alternating */}
      <div className="bg-ivory">
        <InvestmentBenefits />
      </div>
      
      <div className="bg-white">
        <PropertyBuyingGuide />
      </div>
      
      <div className="section-fresh">
        <TestimonialsCorporate />
      </div>
      
      <div className="bg-white">
        <PropertyFAQ />
      </div>

      {/* Trust and conversion - Sage */}
      <div className="bg-sage-soft">
        <Testimonials />
      </div>
      
      <div className="bg-white">
        <ContactCTA />
      </div>
    </main>
  );
}
