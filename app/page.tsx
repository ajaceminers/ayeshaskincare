import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import FeaturedServices from "@/components/FeaturedServices";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import Locations from "@/components/Locations";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <FeaturedServices />
        <AboutSection />
        <Testimonials />
        <Locations />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
