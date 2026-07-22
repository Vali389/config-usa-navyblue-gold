import { Heart, Landmark, ShieldCheck, Factory, ShoppingBag, Cpu, type LucideIcon } from "lucide-react";

export type Industry = {
  slug: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  overview: string;
  challenges: string[];
  capabilities: { title: string; desc: string }[];
  outcomes: string[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    icon: Heart, title: "Healthcare",
    desc: "Supporting digital health, clinical systems, infrastructure modernization, and patient-centered innovation.",
    overview: "We help healthcare organizations modernize clinical and operational systems while advancing patient-centered digital experiences — with the compliance, security, and reliability the industry demands.",
    challenges: ["Legacy clinical systems slowing innovation", "Fragmented patient and operational data", "Rising cybersecurity and compliance demands", "Talent scarcity in specialized health tech"],
    capabilities: [
      { title: "Digital Health Platforms", desc: "Patient portals, telehealth, and connected care solutions." },
      { title: "EHR & Clinical Systems", desc: "Implementation, integration, and optimization." },
      { title: "Data & Analytics", desc: "Interoperable data platforms and clinical analytics." },
      { title: "Security & Compliance", desc: "HIPAA-aligned architectures and controls." },
    ],
    outcomes: ["Improved patient experience", "Faster clinician workflows", "Stronger data-driven decisions", "Reduced compliance risk"],
  },
  {
    slug: "financial-services",
    icon: Landmark, title: "Financial Services",
    desc: "Enabling secure, compliant, and scalable digital banking and financial technology initiatives.",
    overview: "From digital banking to modern risk platforms, we help financial institutions ship secure, compliant experiences without compromising speed or resilience.",
    challenges: ["Legacy core modernization", "Regulatory & compliance pressure", "Real-time fraud and risk", "Digital-native competition"],
    capabilities: [
      { title: "Digital Banking", desc: "Customer-facing platforms, onboarding, and journeys." },
      { title: "Core Modernization", desc: "APIs, microservices, and event-driven cores." },
      { title: "Risk, Fraud & Compliance", desc: "Data platforms and models for risk and controls." },
      { title: "Wealth & Capital Markets", desc: "Advisor tooling, analytics, and integrations." },
    ],
    outcomes: ["Faster product launches", "Stronger security & compliance", "Better customer experience", "Reduced operational cost"],
  },
  {
    slug: "government",
    icon: ShieldCheck, title: "Government",
    desc: "Dependable technology professionals for public sector modernization and mission-critical projects.",
    overview: "We support government modernization with disciplined delivery, cleared talent partners, and secure architectures for mission-critical programs.",
    challenges: ["Legacy systems limiting citizen services", "Complex procurement and compliance", "Data silos across agencies", "Cyber threats to critical infrastructure"],
    capabilities: [
      { title: "Modernization Programs", desc: "Application modernization aligned to mission outcomes." },
      { title: "Cloud & Security", desc: "Secure cloud landing zones and zero-trust architectures." },
      { title: "Data Sharing", desc: "Interagency data platforms and analytics." },
      { title: "Citizen Experience", desc: "Human-centered digital services." },
    ],
    outcomes: ["Better citizen experience", "Lower cost of operations", "Stronger cyber posture", "Faster mission delivery"],
  },
  {
    slug: "manufacturing",
    icon: Factory, title: "Manufacturing",
    desc: "Supporting ERP transformation, automation, smart factories, and digital supply chains.",
    overview: "We help manufacturers unlock smart factory value — from ERP transformation to connected operations, digital supply chain, and AI-driven quality.",
    challenges: ["ERP transformations under pressure", "Disconnected shop-floor to top-floor data", "Supply chain volatility", "Quality and yield optimization"],
    capabilities: [
      { title: "ERP Transformation", desc: "SAP S/4HANA and Oracle Cloud implementations." },
      { title: "Smart Factory", desc: "IoT, edge, and OT/IT integration." },
      { title: "Digital Supply Chain", desc: "Planning, visibility, and control tower solutions." },
      { title: "Industrial AI", desc: "Predictive maintenance and quality analytics." },
    ],
    outcomes: ["Higher OEE & yield", "Better inventory & service levels", "Faster planning cycles", "Real-time operational visibility"],
  },
  {
    slug: "retail",
    icon: ShoppingBag, title: "Retail",
    desc: "Enhancing customer experience, e-commerce platforms, and data-driven decision making.",
    overview: "From storefront to fulfillment, we help retailers deliver connected omnichannel experiences with modern commerce platforms and customer data foundations.",
    challenges: ["Fragmented commerce stacks", "Rising customer expectations", "Supply and fulfillment complexity", "Personalization at scale"],
    capabilities: [
      { title: "Digital Commerce", desc: "Headless commerce, storefronts, and mobile." },
      { title: "Customer Data & CDP", desc: "Unified customer profiles and activation." },
      { title: "Order & Fulfillment", desc: "OMS, inventory, and omni-fulfillment." },
      { title: "AI Personalization", desc: "Recommendations, search, and merchandising." },
    ],
    outcomes: ["Higher conversion & AOV", "Better customer retention", "Improved fulfillment SLAs", "Sharper personalization"],
  },
  {
    slug: "technology",
    icon: Cpu, title: "Technology",
    desc: "Helping software companies scale engineering teams and accelerate product delivery.",
    overview: "We partner with software companies to scale engineering capacity, accelerate product roadmaps, and build platform foundations that keep growth compounding.",
    challenges: ["Scaling engineering without diluting quality", "Platform reliability under growth", "AI-native product acceleration", "Global delivery discipline"],
    capabilities: [
      { title: "Engineering Pods", desc: "Long-lived squads embedded with your teams." },
      { title: "Platform & SRE", desc: "Scalable platforms with strong reliability." },
      { title: "AI Product Acceleration", desc: "LLM and ML capabilities embedded in your product." },
      { title: "Global Delivery", desc: "Onshore, offshore, and blended engineering." },
    ],
    outcomes: ["Faster roadmap execution", "Reliable, scalable platforms", "AI-native product edge", "Lower total cost of engineering"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);