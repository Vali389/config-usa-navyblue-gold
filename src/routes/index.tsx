import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight, Brain, Code2, Cloud, Building2, Users, Layers,
  CheckCircle2, Sparkles, Globe2, ShieldCheck, Zap, Award, Search,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { services as servicesData } from "@/data/services";
import { industries as industriesData } from "@/data/industries";
import heroCity from "@/assets/hero-city.jpg";
import whoWeAre from "@/assets/who-we-are.jpg";
import aiBg from "@/assets/ai-advantage.jpg";
import svcAi from "@/assets/svc-ai.jpg";
import svcEng from "@/assets/svc-engineering.jpg";
import svcCloud from "@/assets/svc-cloud.jpg";
import svcEnt from "@/assets/svc-enterprise.jpg";
import svcWork from "@/assets/svc-workforce.jpg";
import svcManaged from "@/assets/svc-managed.jpg";
import ctaBg from "@/assets/cta-bg.jpg";
import storyTech from "@/assets/story-tech.jpg";
import storyCloud from "@/assets/story-cloud.jpg";
import storyHealth from "@/assets/story-health.jpg";
import globalDeliveryBg from "@/assets/global-delivery-bg.png";
import whyUsBg from "@/assets/why-us-bg.png";

export const Route = createFileRoute("/")({
  component: Index,
});

const stats = [
  { value: "10K+", label: "Professionals Placed" },
  { value: "500+", label: "Happy Clients" },
  { value: "15+", label: "Industries Served" },
  { value: "95%", label: "Client Retention" },
  { value: "48h", label: "Avg. Delivery" },
];

const clientBrands = [
  { name: "MICROSOFT", type: "Cloud Solutions" },
  { name: "ORACLE", type: "Database Systems" },
  { name: "AWS", type: "Cloud Infrastructure" },
  { name: "SALESFORCE", type: "CRM Systems" },
  { name: "SAP", type: "ERP Platforms" },
  { name: "IBM", type: "Cognitive Computing" },
  { name: "CISCO", type: "Network Security" },
  { name: "ACCENTURE", type: "Global Integration" },
  { name: "DELOITTE", type: "Enterprise Strategy" },
  { name: "SIEMENS", type: "Industrial Automation" }
];

const industries = ["Healthcare", "Financial Services", "Government", "Manufacturing", "Retail", "Technology"];

const services = servicesData;

const journey = [
  { step: "01", title: "Discovery Call", desc: "We start by understanding your goals, tech stack, timeline, and team culture — not just a job description." },
  { step: "02", title: "Talent Match", desc: "Our specialists source and rigorously vet candidates matched to your exact technical and cultural needs." },
  { step: "03", title: "Rapid Onboarding", desc: "Selected talent is onboarded fast and productive from day one — onshore, offshore, or blended." },
  { step: "04", title: "Delivery & Support", desc: "Dedicated teams deliver with ongoing communication, quality checks, and full accountability." },
  { step: "05", title: "Long-Term Partnership", desc: "We scale with you — growing teams and evolving support as your business and priorities grow." },
];

const engagement = [
  { n: "01", icon: Users, title: "Contract Staffing", desc: "Skilled professionals deployed on flexible contract terms—scale your teams up or down as project demands shift." },
  { n: "02", icon: Zap, title: "Contract-to-Hire", desc: "Evaluate talent on live work before converting to permanent roles, dramatically reducing hiring risk." },
  { n: "03", icon: Award, title: "Direct Placement", desc: "Permanent hires sourced, screened, and matched to your culture and long-term technical needs." },
  { n: "04", icon: Layers, title: "Managed Delivery", desc: "Dedicated onshore & offshore squads that own outcomes end-to-end, from build to ongoing support." },
];

const whyUs = [
  { icon: Award, t: "Enterprise Delivery", d: "Enterprise-focused delivery discipline across every engagement." },
  { icon: Globe2, t: "Global Recruiting", d: "World-class recruiting capabilities and reach." },
  { icon: Users, t: "Expert Specialists", d: "Experienced technology specialists across every domain." },
  { icon: Zap, t: "Flexible Models", d: "Flexible engagement models built around your outcomes." },
  { icon: ShieldCheck, t: "Quality Hiring", d: "Rigorous, quality-driven hiring processes." },
  { icon: CheckCircle2, t: "Clear Communication", d: "Strong communication and full accountability." },
  { icon: Sparkles, t: "Long-Term Partners", d: "Long-term client relationships built on trust." },
];

const industriesDetail = industriesData;

const stories = [
  { tag: "Technology", img: storyTech, metric: "38 hires in 41 days", title: "Rapid IT Team Expansion", desc: "A client needed 40 software engineers within 45 days. With a dedicated recruitment pod, AI-driven sourcing, and weekend interview drives, we delivered 38 successful hires in just 41 days." },
  { tag: "Cloud", img: storyCloud, metric: "100% roles closed", title: "Cloud Transformation Hiring", desc: "For an urgent AWS migration, our specialized cloud recruiters closed 100% of the open positions within three weeks — keeping the project firmly on schedule." },
  { tag: "Healthcare", img: storyHealth, metric: "60% faster hiring", title: "Healthcare Digital Transformation", desc: "Sourcing niche healthcare technology professionals, we reduced the client's hiring cycle by 60% while maintaining rigorous screening and quality standards." },
];

const insights = [
  { tag: "AI", date: "Jan 12, 2026", title: "The Future of AI in the Enterprise" },
  { tag: "Cloud", date: "Dec 04, 2025", title: "Cloud Modernization: A Practical Roadmap" },
  { tag: "Workforce", date: "Nov 20, 2025", title: "Workforce Strategies for a Changing Market" },
];

const testimonials = [
  { q: "ConfigUSA consistently delivers quality candidates faster than expected. Their professionalism and responsiveness have made them a trusted hiring partner.", n: "HR Director", r: "Global Technology Company" },
  { q: "ConfigUSA transformed our entire tech backbone. Their consultants integrated seamlessly and delivered measurable outcomes within the first quarter.", n: "Sarah Mitchell", r: "CTO, FinLedger" },
  { q: "The staffing quality is unmatched. Every candidate we've hired through ConfigUSA has stayed and grown with us.", n: "Rajiv Menon", r: "VP Engineering, HealthPulse" },
  { q: "Their AI-powered assessments cut our hiring time in half while raising the bar on quality. Truly a strategic partner.", n: "Emily Zhang", r: "Head of HR, RetailNova" },
  { q: "From SAP rollout to custom software builds, ConfigUSA has been our go-to for anything complex. Premium service, always.", n: "Marcus Reid", r: "COO, LogiChain" },
  { q: "Reliable, responsive, and deeply technical. ConfigUSA feels like an extension of our own team.", n: "Aisha Patel", r: "Director of Digital, Astra Bank" },
];

function Index() {
  return (
    <div className="overflow-x-hidden">
      {/* HERO with zoom in/out */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-navy">
        <div className="absolute inset-0">
          <img
            src={heroCity}
            alt="Skyline of modern digital enterprises"
            className="w-full h-full object-cover animate-hero-zoom"
          />
          <div className="absolute inset-0 gradient-hero" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 30%, oklch(0.74 0.14 82 / 0.25), transparent 40%), radial-gradient(circle at 80% 70%, oklch(0.24 0.09 265 / 0.4), transparent 50%)",
            }}
          />
          {/* Conic-gradient spinning light play (similar to nisbath/page-hero style) */}
          <div className="absolute -top-[30%] -right-[15%] w-[800px] h-[800px] pointer-events-none animate-spin-slow opacity-60"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, oklch(0.86 0.10 88 / 0.3) 20deg, transparent 60deg, transparent 180deg, oklch(0.74 0.14 82 / 0.22) 200deg, transparent 240deg, transparent 360deg)",
              filter: "blur(40px)",
              borderRadius: "9999px",
            }}
          />
          {/* Twinkling Gold Stars */}
          <div className="absolute top-[25%] left-[8%] w-4 h-4 text-[color:var(--gold)] opacity-40 animate-pulse pointer-events-none">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
            </svg>
          </div>
          <div className="absolute top-[40%] right-[12%] w-3.5 h-3.5 text-[color:var(--gold)] opacity-65 animate-pulse pointer-events-none" style={{ animationDelay: "0.8s" }}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
            </svg>
          </div>
          <div className="absolute bottom-[20%] left-[20%] w-3 h-3 text-[color:var(--gold)] opacity-50 animate-pulse pointer-events-none" style={{ animationDelay: "1.5s" }}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 pt-32 pb-24 w-full">
          <div className="max-w-4xl animate-fade-up">
            <p className="text-[color:var(--gold)] text-xs md:text-sm font-semibold tracking-[0.35em] uppercase mb-6 flex items-center gap-3">
              <span className="w-10 h-px bg-[color:var(--gold)]" />
              Technology · Talent · Transformation
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-semibold leading-[1.05] mb-8">
              Building the Workforce Behind{" "}
              <span className="italic text-gradient-gold">Tomorrow's</span> Digital Enterprises
            </h1>
            <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-3xl mb-10">
              ConfigUSA empowers organizations with AI, Digital Engineering, Cloud, Enterprise Applications, and Technology Workforce Solutions—helping businesses innovate faster, scale smarter, and stay ahead in a rapidly changing world.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-3 gradient-gold text-navy px-8 py-4 rounded-full font-semibold shadow-gold hover:-translate-y-1 hover:shadow-elegant transition-all"
              >
                Talk to an Expert
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 border border-[color:var(--gold)]/60 text-white px-8 py-4 rounded-full font-semibold hover:bg-[color:var(--gold)]/10 transition-all"
              >
                Request Technology Talent
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar — dedicated section, no cutoff */}
      <section className="relative -mt-14 z-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 rounded-2xl bg-[oklch(0.14_0.06_265)] border border-[color:var(--gold)]/30 shadow-elegant divide-x divide-[color:var(--gold)]/15 overflow-hidden">
            {stats.map((s) => (
              <div key={s.label} className="p-7 text-center">
                <div className="text-3xl md:text-4xl font-semibold text-[color:var(--gold)]" style={{ fontFamily: "var(--font-display)" }}>{s.value}</div>
                <div className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-white/70 mt-2">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="py-28 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="overflow-hidden rounded-2xl shadow-elegant w-full h-[560px]">
              <img
                src={whoWeAre}
                alt="ConfigUSA technology professionals"
                className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Top-left Client Retention glass badge */}
            <div className="absolute -top-6 -left-6 bg-white/90 backdrop-blur-md border border-[color:var(--gold)]/40 rounded-2xl p-4 shadow-elegant hidden md:flex items-center gap-3 animate-fade-up">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </div>
              <div>
                <div className="text-sm font-bold text-navy">95% Retention</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">Client Success</div>
              </div>
            </div>
            {/* Bottom-right Trust/Experience Card */}
            <div className="absolute -bottom-6 -right-6 w-48 bg-navy border border-[color:var(--gold)]/30 rounded-2xl p-5 shadow-elegant hidden md:block hover:border-[color:var(--gold)] hover:scale-105 transition-all duration-500">
              <div className="text-4xl font-bold text-[color:var(--gold)] font-display flex items-baseline gap-1">
                15+
                <span className="text-xs text-[color:var(--gold-light)] font-sans font-medium uppercase tracking-wider">Years</span>
              </div>
              <div className="text-xs text-white/90 font-medium mt-2 leading-relaxed">
                Trusted partner delivering elite enterprise solutions.
              </div>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="More Than a Staffing Company. A Technology Growth Partner."
            />
            <p className="text-muted-foreground text-lg leading-relaxed mb-5">
              Technology transformation depends on people. At ConfigUSA, we connect organizations with exceptional technology professionals and specialized delivery teams who help turn strategic initiatives into measurable business results.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Whether expanding engineering teams, implementing enterprise platforms, modernizing applications, or launching AI initiatives, we deliver the expertise organizations need to move forward with confidence.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-navy font-semibold border-b-2 border-[color:var(--gold)] pb-1 hover:gap-4 transition-all"
            >
              More About ConfigUSA <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-28 bg-[color:var(--muted)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="End-to-End Capabilities That Drive Outcomes"
            subtitle="From AI to enterprise platforms and world-class talent, we help organizations achieve their most important technology goals."
            center
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s) => (
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                key={s.title}
                className="group relative overflow-hidden rounded-2xl bg-card shadow-elegant hover:-translate-y-2 transition-all duration-500"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--navy-deep)] via-transparent" />
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-xl gradient-gold flex items-center justify-center shadow-gold">
                    <s.icon className="w-6 h-6 text-navy" />
                  </div>
                </div>
                <div className="p-7">
                  <p className="text-[10px] font-semibold tracking-widest uppercase text-[color:var(--gold)] mb-2">
                    {s.tag}
                  </p>
                  <h3 className="text-xl font-semibold text-navy mb-3">{s.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{s.desc}</p>
                  <span className="inline-flex items-center gap-2 text-navy font-semibold text-sm group-hover:gap-3 transition-all">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="py-28 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 20%, oklch(0.74 0.14 82 / 0.5), transparent 50%)" }} />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="How We Partner"
            title="Your Journey With ConfigUSA"
            subtitle="From first conversation to long-term partnership — here's how we help you move forward with confidence."
            center
            light
          />
          <div className="relative max-w-4xl mx-auto mt-16 pl-2 md:pl-6">
            {/* Vertical timeline line */}
            <div className="absolute left-[33px] md:left-[37px] top-6 bottom-6 w-0.5 bg-[color:var(--gold)]/20 z-0" />
            
            <div className="space-y-8 relative z-10">
              {journey.map((j, idx) => {
                const StepIcon = [Search, Users, Zap, Layers, Sparkles][idx];
                return (
                  <div key={j.step} className="flex gap-6 md:gap-10 items-start group">
                    {/* Circle Container on the left */}
                    <div className="relative flex items-center justify-center w-[66px] h-[66px] md:w-[74px] md:h-[74px] rounded-full bg-navy border border-[color:var(--gold)]/20 group-hover:border-[color:var(--gold)]/50 transition-all duration-300 shrink-0 z-10">
                      {/* Double gold outer ring effect */}
                      <div className="absolute inset-0 rounded-full border-4 border-[color:var(--gold)]/5 group-hover:border-[color:var(--gold)]/10 scale-110 transition-all duration-300" />
                      
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-full gradient-gold flex items-center justify-center text-navy font-bold shadow-gold group-hover:scale-105 transition-transform duration-300">
                        <StepIcon className="w-5 h-5 md:w-6 md:h-6 text-navy" />
                      </div>
                    </div>

                    {/* Card container on the right */}
                    <div className="flex-1">
                      <div className="p-6 md:p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[color:var(--gold)]/30 hover:bg-white/[0.04] transition-all duration-300 shadow-elegant relative overflow-hidden">
                        {/* Shimmer overlay */}
                        <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: "radial-gradient(circle, oklch(0.74 0.14 82 / 0.15), transparent 70%)" }} />
                        
                        <span className="text-[10px] font-mono tracking-widest text-[color:var(--gold)] uppercase block mb-1">Step {j.step}</span>
                        <h3 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-[color:var(--gold-light)] transition-colors duration-300">
                          {j.title}
                        </h3>
                        <p className="text-white/70 text-xs md:text-sm leading-relaxed">
                          {j.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="py-28 bg-navy border-y border-[color:var(--gold)]/10 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 70% 30%, oklch(0.74 0.14 82 / 0.25), transparent 50%)" }} />
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
          <SectionHeading
            eyebrow="Engagement Models"
            title="Flexible Ways to Work With Us"
            subtitle="From a single specialist to a fully managed delivery team, choose the engagement that fits your goals and timeline."
            center
            light
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {engagement.map((e) => (
              <div key={e.n} className="group relative overflow-hidden p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[color:var(--gold)]/40 hover:-translate-y-2 hover:shadow-elegant transition-all duration-500 flex flex-col justify-between min-h-[300px]">
                {/* Dynamic navy background overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[oklch(0.18_0.07_265)] to-[oklch(0.24_0.09_265)]/70 pointer-events-none" />
                {/* Glowing gold halo orb */}
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: "radial-gradient(circle, oklch(0.74 0.14 82 / 0.25), transparent 70%)" }} />
                
                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-[color:var(--gold)]/20 shadow-sm group-hover:gradient-gold group-hover:text-navy transition-all duration-500 shrink-0">
                        <e.icon className="w-5 h-5 text-[color:var(--gold)] group-hover:text-navy" />
                      </div>
                      <div className="text-4xl font-extrabold text-[color:var(--gold)]/10 group-hover:text-[color:var(--gold)] transition-colors duration-500 select-none font-display">{e.n}</div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 transition-colors duration-300">{e.title}</h3>
                    <p className="text-white/70 text-xs md:text-sm leading-relaxed transition-colors duration-300">{e.desc}</p>
                  </div>
                  <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[color:var(--gold)] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    <span>Explore Model</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="relative py-28 overflow-hidden bg-navy">
        <div className="absolute inset-0">
          <img src={whyUsBg} alt="" className="w-full h-full object-cover opacity-15 animate-hero-zoom" />
          <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.14_0.06_265)] via-[oklch(0.14_0.06_265)/85%] to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-2 gap-16 z-10">
          <div>
            <SectionHeading
              eyebrow="Why ConfigUSA"
              title="Delivering Business Value Beyond Talent"
              subtitle="Instead of simply supplying professionals, we become an extension of your organization—bringing expertise, responsiveness, and a commitment to your long-term success."
              light
            />
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-[color:var(--gold-light)] font-semibold border-b-2 border-[color:var(--gold)] pb-1 hover:gap-4 transition-all"
            >
              Discover Our Approach <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {whyUs.map((w) => (
              <div key={w.t} className="group relative flex gap-4 p-6 bg-white/[0.03] backdrop-blur-sm rounded-2xl border border-white/10 hover:border-[color:var(--gold)]/80 hover:-translate-y-1 hover:shadow-elegant transition-all duration-500 overflow-hidden">
                <div className="absolute top-0 left-0 h-full w-1 gradient-gold scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-500" />
                <div className="w-11 h-11 rounded-xl gradient-gold flex items-center justify-center shrink-0 shadow-gold group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                  <w.icon className="w-5 h-5 text-navy" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1 group-hover:text-[color:var(--gold-light)] transition-colors">{w.t}</h4>
                  <p className="text-xs text-white/70 leading-relaxed">{w.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-28 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Industries"
            title="Deep Expertise Across the Sectors You Serve"
            subtitle="We bring specialized knowledge and proven delivery to the industries driving digital transformation."
            center
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industriesDetail.map((it) => (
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
          <div className="text-center mt-12">
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-navy font-semibold border-b-2 border-[color:var(--gold)] pb-1 hover:gap-4 transition-all"
            >
              Explore All Industries <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* AI Advantage */}
      <section className="relative py-32 overflow-hidden bg-navy">
        <div className="absolute inset-0">
          <img src={aiBg} alt="" className="w-full h-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[color:var(--navy-deep)] via-[color:var(--navy-deep)]/70 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <SectionHeading
              eyebrow="The AI Advantage"
              title="Helping Organizations Succeed in the AI Era"
              subtitle="Artificial Intelligence is changing every industry. ConfigUSA helps organizations build AI-ready teams by providing expertise across strategy, engineering, data, governance, and implementation."
              light
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-3 gradient-gold text-navy px-8 py-4 rounded-full font-semibold shadow-gold hover:-translate-y-0.5 transition-all"
            >
              Build Your AI Team <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="mt-10 flex flex-wrap gap-3">
              {["Generative AI", "AI Agents", "Machine Learning", "Data Platforms", "MLOps", "Responsible AI", "AI Integration"].map((t) => (
                <span key={t} className="px-4 py-2 rounded-full border border-[color:var(--gold)]/50 text-[color:var(--gold-light)] text-xs tracking-wide">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Success stories */}
      <section className="py-28 bg-[color:var(--muted)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Success Stories"
            title="Real Outcomes for Real Organizations"
            subtitle="Business results delivered through the right technology talent, at the right time."
            center
          />
          <div className="grid md:grid-cols-3 gap-8">
            {stories.map((st) => (
              <article key={st.title} className="group rounded-2xl overflow-hidden bg-card shadow-elegant hover:-translate-y-2 hover:shadow-gold transition-all duration-500">
                <div className="h-60 relative overflow-hidden">
                  <img src={st.img} alt={st.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--navy-deep)] via-[color:var(--navy-deep)]/40 to-transparent" />
                  <div className="absolute top-5 left-5 px-3 py-1 rounded-full bg-[color:var(--gold)] text-navy text-[10px] font-bold tracking-[0.2em] uppercase">{st.tag}</div>
                  <div className="absolute bottom-5 left-6 right-6 flex items-center gap-3 text-white">
                    <Sparkles className="w-4 h-4 text-[color:var(--gold)]" />
                    <span className="text-sm font-semibold tracking-wide">{st.metric}</span>
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="text-xl font-semibold text-navy mb-3 group-hover:text-[color:var(--gold)] transition-colors" style={{ fontFamily: "var(--font-display)" }}>{st.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">{st.desc}</p>
                  <span className="inline-flex items-center gap-2 text-navy font-semibold text-sm border-b-2 border-[color:var(--gold)] pb-0.5 group-hover:gap-3 transition-all">
                    Read the story <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Global delivery */}
      <section className="relative py-28 overflow-hidden bg-navy">
        <div className="absolute inset-0">
          <img src={globalDeliveryBg} alt="" className="w-full h-full object-cover opacity-20 animate-hero-zoom" />
          <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.14_0.06_265)/90%] via-[oklch(0.14_0.06_265)/80%] to-[oklch(0.14_0.06_265)/95%]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
          <SectionHeading
            eyebrow="Global Delivery"
            title="A Delivery Model That Spans Onshore & Offshore"
            subtitle="Talent and delivery capabilities across North America and India—pairing local partnership with global scale and round-the-clock momentum on your most important initiatives."
            center
            light
          />
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { r: "North America", t: "Client Partnership & Onshore Delivery", items: ["Account management & consulting", "Onshore technology talent", "Time-zone-aligned, rapid support"] },
              { r: "India", t: "Global Delivery & Engineering Center", items: ["Offshore delivery pods", "Round-the-clock engineering & support", "Cost-efficient scale"] },
            ].map((g) => (
              <div key={g.r} className="group relative p-10 rounded-2xl bg-white/[0.03] backdrop-blur-md border border-white/10 hover:border-[color:var(--gold)]/80 hover:-translate-y-1 hover:shadow-elegant transition-all duration-500 overflow-hidden">
                <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: "radial-gradient(circle, oklch(0.74 0.14 82 / 0.15), transparent 70%)" }} />
                <p className="text-[color:var(--gold-light)] text-xs tracking-[0.25em] uppercase mb-3 font-semibold">{g.r}</p>
                <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-[color:var(--gold)] transition-colors duration-300">{g.t}</h3>
                <ul className="space-y-4">
                  {g.items.map((i) => (
                    <li key={i} className="flex gap-3 text-white/80 group-hover:text-white transition-colors duration-300">
                      <CheckCircle2 className="w-5 h-5 text-[color:var(--gold)] shrink-0 mt-0.5" />
                      <span className="text-sm md:text-base">{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="py-28 bg-background">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="Insights"
            title="Ideas Shaping the Future of Technology"
            subtitle="Perspectives on AI, digital transformation, workforce strategy, and technology leadership."
            center
          />
          <div className="grid md:grid-cols-3 gap-8">
            {insights.map((p) => (
              <Link to="/resources" key={p.title} className="group relative overflow-hidden rounded-2xl border border-border hover:border-[color:var(--gold)] hover:-translate-y-2 hover:shadow-elegant transition-all duration-500 bg-card">
                <div className="relative h-40 overflow-hidden">
                  <div className="absolute inset-0 gradient-navy" />
                  <div className="absolute inset-0 opacity-80" style={{ background: "radial-gradient(circle at 30% 40%, oklch(0.74 0.14 82 / 0.55), transparent 60%), radial-gradient(circle at 80% 70%, oklch(0.86 0.10 88 / 0.35), transparent 55%)" }} />
                  <div className="absolute inset-0 flex items-end p-6">
                    <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-navy bg-[color:var(--gold)] px-3 py-1.5 rounded-full">{p.tag}</span>
                  </div>
                  <div className="absolute top-5 right-6 text-white/70 text-xs font-medium tracking-wider">{p.date}</div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-semibold text-navy group-hover:text-[color:var(--gold)] transition-colors mb-4 leading-snug">{p.title}</h3>
                  <span className="inline-flex items-center gap-2 text-navy font-semibold text-sm border-b-2 border-[color:var(--gold)] pb-1 group-hover:gap-4 transition-all">
                    Read insight <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28 bg-navy relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow="What Our Clients Say"
            title="Trusted by Leaders Across Industries"
            subtitle="See what our clients say about working with ConfigUSA."
            center
            light
          />
          <div className="relative overflow-hidden py-4 -mx-6 lg:-mx-8">
            <div className="flex animate-marquee whitespace-nowrap gap-6 hover:[animation-play-state:paused]">
              {[...testimonials, ...testimonials, ...testimonials].map((t, idx) => (
                <blockquote 
                  key={idx} 
                  className="w-[380px] md:w-[450px] inline-block whitespace-normal shrink-0 p-8 rounded-2xl bg-white/[0.02] border border-[color:var(--gold)]/15 hover:border-[color:var(--gold)]/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="text-[color:var(--gold)] text-4xl leading-none mb-2 font-display">"</div>
                  <p className="text-white/85 mb-6 leading-relaxed text-xs md:text-sm h-[72px] overflow-hidden line-clamp-3">{t.q}</p>
                  <footer className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center text-navy font-semibold shrink-0">{t.n[0]}</div>
                    <div className="text-left">
                      <div className="text-white font-semibold text-sm">{t.n}</div>
                      <div className="text-white/60 text-xs">{t.r}</div>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 overflow-hidden group">
        <div className="absolute inset-0">
          <img 
            src={ctaBg} 
            alt="" 
            className="w-full h-full object-cover animate-hero-zoom transition-transform duration-[2000ms] group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-[oklch(0.14_0.06_265/0.82)]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <p className="text-[color:var(--gold)] text-xs md:text-sm font-semibold tracking-[0.35em] uppercase mb-6">Get Started</p>
          <h2 className="text-white text-4xl md:text-6xl font-semibold leading-tight mb-6">
            Let's Build the <span className="italic text-[color:var(--gold-light)]">Future</span> Together
          </h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Whether you're scaling engineering teams, implementing enterprise platforms, or advancing your AI strategy, ConfigUSA is ready to help.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 gradient-gold text-navy px-8 py-4 rounded-full font-semibold shadow-gold hover:-translate-y-1 transition-all"
            >
              Talk to an Expert <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/careers"
              className="inline-flex items-center gap-3 border border-[color:var(--gold)]/60 text-white px-8 py-4 rounded-full font-semibold hover:bg-[color:var(--gold)]/10 transition-all"
            >
              Explore Careers
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
