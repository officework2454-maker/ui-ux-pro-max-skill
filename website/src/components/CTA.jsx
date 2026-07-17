import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function CTA() {
  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal>
          <div className="glow-ring relative overflow-hidden rounded-[2.5rem] bg-card px-6 py-20 text-center md:px-16">
            {/* glow backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "radial-gradient(90% 120% at 50% 0%, rgba(255,37,71,0.22), transparent 60%)" }}
            />
            <div className="relative">
              <span className="eyebrow justify-center">Your channel is one call away</span>
              <h2 className="mx-auto mt-6 max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-[0.98]">
                Let's turn YouTube into<br />
                <span className="text-gradient text-glow">your best-performing asset.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
                Book a free 30-minute strategy session. We'll bring the niche data and a
                90-day plan — you decide if it's a fit.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a href="mailto:hello@tubeflow.agency" className="btn btn-primary">
                  Book your strategy call <ArrowRight size={18} />
                </a>
                <a href="mailto:hello@tubeflow.agency" className="btn btn-ghost">
                  hello@tubeflow.agency
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
