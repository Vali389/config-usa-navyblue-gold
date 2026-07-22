import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import newLogo from "@/assets/logo-4.png";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled
          ? "bg-[oklch(0.18_0.07_265/0.92)] backdrop-blur-lg border-b border-[color:var(--gold)]/20"
          : "bg-transparent"
        }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex items-center justify-between h-20">
        <Link to="/" className="flex items-center rounded-2xl overflow-hidden transition-all duration-300 group">
          <img
            src={newLogo}
            alt="ConfigUSA Logo"
            className="h-14 md:h-16 w-auto object-contain transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_12px_rgba(201,162,76,0.6)]"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {/* Home */}
          <Link to="/" className="text-sm font-medium text-white/90 hover:text-[color:var(--gold)] transition-colors relative group" activeProps={{ className: "text-[color:var(--gold)]" }}>
            Home
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-[color:var(--gold)] transition-all group-hover:w-full" />
          </Link>

          {/* About Us */}
          <Link to="/about" className="text-sm font-medium text-white/90 hover:text-[color:var(--gold)] transition-colors relative group" activeProps={{ className: "text-[color:var(--gold)]" }}>
            About Us
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-[color:var(--gold)] transition-all group-hover:w-full" />
          </Link>

          {/* Services Dropdown */}
          <div className="relative group/dropdown py-4">
            <Link
              to="/services"
              className="flex items-center gap-1 text-sm font-medium text-white/90 hover:text-[color:var(--gold)] transition-colors relative group"
              activeProps={{ className: "text-[color:var(--gold)]" }}
            >
              Services
              <ChevronDown className="w-3.5 h-3.5 group-hover/dropdown:rotate-180 transition-transform duration-300" />
            </Link>

            {/* Dropdown Card */}
            <div className="absolute top-[80%] -left-24 mt-2 w-80 rounded-2xl bg-navy/95 border border-[color:var(--gold)]/20 backdrop-blur-xl shadow-elegant p-4 opacity-0 invisible translate-y-2 group-hover/dropdown:opacity-100 group-hover/dropdown:visible group-hover/dropdown:translate-y-0 transition-all duration-300 z-50">
              <div className="grid gap-1">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className="group/item flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-all text-left"
                  >
                    <div className="w-8 h-8 rounded-lg gradient-gold flex items-center justify-center shrink-0 shadow-sm group-hover/item:scale-105 transition-transform duration-300">
                      <s.icon className="w-4 h-4 text-navy" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white group-hover/item:text-[color:var(--gold-light)] transition-colors">{s.title}</div>
                      <div className="text-[10px] text-white/60 line-clamp-1 mt-0.5">{s.tag}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Industries Dropdown */}
          <div className="relative group/dropdown py-4">
            <Link
              to="/industries"
              className="flex items-center gap-1 text-sm font-medium text-white/90 hover:text-[color:var(--gold)] transition-colors relative group"
              activeProps={{ className: "text-[color:var(--gold)]" }}
            >
              Industries
              <ChevronDown className="w-3.5 h-3.5 group-hover/dropdown:rotate-180 transition-transform duration-300" />
            </Link>

            {/* Dropdown Card */}
            <div className="absolute top-[80%] -left-24 mt-2 w-80 rounded-2xl bg-navy/95 border border-[color:var(--gold)]/20 backdrop-blur-xl shadow-elegant p-4 opacity-0 invisible translate-y-2 group-hover/dropdown:opacity-100 group-hover/dropdown:visible group-hover/dropdown:translate-y-0 transition-all duration-300 z-50">
              <div className="grid gap-1">
                {industries.map((it) => (
                  <Link
                    key={it.slug}
                    to="/industries/$slug"
                    params={{ slug: it.slug }}
                    className="group/item flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-all text-left"
                  >
                    <div className="w-8 h-8 rounded-lg gradient-gold flex items-center justify-center shrink-0 shadow-sm group-hover/item:scale-105 transition-transform duration-300">
                      <it.icon className="w-4 h-4 text-navy" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white group-hover/item:text-[color:var(--gold-light)] transition-colors">{it.title}</div>
                      <div className="text-[10px] text-white/60 line-clamp-1 mt-0.5">{it.desc}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Careers */}
          <Link to="/careers" className="text-sm font-medium text-white/90 hover:text-[color:var(--gold)] transition-colors relative group" activeProps={{ className: "text-[color:var(--gold)]" }}>
            Careers
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-[color:var(--gold)] transition-all group-hover:w-full" />
          </Link>

          {/* Resources */}
          <Link to="/resources" className="text-sm font-medium text-white/90 hover:text-[color:var(--gold)] transition-colors relative group" activeProps={{ className: "text-[color:var(--gold)]" }}>
            Resources
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-[color:var(--gold)] transition-all group-hover:w-full" />
          </Link>

          {/* Contact */}
          <Link to="/contact" className="text-sm font-medium text-white/90 hover:text-[color:var(--gold)] transition-colors relative group" activeProps={{ className: "text-[color:var(--gold)]" }}>
            Contact
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-[color:var(--gold)] transition-all group-hover:w-full" />
          </Link>
        </nav>

        <Link
          to="/contact"
          className="hidden lg:inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold gradient-gold text-navy shadow-gold hover:shadow-elegant hover:-translate-y-0.5 transition-all"
        >
          Request Talent
        </Link>
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="lg:hidden bg-[color:var(--navy-deep)] border-t border-[color:var(--gold)]/20 px-6 py-6 space-y-4 max-h-[85vh] overflow-y-auto">
          <Link to="/" onClick={() => setOpen(false)} className="block text-white/90 hover:text-[color:var(--gold)] font-medium">Home</Link>
          <Link to="/about" onClick={() => setOpen(false)} className="block text-white/90 hover:text-[color:var(--gold)] font-medium">About Us</Link>

          <div>
            <div className="text-xs font-semibold tracking-widest text-[color:var(--gold)] uppercase mb-2">Services</div>
            <div className="pl-4 space-y-2.5">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  onClick={() => setOpen(false)}
                  className="block text-sm text-white/80 hover:text-[color:var(--gold)]"
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold tracking-widest text-[color:var(--gold)] uppercase mb-2">Industries</div>
            <div className="pl-4 space-y-2.5">
              {industries.map((it) => (
                <Link
                  key={it.slug}
                  to="/industries/$slug"
                  params={{ slug: it.slug }}
                  onClick={() => setOpen(false)}
                  className="block text-sm text-white/80 hover:text-[color:var(--gold)]"
                >
                  {it.title}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/careers" onClick={() => setOpen(false)} className="block text-white/90 hover:text-[color:var(--gold)] font-medium">Careers</Link>
          <Link to="/resources" onClick={() => setOpen(false)} className="block text-white/90 hover:text-[color:var(--gold)] font-medium">Resources</Link>
          <Link to="/contact" onClick={() => setOpen(false)} className="block text-white/90 hover:text-[color:var(--gold)] font-medium">Contact</Link>
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="block text-center rounded-full px-6 py-3 font-semibold gradient-gold text-navy"
          >
            Request Talent
          </Link>
        </div>
      )}
    </header>
  );
}