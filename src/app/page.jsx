import { Footer } from "@/components/Global/Footer";
import { Navbar } from "@/components/Global/Navbar";
import { HeroSection } from "@/components/HomePage/HeroSection";
import { HowItWorksSection } from "@/components/HomePage/HowItWorksSection";
import { WhyUsSection } from "@/components/HomePage/WhyUsSection";

export default function Home() {
  return (
   <div>
    <Navbar/>
    <HeroSection/>

    <HowItWorksSection/>

    <WhyUsSection/>

    <Footer/>
   </div>
  );
}
