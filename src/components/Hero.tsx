import { Button } from "./Button";
import { ArrowRight, Bot, Workflow, Spark, Check } from "./icons";

const PIPELINE = [
  { Icon: Bot, label: "New lead captured", tag: "Trigger" },
  { Icon: Workflow, label: "Enriched & routed", tag: "Auto" },
  { Icon: Spark, label: "Reply drafted by AI", tag: "Auto" },
  { Icon: Check, label: "Booked on calendar", tag: "Done" },
];

export function Hero() {
  return (
    <section id="top" className="relative px-5 pb-12 pt-32 sm:px-8 sm:pt-40">
      <div className="mx-auto max-w-[1200px] text-center">
        <span className="reveal in inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-[0.82rem] font-medium text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-ember [animation:ff-pulse_2s_ease-in-out_infinite]" />
          AI automation studio · USA / London
        </span>

        <h1 className="mx-auto mt-7 max-w-[16ch] font-display text-[clamp(2.6rem,7vw,5.6rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-text">
          Stop drowning in
          <span className="bg-gradient-to-r from-ember to-ember-bright bg-clip-text text-transparent"> repetitive work.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-[52ch] text-[clamp(1.05rem,1.6vw,1.25rem)] text-muted">
          We build custom AI automation workflows that take the busywork off your
          team's plate — so you ship faster, capture more leads, and grow without
          adding headcount.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="#cta" variant="ember" size="lg" icon={<ArrowRight className="h-[1.05rem] w-[1.05rem]" />}>Book a free strategy call</Button>
          <Button href="#work" variant="ghost" size="lg">See case studies</Button>
        </div>

        {/* Automation pipeline mock */}
        <div className="reveal in relative mx-auto mt-16 max-w-[960px]">
          <div className="pointer-events-none absolute inset-x-0 -top-8 mx-auto h-56 w-3/4 rounded-full bg-ember/20 blur-[80px]" />
          <div className="relative overflow-hidden rounded-[var(--radius-xl2)] border border-line bg-surface p-5 shadow-[var(--shadow-lift)] sm:p-7">
            <div className="grid gap-3 sm:grid-cols-4">
              {PIPELINE.map((step, i) => (
                <div key={step.label} className="relative rounded-2xl border border-line-soft bg-surface-2 p-4 text-left">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-line-soft bg-bg text-ember"><step.Icon className="h-5 w-5" /></span>
                    <span className="font-mono text-[0.62rem] uppercase tracking-wider text-faint">{step.tag}</span>
                  </div>
                  <p className="text-[0.86rem] font-medium text-text">{step.label}</p>
                  <span className="mt-1 block font-mono text-[0.7rem] text-ember">00{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
