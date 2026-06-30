import { Reveal } from "./Reveal";
import { Counter } from "./Counter";

const STATS = [
  { to: 40, suffix: "+", label: "Hours saved per week, per team" },
  { to: 3, suffix: "×", label: "More qualified leads on average" },
  { to: 98, suffix: "%", label: "Of routine tickets auto-resolved" },
];

export function Stats() {
  return (
    <section id="mission" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
        <div>
          <Reveal as="p" className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ember">Our mission</Reveal>
          <Reveal as="h2" delay={60} className="mt-4 max-w-[20ch] font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-text">
            We turn the work nobody wants to do into systems that run themselves.
          </Reveal>
          <Reveal as="p" delay={120} className="mt-6 max-w-[52ch] text-[1.05rem] text-muted">
            Every business runs on repetitive, rule-based tasks. We find them, map
            them, and hand them to AI — so your people spend their hours on the work
            that actually moves the needle.
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-xl2)] border border-line bg-line sm:grid-cols-3">
          {STATS.map((s, i) => (
            <Reveal as="div" key={s.label} delay={i * 90} className="bg-surface p-7 text-center sm:text-left">
              <div className="font-display text-[clamp(2.4rem,5vw,3.4rem)] font-extrabold leading-none tracking-tight text-text">
                <Counter to={s.to} suffix={s.suffix} />
              </div>
              <p className="mt-3 text-[0.9rem] text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
