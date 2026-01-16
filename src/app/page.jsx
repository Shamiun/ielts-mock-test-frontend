import { Footer } from "@/components/Global/Footer";
import { Navbar } from "@/components/Global/Navbar";
import { BenefitsSection } from "@/components/HomePage/BenefitsSection";
import { FaqSection } from "@/components/HomePage/FaqSection";
import { FeaturesSection } from "@/components/HomePage/FeaturesSection";
import { HeroSection } from "@/components/HomePage/HeroSection";
import { HowItWorksSection } from "@/components/HomePage/HowItWorksSection";
import { LastCTASection } from "@/components/HomePage/LastCTASection";
import { TestimonialSection } from "@/components/HomePage/TestimonialSection";
import { WhyUsSection } from "@/components/HomePage/WhyUsSection";

export default function Home() {
  return (
   <div>
    <Navbar/>
    <HeroSection/>

    <FeaturesSection/>
    {/* <HowItWorksSection/> */}
    <BenefitsSection/>

    {/* <WhyUsSection/> */}
    <TestimonialSection/>
    <FaqSection/>
    <LastCTASection/>
    <Footer/>
   </div>
  );
}
