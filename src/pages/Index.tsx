import Header from "@/components/cafe/Header";
import Hero from "@/components/cafe/Hero";
import MenuSection from "@/components/cafe/MenuSection";
import About from "@/components/cafe/About";
import Testimonials from "@/components/cafe/Testimonials";
import Reservation from "@/components/cafe/Reservation";
import Contact from "@/components/cafe/Contact";
import Footer from "@/components/cafe/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <Hero />
    <About />
    <MenuSection />
    <Testimonials />
    <Reservation />
    <Contact />
    <Footer />
  </div>
);

export default Index;
