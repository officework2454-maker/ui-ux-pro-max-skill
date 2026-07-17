import { Check } from "lucide-react";
import { motion } from "motion/react";
import Reveal from "./Reveal";

const PLANS = [
  {
    name: "Launch",
    price: "$2,900",
    period: "/mo",
    note: "4 videos per month",
    features: ["Niche research & channel build", "Scripting, voiceover, editing", "Thumbnails & SEO packaging", "Monthly analytics report"],
    cta: "Choose Launch",
    featured: false,
  },
  {
    name: "Scale",
    price: "$5,400",
    period: "/mo",
    note: "8 videos per month",
    features: ["Everything in Launch", "Dedicated production pod", "Weekly thumbnail A/B testing", "Sponsorship outreach", "Priority strategy calls"],
    cta: "Choose Scale",
    featured: true,
  },
  {
    name: "Portfolio",
    price: "Custom",
    period: "",
    note: "Multi-channel operations",
    features: ["2–10 channels in parallel", "Cross-channel data flywheel", "Dedicated account director", "Exit & acquisition support"],
    cta: "Talk to us",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container-x">
        <Reveal><span className="eyebrow">Pricing</span></Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title mt-4">Pick your growth speed.</h2>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className={`relative flex h-full flex-col rounded-3xl p-8 ${
                  p.featured ? "glow-ring bg-card" : "glass"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                    Most popular
                  </span>
                )}
                <h3 className="font-[var(--font-display)] text-lg font-semibold">{p.name}</h3>
                <div className="mt-4 flex items-end gap-1">
                  <span className="font-[var(--font-display)] text-5xl font-bold tracking-tight">{p.price}</span>
                  <span className="mb-1.5 text-muted-foreground">{p.period}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-primary">{p.note}</p>

                <ul className="mt-7 flex flex-1 flex-col gap-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Check size={13} strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a href="#contact" className={`btn mt-8 ${p.featured ? "btn-primary" : "btn-ghost"}`}>
                  {p.cta}
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
