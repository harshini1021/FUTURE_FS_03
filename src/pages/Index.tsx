import { useState } from "react";
import Header from "@/components/cafe/Header";
import Hero from "@/components/cafe/Hero";
import MenuSection from "@/components/cafe/MenuSection";
import About from "@/components/cafe/About";
import Testimonials from "@/components/cafe/Testimonials";
import Reservation from "@/components/cafe/Reservation";
import Contact from "@/components/cafe/Contact";
import Footer from "@/components/cafe/Footer";
import CartDrawer from "@/components/cafe/CartDrawer";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { ShoppingCart } from "lucide-react";

const Index = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const { user } = useAuth();
  const { itemCount } = useCart();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <MenuSection />
      <Testimonials />
      <Reservation />
      <Contact />
      <Footer />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Floating cart button */}
      {user && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-sunset text-primary-foreground shadow-glow flex items-center justify-center hover:scale-110 transition-transform"
        >
          <ShoppingCart className="w-6 h-6" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-peach text-accent-foreground text-xs font-bold flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </button>
      )}
    </div>
  );
};

export default Index;
