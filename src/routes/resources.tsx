import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ArrowRight } from "lucide-react";
import heroResources from "@/assets/hero-resources.jpg";

export const Route = createFileRoute("/resources")({
  head: () => ({ meta: [{ title: "Resources & Insights — ConfigUSA" }, { name: "description", content: "Perspectives on AI, digital transformation, workforce strategy, and technology leadership." }] }),
  component: Resources,
});

const posts = [
  { tag: "AI", date: "Jan 12, 2026", title: "The Future of AI in the Enterprise", excerpt: "How organizations should prepare talent, data, and governance for the AI era." },
  { tag: "Cloud", date: "Dec 04, 2025", title: "Cloud Modernization: A Practical Roadmap", excerpt: "A pragmatic path from lift-and-shift to modernized, cloud-native platforms." },
  { tag: "Workforce", date: "Nov 20, 2025", title: "Workforce Strategies for a Changing Market", excerpt: "Adapting hiring, engagement, and retention for the next chapter of tech." },
  { tag: "Data", date: "Oct 15, 2025", title: "Building Trustworthy Data Platforms", excerpt: "Foundations of a data platform that supports AI at scale." },
  { tag: "Leadership", date: "Sep 08, 2025", title: "The CTO's Guide to Delivery Partners", excerpt: "How to select and structure high-signal delivery partnerships." },
  { tag: "Automation", date: "Aug 22, 2025", title: "Automation vs Intelligence: Where to Start", excerpt: "Distinguishing tactical automation from AI-driven business outcomes." },
];

function Resources() {
  return (
    <>
      <PageHero bgImage={heroResources} eyebrow="Insights" title="Ideas Shaping the Future of Technology" subtitle="Perspectives on AI, digital transformation, workforce strategy, and technology leadership." />
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((p) => (
            <article key={p.title} className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-[color:var(--gold)] hover:-translate-y-2 hover:shadow-elegant transition-all duration-500">
              <div className="relative h-44 overflow-hidden">
                <div className="absolute inset-0 gradient-navy" />
                <div
                  className="absolute inset-0 opacity-70"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 40%, oklch(0.74 0.14 82 / 0.55), transparent 60%), radial-gradient(circle at 80% 70%, oklch(0.86 0.10 88 / 0.35), transparent 55%)",
                  }}
                />
                <div className="absolute inset-0 flex items-end p-6">
                  <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-navy bg-[color:var(--gold)] px-3 py-1.5 rounded-full">
                    {p.tag}
                  </span>
                </div>
                <div className="absolute top-6 right-6 text-white/70 text-xs font-medium tracking-wider">
                  {p.date}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-xl font-semibold text-navy group-hover:text-[color:var(--gold)] transition-colors mb-3 leading-snug">{p.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{p.excerpt}</p>
                <Link to="/contact" className="inline-flex items-center gap-2 text-navy font-semibold text-sm border-b-2 border-[color:var(--gold)] pb-1 group-hover:gap-4 transition-all">
                  Read insight <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}