import { useScroll, useSpring, motion } from "motion/react";

const NODES = [
  { id: "hero", label: "Start" },
  { id: "story", label: "System" },
  { id: "pipeline", label: "Pipeline" },
  { id: "services", label: "Studio" },
  { id: "results", label: "Results" },
  { id: "pricing", label: "Plans" },
  { id: "contact", label: "Launch" },
];

/**
 * A fixed vertical thread down the left edge that fills with overall page
 * scroll — visually connecting the hero to the footer. Nodes mark each act.
 */
export default function ScrollRail() {
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-6 top-0 z-40 hidden h-screen items-center xl:flex"
    >
      <div className="relative h-[62vh] w-px bg-white/10">
        <motion.div
          className="absolute left-0 top-0 w-px origin-top"
          style={{
            scaleY: fill,
            height: "100%",
            background: "linear-gradient(180deg, var(--primary), #ff7d93)",
            boxShadow: "0 0 12px rgba(255,37,71,0.8)",
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-between">
          {NODES.map((n) => (
            <div key={n.id} className="group relative -ml-[3px] flex items-center">
              <span className="block h-[7px] w-[7px] rounded-full bg-white/25" />
              <span className="ml-3 font-[var(--font-display)] text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {n.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
