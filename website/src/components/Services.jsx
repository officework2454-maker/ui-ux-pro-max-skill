import { ShieldCheck, Users, Repeat, Trophy } from "lucide-react";
import Reveal from "./Reveal";
import MagnifiedBento from "./MagnifiedBento";

const FEATURES = [
  { Icon: Users, title: "A dedicated pod", desc: "A writer, editor and thumbnail artist assigned to your channel — not a shared queue." },
  { Icon: Repeat, title: "Fixed cadence", desc: "A predictable publishing rhythm your audience and the algorithm can rely on." },
  { Icon: ShieldCheck, title: "100% policy-safe", desc: "Original, human-reviewed content. No reuploads, no spam, nothing that risks the channel." },
  { Icon: Trophy, title: "You own everything", desc: "The channel, brand and every file stay yours — we operate, you hold the asset." },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal><span className="eyebrow">The studio</span></Reveal>
            <Reveal delay={0.05}>
              <h2 className="section-title mt-4">Everything a channel needs, under one roof.</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-lg text-muted-foreground">
                You don't hire an editor, a writer, a thumbnail designer and a strategist.
                You hire one studio that already works as a team.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {FEATURES.map((f, i) => (
                <Reveal key={f.title} delay={0.1 + i * 0.06}>
                  <div className="glass h-full rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/12 text-primary">
                      <f.Icon size={20} />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.15}>
            <MagnifiedBento />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
