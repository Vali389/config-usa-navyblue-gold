import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getService, services, type Service } from "@/data/services";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.service.title} — ConfigUSA` },
          { name: "description", content: loaderData.service.desc },
          { property: "og:title", content: `${loaderData.service.title} — ConfigUSA` },
          { property: "og:description", content: loaderData.service.desc },
        ]
      : [{ title: "Service — ConfigUSA" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <p className="text-[color:var(--gold)] uppercase tracking-widest text-xs mb-3">Not found</p>
        <h1 className="text-3xl text-navy font-semibold mb-4">Service not available</h1>
        <Link to="/services" className="text-navy border-b-2 border-[color:var(--gold)] pb-1">Back to Services</Link>
      </div>
    </div>
  ),
  errorComponent: () => <div className="p-20 text-center text-navy">Something went wrong.</div>,
  component: ServiceDetail,
});

function ServiceDetail() {
  const { service: s } = Route.useLoaderData() as { service: Service };
  const Icon = s.icon;
  const related = services.filter((x) => x.slug !== s.slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={s.tag} title={s.title} subtitle={s.desc} bgImage={s.img} />
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-3 gap-14">
          <div className="lg:col-span-2">
            <p className="text-[color:var(--gold)] text-xs font-semibold tracking-[0.3em] uppercase mb-4">Overview</p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">{s.overview}</p>
            <h2 className="text-3xl font-semibold text-navy mb-6">What we offer</h2>
            <div className="grid sm:grid-cols-2 gap-5 mb-14">
              {s.offerings.map((o) => (
                <div key={o.title} className="p-6 rounded-2xl bg-card border border-border hover:border-[color:var(--gold)] hover:shadow-elegant transition-all">
                  <h3 className="text-lg font-semibold text-navy mb-2">{o.title}</h3>
                  <p className="text-sm text-muted-foreground">{o.desc}</p>
                </div>
              ))}
            </div>
            <h2 className="text-3xl font-semibold text-navy mb-6">Business benefits</h2>
            <ul className="grid sm:grid-cols-2 gap-3 mb-14">
              {s.benefits.map((b) => (
                <li key={b} className="flex gap-3 items-start text-navy">
                  <CheckCircle2 className="w-5 h-5 text-[color:var(--gold)] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <h2 className="text-3xl font-semibold text-navy mb-6">Use cases</h2>
            <div className="flex flex-wrap gap-3">
              {s.useCases.map((u) => (
                <span key={u} className="px-4 py-2 rounded-full border border-[color:var(--gold)]/50 text-navy text-sm">{u}</span>
              ))}
            </div>
          </div>
          <aside className="lg:sticky lg:top-28 self-start">
            <div className="p-8 rounded-2xl gradient-navy text-white shadow-elegant">
              <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center shadow-gold mb-5">
                <Icon className="w-7 h-7 text-navy" />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Talk to a {s.title} specialist</h3>
              <p className="text-white/75 text-sm mb-6">Get a tailored plan for your goals, timeline, and team model.</p>
              <Link to="/contact" className="inline-flex items-center gap-2 gradient-gold text-navy px-6 py-3 rounded-full font-semibold shadow-gold hover:-translate-y-0.5 transition-all">
                Book a call <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
      <section className="py-24 bg-navy border-t border-[color:var(--gold)]/10 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 80% 80%, oklch(0.74 0.14 82 / 0.3), transparent 60%)" }} />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <p className="text-[color:var(--gold)] text-xs font-semibold tracking-[0.3em] uppercase mb-4 text-center">Continue Exploring</p>
          <h2 className="text-3xl font-semibold text-white mb-12 text-center">Explore other services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {related.map((r) => {
              const SvcIcon = r.icon;
              return (
                <Link 
                  key={r.slug} 
                  to="/services/$slug" 
                  params={{ slug: r.slug }} 
                  className="group relative overflow-hidden p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[color:var(--gold)]/40 hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between min-h-[200px]"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[oklch(0.18_0.07_265)] to-[oklch(0.24_0.09_265)]" />
                  <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: "radial-gradient(circle, oklch(0.74 0.14 82 / 0.15), transparent 70%)" }} />
                  
                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] tracking-[0.25em] uppercase text-[color:var(--gold-light)] font-mono">{r.tag}</span>
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[color:var(--gold)] group-hover:bg-[color:var(--gold)] group-hover:text-navy transition-all duration-300">
                          <SvcIcon className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-[color:var(--gold-light)] transition-colors mb-2">{r.title}</h3>
                      <p className="text-white/60 text-xs md:text-sm leading-relaxed">{r.desc}</p>
                    </div>
                    <div className="flex items-center gap-2 text-[color:var(--gold)] text-xs font-semibold mt-6 group-hover:translate-x-1 transition-transform">
                      Explore Service <ArrowRight className="w-3.5 h-3.5" />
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