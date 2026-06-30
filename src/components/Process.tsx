import { Reveal } from "./Reveal";

const STEPS = [
  { n: "001", title: "Audit", desc: "We map your repetitive work and find the highest-leverage things to automate first." },
  { n: "002", title: "Design", desc: "We design the workflow end-to-end and show you exactly how it'll run." },
  { n: "003", title: "Build", desc: "We build, connect your tools, and test against your real data." },
  { n: "004", title: "Optimize", desc: "We monitor, report, and tune the system as your business grows." },
];

export function Process() {
  return (
    <section id="process" className="px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1200px]">
        <Reveal as="p" className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ember">How it works</Reveal>
        <Reveal as="h2" delay={60} className="mt-4 max-w-[20ch] font-display text-[clamp(2rem,4.4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.025em] text-text">
          Live in weeks, not quarters.
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-xl2)] border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="div" key={s.n} delay={i * 70} className="bg-surface p-7">
              <span className="font-mono text-[0.82rem] font-semibold text-ember">{s.n}</span>
              <h3 className="mt-4 font-display text-[1.3rem] font-bold tracking-tight text-text">{s.title}</h3>
              <p className="mt-2.5 text-[0.92rem] text-muted">{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
