import { useState } from "react";
import { Menu, X, Coffee, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Reservation", href: "#reservation" },
  { label: "Contact", href: "#contact" },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.querySelector(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#home" onClick={() => scrollTo("#home")} className="flex items-center gap-2 group">
          <Coffee className="w-8 h-8 text-primary transition-transform group-hover:rotate-12" />
          <span className="font-heading text-2xl font-bold text-gradient-sunset">
            Sunset Café
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-foreground/80 hover:text-primary transition-colors font-body text-sm tracking-wide uppercase"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link
            to="/auth"
            className="hidden md:inline-flex px-5 py-2 rounded-lg bg-gradient-sunset text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            Sign In
          </Link>
          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-card border-t border-border"
          >
            <nav className="flex flex-col px-4 py-4 gap-3">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="text-foreground/80 hover:text-primary transition-colors font-body text-left py-2 uppercase text-sm tracking-wide"
                >
                  {link.label}
                </button>
              ))}
              <Link
                to="/auth"
                className="mt-2 px-5 py-2 rounded-lg bg-gradient-sunset text-primary-foreground font-semibold text-sm text-center"
                onClick={() => setMobileOpen(false)}
              >
                Sign In
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
