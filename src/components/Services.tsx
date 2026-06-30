import { Reveal } from "./Reveal";
import { Bot, Workflow, Spark, ArrowRight } from "./icons";

const SERVICES = [
  { Icon: Bot, title: "AI Chatbots", desc: "Always-on assistants that answer questions, qualify leads, and book meetings in your brand voice." },
  { Icon: Workflow, title: "Workflow Automation", desc: "We connect your CRM, inbox, and tools into flows that run the moment a trigger fires." },
  { Icon: Spark, title: "Custom AI", desc: "Models and agents tuned to your industry — from document processing to forecasting." },
];

export function Services() {
  return (
    <section id="services" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="max-w-[640px]">
          <Reveal as="p" className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ember">What we do</Reveal>
          <Reveal as="h2" delay={60} className="mt-4 font-display text-[clamp(2rem,4.4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.025em] text-text">
            Automation, built around how you actually work.
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal as="article" key={s.title} delay={i * 80}>
              <div className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-surface p-7 shadow-[var(--shadow-card)] transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-ember/40">
                <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl border border-line-soft bg-surface-2 text-ember transition-colors group-hover:border-ember/50">
                  <s.Icon className="h-7 w-7" />
                </div>
                <h3 className="font-display text-[1.35rem] font-bold tracking-tight text-text">{s.title}</h3>
                <p className="mt-3 flex-1 text-[0.96rem] text-muted">{s.desc}</p>
                <a href="#cta" className="mt-6 inline-flex items-center gap-1.5 text-[0.92rem] font-semibold text-text">
                  Learn more
                  <ArrowRight className="h-4 w-4 text-ember transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
