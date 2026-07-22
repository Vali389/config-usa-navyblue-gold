import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { useState } from "react";
import heroContact from "@/assets/hero-contact.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact ConfigUSA" }, { name: "description", content: "Talk to an expert or request technology talent. Onshore and offshore delivery capabilities." }] }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero bgImage={heroContact} eyebrow="Contact Us" title="Let's Build the Future Together" subtitle="Whether you're hiring, exploring a partnership, or looking for your next role — we'd love to hear from you." />
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: Mail, t: "Email", v: "info@configusa.com" },
              { icon: Phone, t: "Phone", v: "+1 (555) 123-4567" },
              { icon: MapPin, t: "Locations", v: "North America · India" },
            ].map((c) => (
              <div key={c.t} className="flex gap-4 p-6 rounded-2xl bg-card border border-border">
                <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center shrink-0"><c.icon className="w-5 h-5 text-navy" /></div>
                <div>
                  <p className="text-[color:var(--gold)] text-xs tracking-widest uppercase font-semibold mb-1">{c.t}</p>
                  <p className="text-navy font-semibold">{c.v}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="lg:col-span-3">
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="p-10 rounded-2xl bg-card border border-border shadow-elegant space-y-5"
            >
              {sent ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 mx-auto rounded-full gradient-gold flex items-center justify-center mb-4 shadow-gold">
                    <ArrowRight className="w-7 h-7 text-navy" />
                  </div>
                  <h3 className="text-2xl font-semibold text-navy mb-2">Thank you</h3>
                  <p className="text-muted-foreground">We'll be in touch within one business day.</p>
                </div>
              ) : (
                <>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Field label="Full Name" name="name" required />
                    <Field label="Work Email" name="email" type="email" required />
                  </div>
                  <Field label="Company" name="company" />
                  <Field label="How can we help?" name="message" textarea />
                  <button className="w-full inline-flex items-center justify-center gap-3 gradient-gold text-navy px-8 py-4 rounded-full font-semibold shadow-gold hover:-translate-y-0.5 transition-all">
                    Send Message <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", textarea = false, required = false }: { label: string; name: string; type?: string; textarea?: boolean; required?: boolean }) {
  const cls = "w-full rounded-xl border border-border bg-background px-4 py-3 text-navy focus:outline-none focus:ring-2 focus:ring-[color:var(--gold)]/60 focus:border-[color:var(--gold)]";
  return (
    <label className="block">
      <span className="text-xs tracking-widest uppercase font-semibold text-[color:var(--gold)] block mb-2">{label}</span>
      {textarea ? <textarea name={name} rows={5} className={cls} required={required} /> : <input name={name} type={type} className={cls} required={required} />}
    </label>
  );
}