import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import DigitalProductFocus from "@/components/DigitalProductFocus";
import SelasarDiriEvent from "@/components/SelasarDiriEvent";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import RegistrationSection from "@/components/RegistrationSection";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans scroll-smooth">
      <JsonLd />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <DigitalProductFocus />
        <SelasarDiriEvent />
        <Testimonials />
        <FAQ />
        <CTABanner />
        <RegistrationSection />
      </main>
      <Footer />
    </div>
  );
}
