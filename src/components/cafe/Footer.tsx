import { Coffee } from "lucide-react";

const Footer = () => (
  <footer className="py-12 border-t border-border">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Coffee className="w-6 h-6 text-primary" />
            <span className="font-heading text-xl font-bold text-gradient-sunset">Sunset Café</span>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Where every sunset brings a new flavour. Authentic Indian cuisine meets artisanal coffee.
          </p>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold text-foreground mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {["Home", "Menu", "About", "Reservation", "Contact"].map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold text-foreground mb-4">Hours</h4>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Mon–Fri: 8 AM – 11 PM</p>
            <p>Sat–Sun: 9 AM – 12 AM</p>
            <p className="text-primary mt-2">Open on all holidays!</p>
          </div>
        </div>

        <div>
          <h4 className="font-heading text-lg font-semibold text-foreground mb-4">Newsletter</h4>
          <p className="text-muted-foreground text-sm mb-3">Get updates on new dishes and offers.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); }}
            className="flex gap-2"
          >
            <input
              type="email"
              placeholder="your@email.com"
              maxLength={255}
              className="flex-1 px-3 py-2 rounded-lg bg-muted border border-border text-foreground text-sm placeholder:text-muted-foreground/50 focus:border-primary outline-none transition-colors"
            />
            <button className="px-4 py-2 rounded-lg bg-gradient-sunset text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-border pt-6 text-center text-muted-foreground text-sm">
        © {new Date().getFullYear()} Sunset Café. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
