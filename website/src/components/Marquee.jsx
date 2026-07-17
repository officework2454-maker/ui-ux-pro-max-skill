const NICHES = [
  "Finance", "Tech explainers", "True crime", "Motivation", "Health", "AI news",
  "History", "Luxury", "Gaming", "Real estate", "Fitness", "Philosophy",
];

export default function Marquee() {
  const row = [...NICHES, ...NICHES];
  return (
    <section className="relative z-[2] border-y border-white/10 bg-card/40 py-5 backdrop-blur-sm">
      <div className="flex items-center gap-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="flex shrink-0 animate-[marquee_38s_linear_infinite] items-center gap-3">
          {row.map((n, i) => (
            <span
              key={i}
              className="flex items-center gap-3 whitespace-nowrap font-[var(--font-display)] text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground"
            >
              {n}
              <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
            </span>
          ))}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 animate-[marquee_38s_linear_infinite] items-center gap-3"
        >
          {row.map((n, i) => (
            <span
              key={i}
              className="flex items-center gap-3 whitespace-nowrap font-[var(--font-display)] text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground"
            >
              {n}
              <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee { to { transform: translateX(-100%); } }`}</style>
    </section>
  );
}
