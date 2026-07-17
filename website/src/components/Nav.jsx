import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#story", label: "How it works" },
  { href: "#services", label: "Studio" },
  { href: "#results", label: "Results" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/10 bg-background/70 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="container-x flex items-center gap-6 py-4">
        <a href="#hero" className="flex items-center gap-2.5" aria-label="TubeFlow home">
          <Logo />
          <span className="font-[var(--font-display)] text-lg font-bold tracking-tight">TubeFlow</span>
        </a>

        <nav className="ml-auto hidden items-center gap-8 md:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-primary ml-auto hidden md:inline-flex md:ml-0">
          Book a call
        </a>

        <button
          className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-foreground md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-background/95 px-5 pb-6 pt-2 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/5 py-3.5 font-medium text-foreground"
              >
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-4">
              Book a call
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function Logo() {
  return (
    <span className="relative inline-flex h-8 w-8 items-center justify-center">
      <span className="absolute inset-0 rounded-[10px] bg-primary blur-[10px] opacity-60" />
      <svg viewBox="0 0 24 24" className="relative h-8 w-8" xmlns="http://www.w3.org/2000/svg">
        <rect x="1.5" y="4.5" width="21" height="15" rx="4.5" fill="var(--primary)" />
        <path d="M10 9l5.2 3L10 15V9z" fill="#fff" />
      </svg>
    </span>
  );
}
