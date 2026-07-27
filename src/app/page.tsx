import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Stats from "@/components/Stats";
import Programs from "@/components/Programs";
import Facilities from "@/components/Facilities";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Teachers from "@/components/Teachers";
import Achievements from "@/components/Achievements";
import PPDB from "@/components/PPDB";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Hero />
      <Trust />
      <About />
      <WhyChooseUs />
      <Stats />
      <Programs />
      <Facilities />
      <Gallery />
      <Testimonials />
      <Teachers />
      <Achievements />
      <PPDB />
      <FAQ />
      <Contact />
    </div>
  );
}
