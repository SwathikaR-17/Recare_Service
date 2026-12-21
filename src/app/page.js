import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import Brands from "@/components/Brands";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Booking from "@/components/Booking";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <Brands />
      <About />
      <WhyChooseUs />
      <Booking />
      <Contact />
      <Footer />
    </main>
  );
}