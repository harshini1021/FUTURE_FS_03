import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, Heart } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useNavigate } from "react-router-dom";

import chai from "@/assets/menu/chai.jpg";
import filterCoffee from "@/assets/menu/filter-coffee.jpg";
import cappuccino from "@/assets/menu/cappuccino.jpg";
import coldCoffee from "@/assets/menu/cold-coffee.jpg";
import latte from "@/assets/menu/latte.jpg";
import espresso from "@/assets/menu/espresso.jpg";
import samosa from "@/assets/menu/samosa.jpg";
import butterChicken from "@/assets/menu/butter-chicken.jpg";
import dosa from "@/assets/menu/dosa.jpg";
import biryani from "@/assets/menu/biryani.jpg";
import paneerTikka from "@/assets/menu/paneer-tikka.jpg";
import dalMakhani from "@/assets/menu/dal-makhani.jpg";
import pakora from "@/assets/menu/pakora.jpg";
import choleBhature from "@/assets/menu/chole-bhature.jpg";
import pavBhaji from "@/assets/menu/pav-bhaji.jpg";
import vadaPav from "@/assets/menu/vada-pav.jpg";
import alooTikki from "@/assets/menu/aloo-tikki.jpg";
import gulabJamun from "@/assets/menu/gulab-jamun.jpg";
import brownie from "@/assets/menu/brownie.jpg";
import rasgulla from "@/assets/menu/rasgulla.jpg";
import chocolateCake from "@/assets/menu/chocolate-cake.jpg";

type Category = "All" | "Beverages" | "Main Course" | "Snacks" | "Desserts";

interface MenuItem {
  name: string;
  price: number;
  image: string;
  category: Category;
  description: string;
}

const menuItems: MenuItem[] = [
  { name: "Masala Chai", price: 49, image: chai, category: "Beverages", description: "Spiced Indian tea with cardamom & ginger" },
  { name: "Filter Coffee", price: 69, image: filterCoffee, category: "Beverages", description: "Traditional South Indian brass-filtered coffee" },
  { name: "Cappuccino", price: 149, image: cappuccino, category: "Beverages", description: "Rich espresso with velvety steamed milk foam" },
  { name: "Cold Coffee", price: 129, image: coldCoffee, category: "Beverages", description: "Chilled coffee blended with ice cream & cream" },
  { name: "Caffè Latte", price: 159, image: latte, category: "Beverages", description: "Smooth espresso with silky steamed milk" },
  { name: "Espresso Shot", price: 99, image: espresso, category: "Beverages", description: "Intense single-origin espresso with golden crema" },
  { name: "Samosa", price: 39, image: samosa, category: "Snacks", description: "Crispy pastry filled with spiced potatoes & peas" },
  { name: "Pakora", price: 59, image: pakora, category: "Snacks", description: "Crispy onion & vegetable fritters with chutney" },
  { name: "Vada Pav", price: 49, image: vadaPav, category: "Snacks", description: "Mumbai's iconic spiced potato burger" },
  { name: "Aloo Tikki", price: 69, image: alooTikki, category: "Snacks", description: "Golden crispy potato patties with tamarind chutney" },
  { name: "Butter Chicken", price: 299, image: butterChicken, category: "Main Course", description: "Tender chicken in rich tomato-butter gravy" },
  { name: "Masala Dosa", price: 129, image: dosa, category: "Main Course", description: "Crispy crepe with spiced potato filling" },
  { name: "Hyderabadi Biryani", price: 249, image: biryani, category: "Main Course", description: "Fragrant saffron rice with aromatic spiced meat" },
  { name: "Paneer Tikka", price: 199, image: paneerTikka, category: "Main Course", description: "Chargrilled cottage cheese with mint chutney" },
  { name: "Dal Makhani", price: 179, image: dalMakhani, category: "Main Course", description: "Slow-cooked black lentils in creamy butter sauce" },
  { name: "Chole Bhature", price: 149, image: choleBhature, category: "Main Course", description: "Fluffy fried bread with spiced chickpea curry" },
  { name: "Pav Bhaji", price: 139, image: pavBhaji, category: "Main Course", description: "Buttery mixed vegetable curry with toasted rolls" },
  { name: "Gulab Jamun", price: 79, image: gulabJamun, category: "Desserts", description: "Soft milk dumplings soaked in rose sugar syrup" },
  { name: "Rasgulla", price: 69, image: rasgulla, category: "Desserts", description: "Spongy cheese balls in light cardamom syrup" },
  { name: "Chocolate Brownie", price: 129, image: brownie, category: "Desserts", description: "Molten center dark chocolate brownie" },
  { name: "Chocolate Cake", price: 149, image: chocolateCake, category: "Desserts", description: "Rich layered dark chocolate cake slice" },
];

const categories: Category[] = ["All", "Beverages", "Snacks", "Main Course", "Desserts"];

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const { user } = useAuth();
  const { addItem } = useCart();
  const navigate = useNavigate();

  const filtered = activeCategory === "All" ? menuItems : menuItems.filter((i) => i.category === activeCategory);

  const handleAddToCart = (item: MenuItem) => {
    if (!user) {
      toast.error("Please sign in to add items to cart 💜");
      navigate("/auth");
      return;
    }
    addItem({ name: item.name, price: item.price, image: item.image });
    toast.success(`${item.name} added to cart! 🛒`);
  };

  return (
    <section id="menu" className="py-24 bg-gradient-dark">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-body uppercase tracking-[0.3em] text-sm mb-3 font-semibold">
            Our Specialities ✨
          </p>
          <h2 className="font-heading text-5xl md:text-6xl font-bold text-gradient-sunset mb-4">
            The Menu
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Handcrafted beverages and authentic Indian delicacies, made with love and the finest ingredients.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full font-body text-sm uppercase tracking-wider transition-all font-semibold ${
                activeCategory === cat
                  ? "bg-gradient-sunset text-primary-foreground shadow-glow"
                  : "border border-border text-muted-foreground hover:border-primary hover:text-primary bg-card"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-1 border border-border"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  width={512}
                  height={512}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-primary/90 text-primary-foreground">
                  {item.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-heading text-xl font-bold text-foreground mb-1">
                  {item.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-heading font-bold text-primary">
                    ₹{item.price}
                  </span>
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="px-4 py-2 rounded-xl bg-gradient-sunset text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity flex items-center gap-1.5"
                  >
                    <ShoppingCart className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
