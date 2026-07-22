import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ArrowRight } from "lucide-react";
import heroServices from "@/assets/hero-services.jpg";
import { services } from "@/data/services";

export const Route = createFileRoute("/services/")({
  head: () => ({ meta: [{ title: "Services — ConfigUSA" }, { name: "description", content: "AI, Digital Engineering, Cloud, Enterprise Applications, Workforce and Managed Delivery Services." }] }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero bgImage={heroServices} eyebrow="What We Do" title="End-to-End Capabilities That Drive Outcomes" subtitle="From AI to enterprise platforms and world-class talent." />
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-24">
          {services.map((s, i) => (
            <div key={s.title} className={`grid lg:grid-cols-2 gap-14 items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className="relative">
                <img src={s.img} alt={s.title} className="rounded-2xl shadow-elegant object-cover w-full h-[440px]" />
                <div className="absolute -bottom-5 -left-5 w-20 h-20 gradient-gold rounded-2xl flex items-center justify-center shadow-gold">
                  <s.icon className="w-9 h-9 text-navy" />
                </div>
              </div>
              <div>
                <p className="text-[color:var(--gold)] text-xs font-semibold tracking-[0.3em] uppercase mb-3">{s.tag}</p>
                <h2 className="text-4xl font-semibold text-navy mb-5 leading-tight">{s.title}</h2>
                <p className="text-muted-foreground text-lg mb-6">{s.desc}</p>
                <ul className="grid grid-cols-2 gap-3 mb-8">
                  {s.offerings.slice(0, 4).map((x) => (
                    <li key={x.title} className="text-sm text-navy flex items-start gap-2">
                      <span className="text-[color:var(--gold)] mt-1">◆</span>
                      {x.title}
                    </li>
                  ))}
                </ul>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="inline-flex items-center gap-2 text-navy font-semibold border-b-2 border-[color:var(--gold)] pb-1 hover:gap-4 transition-all">
                  Explore this service <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}