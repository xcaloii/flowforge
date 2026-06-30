import { useEffect, useState } from "react";
import { Reveal } from "./Reveal";
import { Star, ArrowRight } from "./icons";

interface Quote {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

const QUOTES: Quote[] = [
  { quote: "Flowforge automated our entire intake-to-booking flow. We reclaimed about 40 hours a week and our response time went from hours to seconds.", name: "Rachel Mensah", role: "Ops Director, Brightline", initials: "RM" },
  { quote: "They didn't sell us a chatbot — they re-engineered the process underneath it. Leads that used to slip through now convert on autopilot.", name: "Daniel Cho", role: "Founder, Cedarpay", initials: "DC" },
  { quote: "The build paid for itself in the first month. Our finance team finally stopped doing data entry and started doing analysis.", name: "Sara Patel", role: "COO, Hartwell Group", initials: "SP" },
  { quote: "Senior people, fast turnaround, and a system we fully own. Exactly what we wanted from an automation partner.", name: "Andre Lloyd", role: "VP Growth, Lumen", initials: "AL" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = QUOTES.length;

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % count), 6000);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const q = QUOTES[i];

  return (
    <section id="testimonials" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[920px] text-center">
        <Reveal as="p" className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ember">Testimonials</Reveal>
        <Reveal as="h2" delay={60} className="mt-4 font-display text-[clamp(2rem,4.4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.025em] text-text">
          Teams that stopped doing the busywork.
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <div
            className="relative rounded-[var(--radius-xl2)] border border-line bg-surface p-8 shadow-[var(--shadow-card)] sm:p-12"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="mb-5 flex justify-center gap-1 text-ember">
              {Array.from({ length: 5 }).map((_, s) => (<Star key={s} className="h-4 w-4" />))}
            </div>
            <blockquote aria-live="polite" className="mx-auto max-w-[44ch] font-display text-[clamp(1.2rem,2.4vw,1.7rem)] font-medium leading-[1.35] tracking-[-0.01em] text-text">
              “{q.quote}”
            </blockquote>
            <div className="mt-8 flex items-center justify-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-surface-2 font-display text-[0.85rem] font-bold text-ember">{q.initials}</span>
              <div className="text-left">
                <div className="font-semibold text-text">{q.name}</div>
                <div className="text-[0.85rem] text-muted">{q.role}</div>
              </div>
            </div>

            <div className="mt-9 flex items-center justify-center gap-4">
              <button aria-label="Previous testimonial" onClick={() => setI((v) => (v - 1 + count) % count)} className="grid h-10 w-10 rotate-180 place-items-center rounded-full border border-line text-text transition-colors hover:border-ember/60 hover:text-ember">
                <ArrowRight className="h-4 w-4" />
              </button>
              <div className="flex gap-2">
                {QUOTES.map((_, d) => (
                  <button key={d} aria-label={`Go to testimonial ${d + 1}`} onClick={() => setI(d)} className={`h-2 rounded-full transition-all duration-300 ${d === i ? "w-6 bg-ember" : "w-2 bg-line"}`} />
                ))}
              </div>
              <button aria-label="Next testimonial" onClick={() => setI((v) => (v + 1) % count)} className="grid h-10 w-10 place-items-center rounded-full border border-line text-text transition-colors hover:border-ember/60 hover:text-ember">
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
