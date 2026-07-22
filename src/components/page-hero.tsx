import defaultBg from "@/assets/page-hero-bg.jpg";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  bgImage,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  bgImage?: string;
}) {
  const bg = bgImage ?? defaultBg;
  
  // Split title to highlight only the final word with the gold shimmer animation
  const words = title.split(" ");
  const lastWord = words.pop() || "";
  const mainTitle = words.join(" ");
  
  return (
    <section className="relative pt-40 pb-28 overflow-hidden bg-navy">
      <div className="absolute inset-0">
        <img
          src={bg}
          alt=""
          className="w-full h-full object-cover animate-hero-zoom"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, oklch(0.14 0.06 265 / 0.78) 0%, oklch(0.14 0.06 265 / 0.45) 50%, oklch(0.14 0.06 265 / 0.25) 100%)",
          }}
        />
        {/* Spiral / god-ray light animation — inspired by nisbath.com hero */}
        <div className="absolute -top-[40%] -right-[20%] w-[900px] h-[900px] pointer-events-none animate-spin-slow opacity-70"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, oklch(0.86 0.10 88 / 0.35) 20deg, transparent 60deg, transparent 180deg, oklch(0.74 0.14 82 / 0.28) 200deg, transparent 240deg, transparent 360deg)",
            filter: "blur(40px)",
            borderRadius: "9999px",
          }}
        />
        <div className="absolute -bottom-[45%] -left-[25%] w-[800px] h-[800px] pointer-events-none animate-spin-reverse opacity-60"
          style={{
            background:
              "conic-gradient(from 90deg, transparent 0deg, oklch(0.74 0.14 82 / 0.28) 40deg, transparent 100deg, transparent 220deg, oklch(0.86 0.10 88 / 0.22) 260deg, transparent 320deg)",
            filter: "blur(50px)",
            borderRadius: "9999px",
          }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none animate-pulse-glow"
          style={{
            background:
              "radial-gradient(circle, oklch(0.86 0.10 88 / 0.18), transparent 65%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 85% 50%, oklch(0.74 0.14 82 / 0.28), transparent 55%)",
          }}
        />

        {/* Twinkling Gold Stars (Nisbath about style) */}
        <div className="absolute top-[20%] left-[10%] w-4 h-4 text-[color:var(--gold)] opacity-40 animate-pulse pointer-events-none">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
          </svg>
        </div>
        <div className="absolute top-[35%] right-[15%] w-3.5 h-3.5 text-[color:var(--gold)] opacity-60 animate-pulse pointer-events-none" style={{ animationDelay: "1s" }}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
          </svg>
        </div>
        <div className="absolute bottom-[25%] left-[25%] w-3 h-3 text-[color:var(--gold)] opacity-50 animate-pulse pointer-events-none" style={{ animationDelay: "1.8s" }}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
          </svg>
        </div>
        <div className="absolute bottom-[40%] right-[35%] w-4 h-4 text-[color:var(--gold)] opacity-45 animate-pulse pointer-events-none" style={{ animationDelay: "0.5s" }}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
          </svg>
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 text-center animate-fade-up">
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="w-10 h-px bg-[color:var(--gold)]" />
          <p className="text-[color:var(--gold)] text-xs font-semibold tracking-[0.35em] uppercase">
            {eyebrow}
          </p>
          <span className="w-10 h-px bg-[color:var(--gold)]" />
        </div>
        <h1 className="text-white text-4xl md:text-6xl font-semibold leading-[1.1] max-w-4xl mx-auto">
          {mainTitle}{" "}
          <span className="text-gradient-gold">{lastWord}</span>
        </h1>
        {subtitle && (
          <p className="mt-6 text-white/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
        <div className="mt-10 flex justify-center">
          <div className="w-16 h-px bg-[color:var(--gold)]/60" />
        </div>
      </div>
    </section>
  );
}