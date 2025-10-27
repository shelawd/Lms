import Navbar from "./components/Navbar";
import Hero from "./components/landingpage/Hero";
import PartnerSection from "./components/landingpage/PartnerSection";
import CourseLandingPage from "./components/landingpage/Course";
import HowKnowledge from "./components/landingpage/HowKnowledge";
import Mentor from "./components/landingpage/Mentor"; 
import Testimonials from "./components/landingpage/Testimonials";
import Subscribe from "./components/landingpage/Subscribe";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <PartnerSection />
      <CourseLandingPage />
      <HowKnowledge />
      <Mentor />
      <Testimonials />
      <Subscribe />
      <Footer />
    </div>
  );
}
