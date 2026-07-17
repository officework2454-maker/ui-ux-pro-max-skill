"use client";
import React, { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/utils";
import { Search, Clapperboard, TrendingUp } from "lucide-react";

/**
 * Storytelling spine — adapted from 21st.dev "Scroll Reveal Content A"
 * by @abui (https://21st.dev/@abui/components/scroll-reveal-content-a).
 * Keeps the signature sticky column + growing vertical progress line that
 * fills as you scroll, swapping a synced visual panel per act. Rebuilt for
 * the TubeFlow dark theme with custom on-brand panels instead of images.
 */

const ACTS = [
  {
    number: "01",
    kicker: "Research",
    title: "We find demand before we film a frame.",
    description:
      "Every channel starts with data — we mine YouTube for proven, high-RPM topics, reverse-engineer outlier videos, and validate the angle so nothing gets made on a hunch.",
    Icon: Search,
    Visual: ResearchVisual,
  },
  {
    number: "02",
    kicker: "Produce",
    title: "A studio pipeline turns ideas into videos.",
    description:
      "Retention-engineered scripts, natural voiceovers, broadcast-grade editing and CTR-tested thumbnails — produced on a fixed cadence by a pod built around your channel.",
    Icon: Clapperboard,
    Visual: ProduceVisual,
  },
  {
    number: "03",
    kicker: "Grow",
    title: "We publish, optimize, and switch on revenue.",
    description:
      "SEO packaging, publish timing, and weekly iteration compound your reach — while we activate AdSense, sponsorships and affiliates to turn views into an income stream you own.",
    Icon: TrendingUp,
    Visual: GrowVisual,
  },
];

export default function StorySpine() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setProgress(v));

  return (
    <section id="story" ref={ref} className="relative z-[2]">
      <div className="relative">
        {/* sticky viewport-height stage */}
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="container-x w-full pb-10 pt-24">
            <div className="mb-8 hidden lg:block">
              <span className="eyebrow">The system</span>
              <h2 className="mt-3 text-[clamp(1.8rem,3.4vw,2.9rem)] font-bold">
                How YouTube automation actually works.
              </h2>
            </div>

            <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
              {/* left: numbered acts with growing line */}
              <div className="flex flex-col gap-6">
                {ACTS.map((act, i) => (
                  <PointItem
                    key={act.number}
                    act={act}
                    thresholdStart={i / ACTS.length}
                    thresholdEnd={(i + 1) / ACTS.length}
                    progress={progress}
                  />
                ))}
              </div>

              {/* right: synced visual panels */}
              <div className="relative hidden h-[440px] lg:block">
                {ACTS.map((act, i) => {
                  const start = i / ACTS.length;
                  const active = progress >= start - 0.02;
                  const Visual = act.Visual;
                  return (
                    <div
                      key={act.number}
                      className={cn(
                        "absolute inset-0 transition-all duration-500",
                        active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                      )}
                      style={{ zIndex: active ? 10 + i : 0 }}
                    >
                      <Visual />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        {/* scroll length that drives the pin */}
        <div className="h-[220vh]" />
      </div>
    </section>
  );
}

function barHeight(progress, start, end) {
  if (progress < start) return 0;
  if (progress > end) return 100;
  return ((progress - start) / (end - start)) * 100;
}

function PointItem({ act, thresholdStart, thresholdEnd, progress }) {
  const h = barHeight(progress, thresholdStart, thresholdEnd);
  const isActive = h > 0;
  const { Icon } = act;
  return (
    <div className={cn("flex gap-5 transition-opacity duration-300", isActive ? "opacity-100" : "opacity-45")}>
      {/* rail */}
      <div className="relative flex w-8 shrink-0 flex-col items-center pt-1">
        <span
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-300",
            isActive ? "border-primary bg-primary/15 text-primary" : "border-white/15 text-muted-foreground"
          )}
        >
          <Icon size={15} />
        </span>
        <div className="relative mt-2 w-[2px] flex-1 bg-white/10">
          <div
            className="absolute left-0 top-0 w-[2px] bg-gradient-to-b from-primary to-[#ff7d93]"
            style={{ height: `${h}%`, boxShadow: "0 0 10px rgba(255,37,71,0.7)" }}
          />
        </div>
      </div>
      {/* copy */}
      <div className="pb-4">
        <div className="flex items-center gap-3">
          <span className="font-[var(--font-display)] text-sm font-semibold text-primary">{act.number}</span>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            {act.kicker}
          </span>
        </div>
        <h3 className="mt-2 max-w-md text-2xl font-semibold md:text-[1.7rem]">{act.title}</h3>
        <p className="mt-3 max-w-md text-muted-foreground">{act.description}</p>
      </div>
    </div>
  );
}

/* ————— on-brand visual panels (no external assets) ————— */
function Panel({ children, label }) {
  return (
    <div className="glass glow-ring flex h-full flex-col overflow-hidden rounded-3xl p-6">
      <div className="mb-5 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">{label}</span>
        <span className="flex gap-1.5">
          <i className="h-2 w-2 rounded-full bg-white/15" />
          <i className="h-2 w-2 rounded-full bg-white/15" />
          <i className="h-2 w-2 rounded-full bg-primary/80" />
        </span>
      </div>
      {children}
    </div>
  );
}

function ResearchVisual() {
  const rows = [
    { t: "How I'd start over in 2026", v: 96 },
    { t: "The $0 to $10k playbook", v: 82 },
    { t: "Nobody talks about this...", v: 71 },
    { t: "I tested it for 30 days", v: 58 },
  ];
  return (
    <Panel label="Topic radar">
      <div className="flex flex-1 flex-col justify-center gap-3">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center gap-3">
            <div className="flex-1 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5 text-sm text-foreground/90">
              {r.t}
            </div>
            <div className="w-16 shrink-0">
              <div className="h-1.5 w-full rounded-full bg-white/10">
                <div className="h-1.5 rounded-full bg-gradient-to-r from-primary to-[#ff7d93]" style={{ width: `${r.v}%` }} />
              </div>
              <span className="mt-1 block text-right text-[10px] text-muted-foreground">{r.v}</span>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function ProduceVisual() {
  const stages = ["Script", "Voice", "Edit", "Thumb"];
  return (
    <Panel label="Production line">
      <div className="mb-5 flex items-center gap-2">
        {stages.map((s, i) => (
          <React.Fragment key={s}>
            <span className="rounded-lg border border-primary/25 bg-primary/10 px-2.5 py-1.5 text-xs font-medium text-primary">
              {s}
            </span>
            {i < stages.length - 1 && <span className="h-px flex-1 bg-gradient-to-r from-primary/50 to-white/10" />}
          </React.Fragment>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-3 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="relative overflow-hidden rounded-xl border border-white/8 bg-gradient-to-br from-white/[0.06] to-transparent">
            <div className="flex h-full items-center justify-center">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/90 shadow-[0_0_20px_rgba(255,37,71,0.6)]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#fff"><path d="M8 6l10 6-10 6V6z" /></svg>
              </span>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function GrowVisual() {
  const pts = [12, 20, 16, 34, 40, 62, 58, 88];
  const max = 100;
  const w = 260;
  const h = 120;
  const step = w / (pts.length - 1);
  const line = pts.map((p, i) => `${i * step},${h - (p / max) * h}`).join(" ");
  const area = `0,${h} ${line} ${w},${h}`;
  return (
    <Panel label="Channel analytics">
      <div className="flex flex-1 flex-col justify-center">
        <div className="mb-4 flex items-end gap-3">
          <span className="font-[var(--font-display)] text-4xl font-bold text-glow">$38.2k</span>
          <span className="mb-1 text-sm font-medium text-primary">+214% / 90d</span>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="grow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,37,71,0.5)" />
              <stop offset="100%" stopColor="rgba(255,37,71,0)" />
            </linearGradient>
          </defs>
          <polygon points={area} fill="url(#grow)" />
          <polyline points={line} fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </Panel>
  );
}
