import { Link } from "@tanstack/react-router";
import { useState } from "react";
import logo from "@/assets/lover-of-deen-logo.jpeg.asset.json";
import { navLinks } from "./data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b-2 border-gold/60 bg-card/95 backdrop-blur-md">
      <div className="h-1 bg-gold-gradient" />
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="Lover of Deen Institution Online — Home">
          <img src={logo.url} alt="Lover of Deen Institution Online logo" className="h-16 w-auto sm:h-20" />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {navLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-md px-3 py-2 font-display text-[13px] font-semibold tracking-wide text-primary transition-colors hover:text-gold"
              activeProps={{ className: "text-gold" }}
              activeOptions={{ exact: true }}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/donate" className="ml-2 rounded-full bg-gold-gradient px-5 py-2.5 font-display text-[13px] font-bold tracking-wider text-accent-foreground shadow-elegant transition-transform hover:scale-105">
            Donate
          </Link>
        </nav>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-lg border-2 border-gold bg-primary shadow-elegant lg:hidden"
        >
          <span className={`h-0.5 w-6 rounded bg-gold transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 rounded bg-gold transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 rounded bg-gold transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>
      {open && (
        <nav className="border-t border-gold/40 bg-primary islamic-pattern lg:hidden" aria-label="Mobile">
          <div className="mx-auto flex max-w-7xl flex-col px-4 py-4">
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="border-b border-gold/20 py-3 font-display text-sm font-semibold tracking-wide text-primary-foreground hover:text-gold">
                {l.label}
              </Link>
            ))}
            <Link to="/donate" onClick={() => setOpen(false)} className="mt-4 rounded-full bg-gold-gradient py-3 text-center font-display text-sm font-bold text-accent-foreground">
              Donate
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
