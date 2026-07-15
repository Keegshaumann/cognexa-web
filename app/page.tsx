import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Tailored from "@/components/Tailored";
import Solutions from "@/components/Solutions";
import Features from "@/components/Features";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Tailored />
        <Solutions />
        <Features />
        <Services />
        <Stats />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
