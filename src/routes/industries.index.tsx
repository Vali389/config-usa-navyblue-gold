import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ArrowRight } from "lucide-react";
import heroIndustries from "@/assets/hero-industries.jpg";
import { industries } from "@/data/industries";

export const Route = createFileRoute("/industries/")({
  head: () => ({ meta: [{ title: "Industries — ConfigUSA" }, { name: "description", content: "Deep expertise across Healthcare, Financial Services, Government, Manufacturing, Retail, and Technology." }] }),
  component: Industries,
});

function Industries() {
  return (
    <>
      <PageHero bgImage={heroIndustries} eyebrow="Industries" title="Deep Expertise Across the Sectors You Serve" subtitle="Specialized knowledge and proven delivery for industries driving digital transformation." />
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((it) => (
            <Link 
              to="/industries/$slug" 
              params={{ slug: it.slug }} 
              key={it.slug} 
              className="group relative overflow-hidden p-8 rounded-2xl bg-card border border-border hover:border-[color:var(--gold)]/80 hover:-translate-y-2 hover:shadow-elegant transition-all duration-500 cursor-pointer flex flex-col justify-between min-h-[300px]"
            >
              {/* Dynamic navy background gradient overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[oklch(0.18_0.07_265)] to-[oklch(0.24_0.09_265)]" />
              {/* Glowing gold halo orb */}
              <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: "radial-gradient(circle, oklch(0.74 0.14 82 / 0.25), transparent 70%)" }} />
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  {/* Icon container with shadow and scale effect */}
                  <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center mb-6 shadow-gold group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(201,162,76,0.6)] transition-all duration-500">
                    <it.icon className="w-7 h-7 text-navy" />
                  </div>
                  <h3 className="text-2xl font-bold text-navy group-hover:text-[color:var(--gold-light)] mb-3 transition-colors duration-300">
                    {it.title}
                  </h3>
                  <p className="text-muted-foreground group-hover:text-white/80 text-sm leading-relaxed transition-colors duration-300">
                    {it.desc}
                  </p>
                </div>
                
                <div className="mt-8 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2 text-xs font-semibold text-navy group-hover:text-[color:var(--gold)] transition-colors duration-300">
                    <span>Explore Sector</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
                  </div>
                  <div className="w-8 h-px bg-[color:var(--gold)] group-hover:w-16 transition-all duration-500" />
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-16">
          <Link to="/contact" className="inline-flex items-center gap-3 gradient-gold text-navy px-8 py-4 rounded-full font-semibold shadow-gold hover:-translate-y-0.5 transition-all">
            Discuss Your Industry <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}