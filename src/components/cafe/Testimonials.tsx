import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  { name: "Priya Sharma", text: "The Masala Chai here is divine — takes me back to my grandmother's kitchen. The sunset ambiance is just magical!", rating: 5 },
  { name: "Rahul Verma", text: "Best Hyderabadi Biryani I've ever had outside Hyderabad. The aroma alone is worth the visit. 10/10!", rating: 5 },
  { name: "Ananya Patel", text: "Their cappuccino art is Instagram-worthy, and the Paneer Tikka is perfectly charred. My go-to weekend spot!", rating: 5 },
  { name: "Vikram Singh", text: "Brought my family here for dinner — the kids loved the Gulab Jamun and we couldn't stop ordering more Butter Chicken.", rating: 5 },
  { name: "Meera Iyer", text: "As a Filter Coffee purist, I'm truly impressed. They serve it in a traditional brass tumbler — so authentic!", rating: 5 },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % reviews.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-body uppercase tracking-[0.3em] text-sm mb-3">
            What They Say
          </p>
          <h2 className="font-heading text-5xl md:text-6xl font-bold text-gradient-sunset">
            Guest Reviews
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card rounded-2xl p-8 md:p-12 text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: reviews[current].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-heading text-xl md:text-2xl text-foreground italic mb-6 leading-relaxed">
                "{reviews[current].text}"
              </p>
              <p className="text-primary font-semibold text-lg">
                {reviews[current].name}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => setCurrent((p) => (p - 1 + reviews.length) % reviews.length)}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2 items-center">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === current ? "bg-primary w-6" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() => setCurrent((p) => (p + 1) % reviews.length)}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
