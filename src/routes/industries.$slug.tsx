import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getIndustry, industries, type Industry } from "@/data/industries";
import heroIndustries from "@/assets/hero-industries.jpg";
import storyHealth from "@/assets/story-health.jpg";
import heroCity from "@/assets/hero-city.jpg";
import pageHeroBg from "@/assets/page-hero-bg.jpg";
import heroCareers from "@/assets/hero-careers.jpg";
import storyCloud from "@/assets/story-cloud.jpg";
import storyTech from "@/assets/story-tech.jpg";

const industryImages: Record<string, string> = {
  healthcare: storyHealth,
  "financial-services": heroCity,
  government: pageHeroBg,
  manufacturing: heroCareers,
  retail: storyCloud,
  technology: storyTech,
};

export const Route = createFileRoute("/industries/$slug")({
  loader: ({ params }) => {
    const industry = getIndustry(params.slug);
    if (!industry) throw notFound();
    return { industry };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.industry.title} — Industries — ConfigUSA` },
          { name: "description", content: loaderData.industry.desc },
          { property: "og:title", content: `${loaderData.industry.title} — ConfigUSA` },
          { property: "og:description", content: loaderData.industry.desc },
        ]
      : [{ title: "Industry — ConfigUSA" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <p className="text-[color:var(--gold)] uppercase tracking-widest text-xs mb-3">Not found</p>
        <h1 className="text-3xl text-navy font-semibold mb-4">Industry not available</h1>
        <Link to="/industries" className="text-navy border-b-2 border-[color:var(--gold)] pb-1">Back to Industries</Link>
      </div>
    </div>
  ),
  errorComponent: () => <div className="p-20 text-center text-navy">Something went wrong.</div>,
  component: IndustryDetail,
});

function IndustryDetail() {
  const { industry: i } = Route.useLoaderData() as { industry: Industry };
  const Icon = i.icon;
  const related = industries.filter((x) => x.slug !== i.slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow="Industry" title={i.title} subtitle={i.desc} bgImage={industryImages[i.slug] ?? heroIndustries} />
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-3 gap-14">
          <div className="lg:col-span-2">
            <p className="text-[color:var(--gold)] text-xs font-semibold tracking-[0.3em] uppercase mb-4">Overview</p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-12">{i.overview}</p>
            <h2 className="text-3xl font-semibold text-navy mb-6">Industry challenges we solve</h2>
            <div className="grid sm:grid-cols-2 gap-5 mb-14">
              {i.challenges.map((c, idx) => (
                <div key={c} className="p-6 rounded-2xl bg-card border border-border hover:border-[color:var(--gold)]/80 hover:shadow-elegant transition-all flex gap-3">
                  <span className="text-[color:var(--gold)] font-bold text-lg leading-none mt-1">0{idx + 1}.</span>
                  <span className="text-sm text-muted-foreground leading-relaxed">{c}</span>
                </div>
              ))}
            </div>
            <h2 className="text-3xl font-semibold text-navy mb-6">How we help</h2>
            <div className="grid sm:grid-cols-2 gap-5 mb-14">
              {i.capabilities.map((c) => (
                <div key={c.title} className="p-6 rounded-2xl bg-card border border-border hover:border-[color:var(--gold)] hover:shadow-elegant transition-all">
                  <h3 className="text-lg font-semibold text-navy mb-2">{c.title}</h3>
                  <p className="text-sm text-muted-foreground">{c.desc}</p>
                </div>
              ))}
            </div>
            <h2 className="text-3xl font-semibold text-navy mb-6">Outcomes we deliver</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {i.outcomes.map((o) => (
                <li key={o} className="flex gap-3 items-start text-navy">
                  <CheckCircle2 className="w-5 h-5 text-[color:var(--gold)] shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:sticky lg:top-28 self-start">
            <div className="p-8 rounded-2xl gradient-navy text-white shadow-elegant">
              <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center shadow-gold mb-5">
                <Icon className="w-7 h-7 text-navy" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Partner with a {i.title} specialist</h3>
              <p className="text-white/75 text-sm mb-6">Get expert perspective on your priorities for this sector.</p>
              <Link to="/contact" className="inline-flex items-center gap-2 gradient-gold text-navy px-6 py-3 rounded-full font-semibold shadow-gold hover:-translate-y-0.5 transition-all">
                Talk to us <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="py-24 bg-navy border-t border-[color:var(--gold)]/10 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 80% 80%, oklch(0.74 0.14 82 / 0.3), transparent 60%)" }} />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <p className="text-[color:var(--gold)] text-xs font-semibold tracking-[0.3em] uppercase mb-4 text-center">Continue Exploring</p>
          <h2 className="text-3xl font-semibold text-white mb-12 text-center">Explore other industries</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((r) => {
              const IndIcon = r.icon;
              return (
                <Link 
                  key={r.slug} 
                  to="/industries/$slug" 
                  params={{ slug: r.slug }} 
                  className="group relative overflow-hidden p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[color:var(--gold)]/40 hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between min-h-[200px]"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[oklch(0.18_0.07_265)] to-[oklch(0.24_0.09_265)]" />
                  <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: "radial-gradient(circle, oklch(0.74 0.14 82 / 0.15), transparent 70%)" }} />
                  
                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] tracking-[0.25em] uppercase text-[color:var(--gold-light)] font-mono">Industry</span>
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[color:var(--gold)] group-hover:bg-[color:var(--gold)] group-hover:text-navy transition-all duration-300">
                          <IndIcon className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-[color:var(--gold-light)] transition-colors mb-2">{r.title}</h3>
                      <p className="text-white/60 text-xs md:text-sm leading-relaxed">{r.desc}</p>
                    </div>
                    <div className="flex items-center gap-2 text-[color:var(--gold)] text-xs font-semibold mt-6 group-hover:translate-x-1 transition-transform">
                      Explore Sector <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}