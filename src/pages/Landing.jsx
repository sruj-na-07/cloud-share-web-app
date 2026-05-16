import CTASection from "../components/landing/CTASection";
import HeroSection from "../components/landing/HeroSection";
import FeaturesSection from "../components/landing/FeaturesSection";
import PricingSection from "../components/landing/PricingSection";
import TestimonialSection from "../components/landing/TestimonialSection";
import FooterSection from "../components/landing/FooterSection";


const Landing =() =>{
    return(
       <div className="landing-page bg-gradient-to-b from-gray-50 to-gray-100">
        {/* /* Hero Section */ }
        <HeroSection />

        {/* /* Features Section */ }
        <FeaturesSection />

        {/* /* Pricing Section */ }
        <PricingSection />

        {/* /* Testimonials Section */ }
        <TestimonialSection />

        {/* /* CTA Section */}
        <CTASection />

        {/* /* Footer Section */ }
        <FooterSection />

       </div>
    )
};

export default Landing;