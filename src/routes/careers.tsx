import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ArrowRight, Rocket, HeartHandshake, GraduationCap, Globe2 } from "lucide-react";
import heroCareers from "@/assets/hero-careers.jpg";

export const Route = createFileRoute("/careers")({
  head: () => ({ meta: [{ title: "Careers — ConfigUSA" }, { name: "description", content: "Build your career on meaningful work with leading organizations." }] }),
  component: Careers,
});

const perks = [
  { icon: Rocket, t: "Meaningful Projects", d: "Work with leading organizations on projects that shape their future." },
  { icon: HeartHandshake, t: "Supportive Culture", d: "A close-knit team invested in your growth and success." },
  { icon: GraduationCap, t: "Continuous Learning", d: "Certifications, upskilling, and access to emerging technologies." },
  { icon: Globe2, t: "Global Opportunities", d: "Roles across North America and India — onshore, offshore, or blended." },
];

function Careers() {
  return (
    <>
      <PageHero bgImage={heroCareers} eyebrow="Careers" title="Build a Career That Matters" subtitle="Explore roles across AI, cloud, enterprise platforms, and engineering with leading organizations." />
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading center eyebrow="Why Join ConfigUSA" title="Where Talented People Build Great Careers" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map((p) => (
              <div key={p.t} className="p-8 rounded-2xl bg-card border border-border hover:border-[color:var(--gold)] hover:shadow-elegant transition-all">
                <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center mb-5"><p.icon className="w-6 h-6 text-navy" /></div>
                <h3 className="text-xl font-semibold text-navy mb-2">{p.t}</h3>
                <p className="text-muted-foreground text-sm">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-24 bg-navy relative">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <SectionHeading center light eyebrow="Open Roles" title="Ready to Take the Next Step?" subtitle="Send us your resume and we'll match you with roles across our client portfolio." />
          <Link to="/contact" className="inline-flex items-center gap-3 gradient-gold text-navy px-8 py-4 rounded-full font-semibold shadow-gold hover:-translate-y-0.5 transition-all">
            Submit Your Resume <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}