export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-3xl mb-14`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold tracking-[0.25em] uppercase mb-4 ${
            light ? "text-[color:var(--gold-light)]" : "text-[color:var(--gold)]"
          }`}
        >
          <span className="inline-block w-8 h-px align-middle bg-[color:var(--gold)] mr-3" />
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-4xl md:text-5xl font-semibold leading-[1.1] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 text-lg leading-relaxed ${
            light ? "text-white/75" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}