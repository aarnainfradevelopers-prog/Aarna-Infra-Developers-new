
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
    <main className="min-h-screen bg-white">
      {/* Hero - Sage Green Background */}
      <div className="bg-gradient-to-br from-sage to-sage-light">
        <HeroSection />
      </div>

      {/* Featured Properties - White */}
      <div className="bg-white">
        <FeaturedProperties />
      </div>
      
      {/* Locations - BOLD Sage */}
      <div className="bg-sage-light">
        <PropertyLocations />
      </div>

      {/* Why Choose - White */}
      <div className="bg-white">
        <WhyChooseUs />
      </div>
      
      {/* Services - Sage */}
      <div className="bg-sage-soft">
        <RealEstateServices />
      </div>
      
      {/* How it works - White */}
      <div className="bg-white">
        <HowItWorks />
      </div>
      
      {/* Investment - Sage */}
      <div className="bg-gradient-to-r from-sage-soft to-sage-light">
        <InvestmentBenefits />
      </div>
      
      {/* Guide - White */}
      <div className="bg-white">
        <PropertyBuyingGuide />
      </div>
      
      {/* Testimonials Corporate - Sage */}
      <div className="bg-sage">
        <TestimonialsCorporate />
      </div>
      
      {/* FAQ - White */}
      <div className="bg-white">
        <PropertyFAQ />
      </div>

      {/* Testimonials - Sage Light */}
      <div className="bg-sage-light">
        <Testimonials />
      </div>
      
      {/* Contact - Sage Gradient */}
      <div className="bg-gradient-to-br from-sage-soft to-sage">
        <ContactCTA />
      </div>
    </main>
  );
}
