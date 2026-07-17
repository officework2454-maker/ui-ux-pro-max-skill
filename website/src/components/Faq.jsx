import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";

const ITEMS = [
  { q: "Do I need to appear on camera?", a: "No. Every channel we operate is faceless — built on voiceover, motion graphics, licensed b-roll and stock footage. Your name never has to appear anywhere." },
  { q: "Who owns the channel?", a: "You do — the channel, the brand and every video file. We operate under a service agreement; if you leave, everything stays with you." },
  { q: "How long until monetization?", a: "Most channels reach the YouTube Partner Program threshold in 3–6 months. Finance and tech niches typically monetize fastest; we set expectations per niche before you commit." },
  { q: "Is this compliant with YouTube's policies?", a: "Yes. We produce original, human-reviewed content with genuine commentary and transformation — no reuploads, no spam automation, nothing that risks the channel." },
  { q: "What if a video underperforms?", a: "Flops are data. Every underperformer feeds the next iteration of topic, hook and thumbnail — that feedback loop is the core of how we compound growth." },
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="section">
      <div className="container-x max-w-3xl">
        <Reveal><span className="eyebrow">FAQ</span></Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title mt-4">Questions, answered.</h2>
        </Reveal>

        <div className="mt-10 flex flex-col gap-3">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.05}>
                <div className={`glass overflow-hidden rounded-2xl transition-colors ${isOpen ? "border-primary/40" : ""}`}>
                  <button
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="font-[var(--font-display)] text-base font-semibold md:text-lg">{item.q}</span>
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.2 }} className="shrink-0 text-primary">
                      <Plus size={20} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="px-6 pb-5 text-muted-foreground">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
