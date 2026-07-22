import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ArrowRight, Target, Eye, Heart, Award, Globe2, ShieldCheck } from "lucide-react";
import whoWeAre from "@/assets/who-we-are.jpg";
import heroAbout from "@/assets/hero-about.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About ConfigUSA — Technology Growth Partner" }, { name: "description", content: "Learn about ConfigUSA — a premier technology consultancy connecting organizations with exceptional talent." }] }),
  component: About,
});

function About() {
  const values = [
    { icon: Target, t: "Mission", d: "Empowering organizations with the technology talent and expertise they need to drive transformation." },
    { icon: Eye, t: "Vision", d: "To be the most trusted technology growth partner for enterprises building the digital future." },
    { icon: Heart, t: "Values", d: "Integrity, excellence, partnership, and an unwavering commitment to client success." },
  ];
  const pillars = [
    { icon: Award, t: "Excellence", d: "Every engagement is built around quality, consistency and measurable outcomes." },
    { icon: Globe2, t: "Global Reach", d: "Delivery capabilities across North America and India for round-the-clock momentum." },
    { icon: ShieldCheck, t: "Trust", d: "Certified, compliant, and reliably transparent in everything we do." },
  ];
  return (
    <>
      <PageHero bgImage={heroAbout} eyebrow="About Us" title="A Technology Growth Partner, Not Just a Staffing Company" subtitle="We connect organizations with the technology talent and specialized delivery teams that turn strategy into results." />
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <img src={whoWeAre} alt="ConfigUSA team" className="rounded-2xl shadow-elegant object-cover h-[520px] w-full" />
          <div>
            <SectionHeading eyebrow="Our Story" title="Built Around Outcomes. Delivered Through People." />
            <p className="text-muted-foreground text-lg mb-5 leading-relaxed">
              Technology transformation depends on people. At ConfigUSA, we connect organizations with exceptional technology professionals and specialized delivery teams who help turn strategic initiatives into measurable business results.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Whether expanding engineering teams, implementing enterprise platforms, modernizing applications, or launching AI initiatives, we deliver the expertise organizations need to move forward with confidence.
            </p>
          </div>
        </div>
      </section>
      <section className="py-24 bg-[color:var(--muted)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading center eyebrow="What Drives Us" title="Mission, Vision, Values" />
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.t} className="p-10 rounded-2xl bg-card border border-border hover:border-[color:var(--gold)] hover:shadow-elegant transition-all">
                <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center mb-6"><v.icon className="w-7 h-7 text-navy" /></div>
                <h3 className="text-2xl font-semibold text-navy mb-3">{v.t}</h3>
                <p className="text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 bg-navy">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading center light eyebrow="Our Pillars" title="What Sets ConfigUSA Apart" />
          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((p) => (
              <div key={p.t} className="p-8 rounded-2xl bg-white/5 border border-[color:var(--gold)]/20 hover:border-[color:var(--gold)]/60 transition-all">
                <p.icon className="w-8 h-8 text-[color:var(--gold)] mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">{p.t}</h3>
                <p className="text-white/70 text-sm">{p.d}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link to="/contact" className="inline-flex items-center gap-3 gradient-gold text-navy px-8 py-4 rounded-full font-semibold shadow-gold hover:-translate-y-0.5 transition-all">
              Start a Conversation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}