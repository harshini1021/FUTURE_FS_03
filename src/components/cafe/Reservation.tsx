import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock, Users, CheckCircle, Lock } from "lucide-react";
import { toast } from "sonner";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Reservation = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.date || !form.time) {
      toast.error("Please fill in all required fields");
      return;
    }
    setSubmitted(true);
    toast.success("Reservation request sent! We'll confirm shortly. 🌸");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Auth gate
  if (!user) {
    return (
      <section id="reservation" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-primary font-body uppercase tracking-[0.3em] text-sm mb-3">
              Reserve Your Spot
            </p>
            <h2 className="font-heading text-5xl md:text-6xl font-bold text-gradient-sunset mb-4">
              Book a Table
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-lg mx-auto text-center glass-card rounded-2xl p-12"
          >
            <Lock className="w-12 h-12 text-primary mx-auto mb-4" />
            <h3 className="font-heading text-2xl font-bold text-foreground mb-3">
              Sign in to Book
            </h3>
            <p className="text-muted-foreground mb-6">
              Please sign in or create an account to reserve a table at Sunset Café.
            </p>
            <Link
              to="/auth"
              className="inline-flex px-8 py-4 rounded-lg bg-gradient-sunset text-primary-foreground font-semibold text-lg shadow-glow hover:opacity-90 transition-opacity"
            >
              Sign In / Sign Up
            </Link>
          </motion.div>
        </div>
      </section>
    );
  }

  if (submitted) {
    return (
      <section id="reservation" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto text-center glass-card rounded-2xl p-12"
          >
            <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
            <h3 className="font-heading text-3xl font-bold text-foreground mb-3">
              Reservation Received!
            </h3>
            <p className="text-muted-foreground mb-6">
              Thank you, {form.name}! We'll confirm your table for {form.guests} on {form.date} at {form.time}.
            </p>
            <button
              onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", date: "", time: "", guests: "2", message: "" }); }}
              className="px-6 py-3 rounded-lg bg-gradient-sunset text-primary-foreground font-semibold"
            >
              Book Another
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="reservation" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-body uppercase tracking-[0.3em] text-sm mb-3">
            Reserve Your Spot
          </p>
          <h2 className="font-heading text-5xl md:text-6xl font-bold text-gradient-sunset mb-4">
            Book a Table
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Secure your sunset experience. Walk-ins welcome, but reservations guarantee the best seats.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto glass-card rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Full Name *</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} required maxLength={100}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Email *</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required maxLength={255}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Phone</label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} maxLength={15}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                placeholder="+91 98765 43210" />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2 flex items-center gap-2">
                <Users className="w-4 h-4" /> Guests
              </label>
              <select name="guests" value={form.guests} onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2 flex items-center gap-2">
                <CalendarDays className="w-4 h-4" /> Date *
              </label>
              <input type="date" name="date" value={form.date} onChange={handleChange} required
                min={new Date().toISOString().split("T")[0]}
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2 flex items-center gap-2">
                <Clock className="w-4 h-4" /> Time *
              </label>
              <input type="time" name="time" value={form.time} onChange={handleChange} required
                className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors" />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm text-muted-foreground mb-2">Special Requests</label>
            <textarea name="message" value={form.message} onChange={handleChange} rows={3} maxLength={500}
              className="w-full px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder:text-muted-foreground/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors resize-none"
              placeholder="Any dietary preferences or special occasion?" />
          </div>

          <button type="submit"
            className="mt-8 w-full px-8 py-4 rounded-lg bg-gradient-sunset text-primary-foreground font-semibold text-lg shadow-glow hover:opacity-90 transition-opacity">
            Reserve My Table
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Reservation;
