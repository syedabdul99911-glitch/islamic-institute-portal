import { Link } from "@tanstack/react-router";
import { navLinks } from "./data";

export function SiteFooter() {
  return (
    <footer className="relative bg-emerald-deep text-primary-foreground islamic-pattern">
      <div className="h-1 bg-gold-gradient" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-bold text-gold">Lover of Deen</p>
          <p className="font-display text-sm tracking-[0.3em] text-gold-light">INSTITUTION ONLINE</p>
          <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">
            Supporting accessible Islamic learning through programmes, resources and community service.
          </p>
          <p className="mt-3 font-display text-xs tracking-widest text-gold-light">KNOWLEDGE | CHARACTER | A BRIGHTER TOMORROW</p>
        </div>
        <div>
          <p className="font-display font-semibold text-gold">Quick Links</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {[...navLinks, { to: "/donate", label: "Donate" } as const].map((l) => (
              <li key={l.to}><Link to={l.to} className="text-primary-foreground/80 hover:text-gold">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display font-semibold text-gold">Get in Touch</p>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            <li>Email: [to be confirmed]</li>
            <li>Phone / WhatsApp: [to be confirmed]</li>
            <li>Instagram · Facebook · YouTube</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/20 py-5 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} Lover of Deen Institution Online · Privacy Policy · Terms · Accessibility
      </div>
    </footer>
  );
}
