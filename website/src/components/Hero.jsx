import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { mountHeroScene } from "@/three/heroScene";

const STATS = [
  { value: "412M+", label: "views generated" },
  { value: "87", label: "channels managed" },
  { value: "14", label: "niches mastered" },
];

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const cleanup = mountHeroScene(canvasRef.current);
    return cleanup;
  }, []);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section id="hero" className="relative min-h-[100svh] overflow-hidden">
      {/* 3D layer */}
      <div ref={canvasRef} className="absolute inset-0 z-0" aria-hidden="true" />
      {/* left-side legibility scrim */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-background via-background/70 to-transparent" />

      <div className="container-x relative z-10 flex min-h-[100svh] flex-col justify-center pb-24 pt-32">
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-2xl">
          <motion.span variants={item} className="eyebrow mb-6">
            Done-for-you YouTube automation
          </motion.span>

          <motion.h1
            variants={item}
            className="text-[clamp(2.9rem,7.5vw,6rem)] font-bold leading-[0.98]"
          >
            We build the channel.
            <br />
            <span className="text-gradient text-glow">You own the asset.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-lg text-muted-foreground">
            TubeFlow is a full production studio for faceless YouTube channels — research,
            scripting, editing, thumbnails, and growth, engineered end-to-end while you stay
            hands-off.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-primary">
              Start your channel <ArrowRight size={18} />
            </a>
            <a href="#story" className="btn btn-ghost">
              <Play size={16} /> See how it works
            </a>
          </motion.div>

          <motion.dl variants={item} className="mt-14 flex flex-wrap gap-x-12 gap-y-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="font-[var(--font-display)] text-3xl font-bold tracking-tight text-glow">
                  {s.value}
                </dt>
                <dd className="mt-1 text-sm text-muted-foreground">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#story"
        aria-label="Scroll to how it works"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="flex h-11 w-7 items-start justify-center rounded-full border border-white/20 pt-2">
          <span className="h-2 w-1 rounded-full bg-primary" />
        </span>
      </motion.a>
    </section>
  );
}
