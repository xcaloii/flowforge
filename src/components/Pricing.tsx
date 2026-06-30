import { Reveal } from "./Reveal";
import { Button } from "./Button";
import { Check } from "./icons";

interface Tier {
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  features: string[];
  featured?: boolean;
  cta: string;
}

const TIERS: Tier[] = [
  { name: "Starter", price: "$2.5k", cadence: "one-time", blurb: "One focused workflow, built and shipped.", cta: "Start small", features: ["1 automation workflow", "Connect up to 3 tools", "2-week delivery", "Handover & docs"] },
  { name: "Growth", price: "$3.5k", cadence: "/ month", blurb: "A system plus ongoing optimization.", featured: true, cta: "Most popular", features: ["Up to 5 workflows", "AI chatbot included", "Monthly optimization", "Priority support", "Quarterly roadmap"] },
  { name: "Enterprise", price: "Custom", cadence: "", blurb: "Multiple departments, dedicated team.", cta: "Talk to us", features: ["Unlimited workflows", "Custom AI models", "Dedicated engineer", "SLA & security review", "Onboarding & training"] },
];

export function Pricing() {
  return (
    <section id="pricing" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[1200px]">
        <div className="mx-auto max-w-[640px] text-center">
          <Reveal as="p" className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ember">Pricing</Reveal>
          <Reveal as="h2" delay={60} className="mt-4 font-display text-[clamp(2rem,4.4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.025em] text-text">
            Transparent plans that scale with you.
          </Reveal>
        </div>

        <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <Reveal as="div" key={t.name} delay={i * 80}>
              <div className={["flex h-full flex-col rounded-[var(--radius-xl2)] border p-7 sm:p-8", t.featured ? "relative border-ember/50 bg-surface shadow-[0_24px_60px_-24px_rgba(255,106,61,.4)]" : "border-line bg-surface"].join(" ")}>
                {t.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-ember px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-ember-ink">Most popular</span>
                )}
                <h3 className="font-display text-[1.2rem] font-bold tracking-tight text-text">{t.name}</h3>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="font-display text-[2.6rem] font-extrabold leading-none tracking-tight text-text">{t.price}</span>
                  <span className="text-[0.9rem] text-faint">{t.cadence}</span>
                </div>
                <p className="mt-3 text-[0.92rem] text-muted">{t.blurb}</p>
                <ul className="mt-7 flex-1 space-y-3.5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[0.92rem] text-muted">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ember/15 text-ember"><Check className="h-3 w-3" /></span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button href="#cta" variant={t.featured ? "ember" : "subtle"} size="lg" className="mt-8 w-full">{t.cta}</Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
