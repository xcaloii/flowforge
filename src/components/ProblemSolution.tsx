import { Reveal } from "./Reveal";
import { Cross, Check } from "./icons";

const PROBLEMS = [
  "Hours lost to copy-paste and data entry",
  "Leads going cold before anyone replies",
  "Tools that don't talk to each other",
  "Hiring just to keep up with busywork",
];

const SOLUTIONS = [
  "Workflows that run the busywork 24/7",
  "Instant AI replies and routing",
  "Every tool connected in one flow",
  "Scale output without new headcount",
];

export function ProblemSolution() {
  return (
    <section className="px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1200px]">
        <Reveal as="h2" className="max-w-[22ch] font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.025em] text-text">
          The difference a system makes.
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Reveal className="rounded-[var(--radius-xl2)] border border-line bg-surface p-7 sm:p-9">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.78rem] font-medium text-muted">Without Flowforge</span>
            <ul className="mt-6 space-y-4">
              {PROBLEMS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[0.98rem] text-muted">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/[0.06] text-faint"><Cross className="h-3.5 w-3.5" /></span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={90} className="relative overflow-hidden rounded-[var(--radius-xl2)] border border-ember/30 bg-surface p-7 sm:p-9">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-ember/20 blur-3xl" />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-3 py-1 text-[0.78rem] font-medium text-ember">With Flowforge</span>
            <ul className="relative mt-6 space-y-4">
              {SOLUTIONS.map((s) => (
                <li key={s} className="flex items-start gap-3 text-[0.98rem] text-text">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ember/15 text-ember"><Check className="h-3.5 w-3.5" /></span>
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
