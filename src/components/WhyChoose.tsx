import { Reveal } from "./Reveal";
import { Gauge, Shield, Clock, Users, Spark } from "./icons";

const REASONS = [
  { Icon: Spark, title: "AI-first, not bolted-on", desc: "We design around models from day one — not a chatbot stapled to an old process." },
  { Icon: Clock, title: "Fast time-to-value", desc: "Most builds are live within a few weeks, paying for themselves soon after." },
  { Icon: Gauge, title: "Measurable ROI", desc: "Every workflow ships with the metric it moves — hours, leads, or cost." },
  { Icon: Users, title: "A senior team", desc: "You work directly with the people building your systems. No hand-offs." },
  { Icon: Shield, title: "Yours to keep", desc: "We build on your stack and hand over full ownership and documentation." },
];

export function WhyChoose() {
  return (
    <section className="relative px-5 py-24 sm:px-8 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 mx-auto h-px max-w-[900px] bg-gradient-to-r from-transparent via-ember to-transparent opacity-60 blur-[1px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/4 h-72 w-[640px] -translate-x-1/2 rounded-full bg-ember/12 blur-[90px]" />
      <div className="relative mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-[640px] text-center">
          <Reveal as="p" className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ember">Why choose us</Reveal>
          <Reveal as="h2" delay={60} className="mt-4 font-display text-[clamp(2rem,4.4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.025em] text-text">
            Built to deliver outcomes, not dashboards.
          </Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <Reveal as="div" key={r.title} delay={i * 70} className={`rounded-[var(--radius-card)] border border-line bg-surface/80 p-6 backdrop-blur ${i === 0 ? "lg:col-span-1" : ""}`}>
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl border border-line-soft bg-surface-2 text-ember"><r.Icon className="h-5 w-5" /></div>
              <h3 className="font-display text-[1.12rem] font-bold tracking-tight text-text">{r.title}</h3>
              <p className="mt-2 text-[0.92rem] text-muted">{r.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
