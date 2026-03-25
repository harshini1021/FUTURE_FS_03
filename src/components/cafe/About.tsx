import { motion } from "framer-motion";
import { Clock, MapPin, Flame } from "lucide-react";

const stats = [
  { icon: Clock, label: "Years of Legacy", value: "12+" },
  { icon: Flame, label: "Dishes Served Daily", value: "500+" },
  { icon: MapPin, label: "Locations", value: "3" },
];

const About = () => (
  <section id="about" className="py-24 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-dark" />
    <div className="relative container mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-body uppercase tracking-[0.3em] text-sm mb-3">
            Our Story
          </p>
          <h2 className="font-heading text-5xl md:text-6xl font-bold text-gradient-sunset mb-6">
            A Legacy of Flavour
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Born from a passion for authentic Indian cuisine and artisanal coffee, Sunset Café 
            has been a beloved gathering place since 2013. Every dish is a tribute to 
            time-honoured recipes, reimagined with a modern twist.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Our chefs source the freshest local ingredients and spices to craft dishes that 
            transport you to the heart of India — all in a warm, sun-kissed ambiance 
            that feels like home.
          </p>

          <div className="grid grid-cols-3 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="font-heading text-3xl font-bold text-gradient-sunset">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-xs uppercase tracking-wider mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-card">
            <div className="w-full h-full bg-gradient-card flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-24 h-24 rounded-full bg-gradient-sunset mx-auto mb-6 flex items-center justify-center">
                  <Flame className="w-12 h-12 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-3xl font-bold text-foreground mb-3">
                  Crafted with Passion
                </h3>
                <p className="text-muted-foreground text-sm">
                  Every cup brewed, every dish plated — is a labour of love.
                </p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl bg-gradient-sunset opacity-20 blur-2xl" />
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
