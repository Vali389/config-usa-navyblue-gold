import { Brain, Code2, Cloud, Building2, Users, Layers, type LucideIcon } from "lucide-react";
import svcAi from "@/assets/svc-ai.jpg";
import svcEng from "@/assets/svc-engineering.jpg";
import svcCloud from "@/assets/svc-cloud.jpg";
import svcEnt from "@/assets/svc-enterprise.jpg";
import svcWork from "@/assets/svc-workforce.jpg";
import svcManaged from "@/assets/svc-managed.jpg";

export type Service = {
  slug: string;
  icon: LucideIcon;
  img: string;
  title: string;
  tag: string;
  desc: string;
  overview: string;
  offerings: { title: string; desc: string }[];
  benefits: string[];
  useCases: string[];
};

export const services: Service[] = [
  {
    slug: "ai-intelligent-solutions",
    icon: Brain, img: svcAi,
    title: "AI & Intelligent Solutions",
    tag: "Generative AI & Automation",
    desc: "Helping organizations adopt Generative AI, intelligent automation, and AI-powered business solutions.",
    overview: "We help enterprises operationalize AI — from strategy and data readiness to deploying production-grade Generative AI agents, copilots, and ML platforms that drive measurable outcomes.",
    offerings: [
      { title: "Generative AI Strategy", desc: "Roadmaps, use-case discovery, ROI modeling, and responsible AI frameworks." },
      { title: "AI Agents & Copilots", desc: "Domain-specific copilots and multi-agent systems built on leading LLM stacks." },
      { title: "Machine Learning & Data", desc: "Feature stores, model training, and modern data platforms that fuel AI." },
      { title: "MLOps & Governance", desc: "Reliable deployment, monitoring, and responsible AI guardrails at scale." },
    ],
    benefits: ["Faster time-to-value on AI initiatives", "Trusted, governed AI aligned to policy", "Talent depth across LLMs, ML, and data", "Outcome-focused, measurable delivery"],
    useCases: ["Customer service copilots", "Document intelligence", "Predictive forecasting", "AI-augmented developer workflows"],
  },
  {
    slug: "digital-engineering",
    icon: Code2, img: svcEng,
    title: "Digital Engineering",
    tag: "Modern Apps & Platforms",
    desc: "Building modern applications, cloud-native platforms, APIs, and scalable digital experiences.",
    overview: "We design and engineer resilient, cloud-native software — from customer-facing digital products to internal platforms — combining product thinking, UX, and engineering excellence.",
    offerings: [
      { title: "Custom Application Development", desc: "Web, mobile, and SaaS products built for scale and reliability." },
      { title: "APIs & Microservices", desc: "Composable services, event-driven architectures, and clean domain boundaries." },
      { title: "Modernization & Re-platforming", desc: "Legacy modernization without disrupting the business." },
      { title: "UX-Led Product Engineering", desc: "Design and engineering in one flow, from prototype to production." },
    ],
    benefits: ["Ship faster with modern stacks", "Reduce technical debt sustainably", "Delight users with better UX", "Elastic scalability by design"],
    useCases: ["Digital product launches", "Customer portal modernization", "API-first platforms", "Legacy replatforming"],
  },
  {
    slug: "cloud-infrastructure",
    icon: Cloud, img: svcCloud,
    title: "Cloud & Infrastructure",
    tag: "Migration, DevOps & Platform",
    desc: "Cloud migration, modernization, DevOps, platform engineering, and operational excellence.",
    overview: "From assessment to steady-state operations, we help you land on AWS, Azure, or GCP with confidence — building internal platforms, DevOps pipelines, and cost discipline.",
    offerings: [
      { title: "Cloud Migration", desc: "Assessment, landing zones, and pragmatic migration waves." },
      { title: "DevOps & SRE", desc: "CI/CD, observability, reliability engineering, and incident response." },
      { title: "Platform Engineering", desc: "Internal developer platforms that accelerate every team." },
      { title: "FinOps & Observability", desc: "Cost, performance, and reliability visibility across your estate." },
    ],
    benefits: ["Faster, safer cloud adoption", "Lower unit cost of infrastructure", "Higher developer productivity", "Improved reliability and security posture"],
    useCases: ["Data-center exits", "Kubernetes platforms", "Multi-cloud governance", "Reliability & cost optimization"],
  },
  {
    slug: "enterprise-applications",
    icon: Building2, img: svcEnt,
    title: "Enterprise Applications",
    tag: "SAP, Oracle, Salesforce, Workday",
    desc: "Expertise across SAP, Oracle, Salesforce, Workday, and other enterprise platforms.",
    overview: "Our platform specialists implement, integrate, and evolve the enterprise systems that run your business — with an eye on adoption, data quality, and business outcomes.",
    offerings: [
      { title: "SAP S/4HANA", desc: "Implementations, rollouts, and continuous improvement." },
      { title: "Oracle Cloud", desc: "ERP, HCM, and EPM implementations and support." },
      { title: "Salesforce", desc: "Sales, Service, Marketing, and custom Salesforce solutions." },
      { title: "Workday", desc: "HCM, Financials, integrations, and reporting." },
    ],
    benefits: ["Faster platform time-to-value", "Adoption-first implementations", "Cross-platform integration expertise", "Ongoing evolution, not just go-live"],
    useCases: ["ERP transformations", "HCM modernization", "CRM rollouts", "Post-go-live optimization"],
  },
  {
    slug: "workforce-solutions",
    icon: Users, img: svcWork,
    title: "Technology Workforce Solutions",
    tag: "Contract, Permanent & Managed",
    desc: "Contract, permanent, project-based, and managed workforce solutions tailored to business needs.",
    overview: "We connect you with pre-vetted technology talent — across every skill, seniority, and engagement model — backed by a delivery-first mindset and disciplined recruiting.",
    offerings: [
      { title: "Contract Staffing", desc: "Skilled specialists on flexible terms as demand shifts." },
      { title: "Contract-to-Hire", desc: "De-risk hiring by evaluating talent on live work first." },
      { title: "Direct Placement", desc: "Permanent hires matched to culture and long-term goals." },
      { title: "Managed Teams", desc: "Fully managed squads that own outcomes end-to-end." },
    ],
    benefits: ["Access to deep, pre-vetted talent pools", "Faster time-to-hire without quality loss", "Flexible commercial models", "Reduced hiring risk & attrition"],
    useCases: ["Scaling engineering teams", "Niche skill gaps", "Program surges", "Long-term platform partnerships"],
  },
  {
    slug: "managed-delivery",
    icon: Layers, img: svcManaged,
    title: "Managed Delivery Services",
    tag: "Dedicated & Offshore Teams",
    desc: "Dedicated teams, offshore delivery, project execution, and ongoing application support.",
    overview: "Purpose-built delivery pods — onshore, offshore, or blended — that take end-to-end ownership of your initiatives, from discovery through steady-state support.",
    offerings: [
      { title: "Dedicated Pods", desc: "Long-lived squads aligned to a product or platform." },
      { title: "Offshore Delivery", desc: "Global engineering capacity with round-the-clock momentum." },
      { title: "Application Support", desc: "L2/L3 support that keeps critical apps humming." },
      { title: "Project Execution", desc: "Outcome-based delivery with clear milestones and accountability." },
    ],
    benefits: ["Predictable, outcome-based delivery", "Cost-efficient global scale", "Continuity through dedicated teams", "Governance and transparency by default"],
    useCases: ["Product engineering pods", "Platform sustainment", "Enterprise application support", "Program delivery at scale"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);