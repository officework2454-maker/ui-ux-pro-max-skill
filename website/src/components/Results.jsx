import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import Reveal from "./Reveal";

function CountUp({ to, suffix = "", prefix = "", decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    let raf;
    const start = performance.now();
    const dur = 1500;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

const CHANNELS = [
  { niche: "Finance", badge: "Monetized in 4 mo", metric: 2.1, suffix: "M", unit: "subscribers", desc: "Faceless personal-finance channel grown from zero at 3 videos a week.", bar: 92 },
  { niche: "Tech explainers", badge: "$38k / month", metric: 640, suffix: "K", unit: "subscribers", desc: "AI-news format with 11% average CTR and a sponsorship waitlist.", bar: 74 },
  { niche: "True crime", badge: "180M views / yr", metric: 1.4, suffix: "M", unit: "subscribers", desc: "Long-form storytelling with a 9-minute average view duration.", bar: 85 },
];

const KPIS = [
  { label: "Views generated", to: 412, suffix: "M+", prefix: "" },
  { label: "Avg. CTR lift", to: 3.2, suffix: "×", decimals: 1 },
  { label: "Channels monetized", to: 61 },
  { label: "Retention on staff", to: 98, suffix: "%" },
];

export default function Results() {
  return (
    <section id="results" className="section">
      <div className="container-x">
        <Reveal><span className="eyebrow">Results</span></Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title mt-4">Channels we run. Numbers they print.</h2>
        </Reveal>

        {/* KPI strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {KPIS.map((k, i) => (
            <Reveal key={k.label} delay={i * 0.06}>
              <div className="glass rounded-2xl p-6 text-center">
                <div className="font-[var(--font-display)] text-4xl font-bold text-glow">
                  <CountUp to={k.to} suffix={k.suffix || ""} prefix={k.prefix || ""} decimals={k.decimals || 0} />
                </div>
                <div className="mt-2 text-sm text-muted-foreground">{k.label}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* channel cards */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {CHANNELS.map((c, i) => (
            <Reveal key={c.niche} delay={0.1 + i * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="glass flex h-full flex-col gap-4 rounded-3xl p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{c.niche}</span>
                  <span className="rounded-full bg-primary/12 px-3 py-1 text-xs font-semibold text-primary">{c.badge}</span>
                </div>
                <div className="font-[var(--font-display)] text-5xl font-bold leading-none tracking-tight">
                  <CountUp to={c.metric} suffix={c.suffix} decimals={c.suffix === "M" ? 1 : 0} />
                  <span className="ml-2 align-middle text-base font-medium text-muted-foreground">{c.unit}</span>
                </div>
                <p className="flex-1 text-sm text-muted-foreground">{c.desc}</p>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-[#ff7d93]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${c.bar}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
