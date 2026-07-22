import { Link } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import newLogo from "@/assets/logo-4.png";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-white/80">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20 grid gap-12 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Link to="/" className="flex items-center rounded-2xl overflow-hidden transition-all duration-300 group">
              <img 
                src={newLogo} 
                alt="ConfigUSA Logo" 
                className="h-14 md:h-16 w-auto object-contain transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_0_12px_rgba(201,162,76,0.6)]" 
              />
            </Link>
          </div>
          <p className="text-sm leading-relaxed text-white/70">
            Technology. Talent. Transformation. Building the workforce behind tomorrow's digital enterprises.
          </p>
        </div>
        <div>
          <h4 className="text-[color:var(--gold)] text-sm font-semibold tracking-widest uppercase mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-[color:var(--gold)]">About Us</Link></li>
            <li><Link to="/careers" className="hover:text-[color:var(--gold)]">Careers</Link></li>
            <li><Link to="/resources" className="hover:text-[color:var(--gold)]">Resources</Link></li>
            <li><Link to="/contact" className="hover:text-[color:var(--gold)]">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[color:var(--gold)] text-sm font-semibold tracking-widest uppercase mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/services" className="hover:text-[color:var(--gold)]">AI & Intelligent Solutions</Link></li>
            <li><Link to="/services" className="hover:text-[color:var(--gold)]">Digital Engineering</Link></li>
            <li><Link to="/services" className="hover:text-[color:var(--gold)]">Cloud & Infrastructure</Link></li>
            <li><Link to="/services" className="hover:text-[color:var(--gold)]">Enterprise Applications</Link></li>
            <li><Link to="/services" className="hover:text-[color:var(--gold)]">Workforce Solutions</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[color:var(--gold)] text-sm font-semibold tracking-widest uppercase mb-4">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><Mail className="w-4 h-4 text-[color:var(--gold)] shrink-0 mt-0.5" /> info@configusa.com</li>
            <li className="flex gap-3"><Phone className="w-4 h-4 text-[color:var(--gold)] shrink-0 mt-0.5" /> +1 (555) 123-4567</li>
            <li className="flex gap-3"><MapPin className="w-4 h-4 text-[color:var(--gold)] shrink-0 mt-0.5" /> North America & India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center text-xs text-white/50">
          <p>© {new Date().getFullYear()} ConfigUSA. All rights reserved.</p>
          <p>Technology. Talent. Transformation.</p>
        </div>
      </div>
    </footer>
  );
}