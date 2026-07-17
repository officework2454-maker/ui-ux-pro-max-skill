import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { Lightbulb, PenLine, Mic, Scissors, Image as ImageIcon, Search, DollarSign } from "lucide-react";
import Reveal from "./Reveal";

const STEPS = [
  { Icon: Lightbulb, title: "Ideate", desc: "Validated topics from demand data" },
  { Icon: PenLine, title: "Script", desc: "Retention-engineered writing" },
  { Icon: Mic, title: "Voice", desc: "Natural, on-brand narration" },
  { Icon: Scissors, title: "Edit", desc: "Broadcast-grade pacing & motion" },
  { Icon: ImageIcon, title: "Thumbnail", desc: "CTR-tested packaging" },
  { Icon: Search, title: "Optimize", desc: "SEO, timing & A/B testing" },
  { Icon: DollarSign, title: "Monetize", desc: "AdSense, sponsors, affiliates" },
];

export default function Pipeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "center 55%"] });
  const raw = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const grow = useSpring(raw, { stiffness: 120, damping: 30 });

  return (
    <section id="pipeline" ref={ref} className="section">
      <div className="container-x">
        <Reveal>
          <span className="eyebrow">The pipeline</span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title mt-4">
            One connected line — from a blank page to paid.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Every video moves through the same seven-stage studio pipeline. You approve the
            direction; we run the machine.
          </p>
        </Reveal>

        {/* desktop horizontal timeline */}
        <div className="relative mt-16 hidden lg:block">
          <div className="absolute left-0 right-0 top-7 h-[2px] bg-white/10" />
          <motion.div
            className="absolute left-0 top-7 h-[2px] origin-left bg-gradient-to-r from-primary to-[#ff7d93]"
            style={{ scaleX: grow, width: "100%", boxShadow: "0 0 12px rgba(255,37,71,0.7)" }}
          />
          <ol className="relative grid grid-cols-7 gap-4">
            {STEPS.map((s, i) => (
              <motion.li
                key={s.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center text-center"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-background shadow-[0_0_24px_-6px_rgba(255,37,71,0.6)]">
                  <s.Icon size={20} className="text-primary" />
                </span>
                <span className="mt-4 font-[var(--font-display)] text-base font-semibold">{s.title}</span>
                <span className="mt-1 text-xs text-muted-foreground">{s.desc}</span>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* mobile vertical timeline */}
        <ol className="relative mt-12 flex flex-col gap-6 pl-4 lg:hidden">
          <div className="absolute bottom-2 left-[26px] top-2 w-[2px] bg-white/10" />
          {STEPS.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative flex items-center gap-4"
            >
              <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-background">
                <s.Icon size={17} className="text-primary" />
              </span>
              <div>
                <span className="font-[var(--font-display)] font-semibold">{s.title}</span>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
