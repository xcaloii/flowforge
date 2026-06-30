import { Reveal } from "./Reveal";
import { Button } from "./Button";
import { ArrowRight } from "./icons";

export function CTA() {
  return (
    <section id="cta" className="px-5 py-20 sm:px-8 sm:py-28">
      <Reveal className="mx-auto max-w-[1100px]">
        <div className="relative overflow-hidden rounded-[var(--radius-xl2)] border border-line bg-surface px-6 py-20 text-center sm:px-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_120%_at_50%_-10%,rgba(255,106,61,.24),transparent_60%)]" />
          <div className="pointer-events-none absolute -bottom-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-ember/15 blur-[80px]" />
          <div className="relative">
            <h2 className="mx-auto max-w-[16ch] font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.0] tracking-[-0.03em] text-text">
              Let's automate the boring stuff.
            </h2>
            <p className="mx-auto mt-5 max-w-[46ch] text-[1.05rem] text-muted">
              Book a free 30-minute strategy call. We'll map your biggest time sinks and show you what to automate first — no pitch unless you ask.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href="#" variant="ember" size="lg" icon={<ArrowRight className="h-[1.05rem] w-[1.05rem]" />}>Book a free strategy call</Button>
              <Button href="#pricing" variant="subtle" size="lg">View pricing</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
