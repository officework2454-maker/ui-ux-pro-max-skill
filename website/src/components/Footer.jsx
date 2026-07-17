const LINKS = [
  { href: "#story", label: "How it works" },
  { href: "#services", label: "Studio" },
  { href: "#pricing", label: "Pricing" },
  { href: "mailto:hello@tubeflow.agency", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative z-[2] border-t border-white/10 py-12">
      <div className="container-x flex flex-col items-center gap-6 md:flex-row md:gap-10">
        <a href="#hero" className="flex items-center gap-2.5" aria-label="TubeFlow home">
          <svg viewBox="0 0 24 24" className="h-7 w-7" xmlns="http://www.w3.org/2000/svg">
            <rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="var(--primary)" />
            <path d="M10 9l5.2 3L10 15V9z" fill="#fff" />
          </svg>
          <span className="font-[var(--font-display)] text-lg font-bold tracking-tight">TubeFlow</span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-6" aria-label="Footer">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>

        <p className="text-sm text-muted-foreground md:ml-auto">
          © 2026 TubeFlow. Not affiliated with YouTube or Google LLC.
        </p>
      </div>
    </footer>
  );
}
