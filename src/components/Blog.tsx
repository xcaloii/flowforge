import { Reveal } from "./Reveal";
import { ArrowUpRight } from "./icons";

const POSTS = [
  { tag: "Playbook", date: "Jun 24", title: "What to automate first (and what to leave alone)", gradient: "from-[#2a1206] to-[#0b0b0d]" },
  { tag: "AI", date: "Jun 12", title: "Chatbots vs. agents: when each one wins", gradient: "from-[#241a0a] to-[#0b0b0d]" },
  { tag: "Case study", date: "May 30", title: "How Brightline reclaimed 40 hours a week", gradient: "from-[#2a2440] to-[#0b0b0d]" },
  { tag: "Guide", date: "May 18", title: "A finance team's path to a 2-day close", gradient: "from-[#11362c] to-[#0b0b0d]" },
];

export function Blog() {
  return (
    <section id="blog" className="px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal as="h2" className="font-display text-[clamp(1.9rem,4vw,2.8rem)] font-bold tracking-[-0.02em] text-text">From the blog</Reveal>
          <Reveal>
            <a href="#" className="group inline-flex items-center gap-2 font-semibold text-text">All articles<ArrowUpRight className="h-4 w-4 text-ember transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {POSTS.map((p, i) => (
            <Reveal as="article" key={p.title} delay={i * 70}>
              <a href="#" className="group block">
                <div className={`relative aspect-[16/11] overflow-hidden rounded-[var(--radius-card)] border border-line bg-gradient-to-br ${p.gradient}`}>
                  <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(255,255,255,.08),transparent_60%)] transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-3 top-3 rounded-full bg-bg/60 px-2.5 py-1 font-mono text-[0.64rem] uppercase tracking-wider text-ember backdrop-blur">{p.tag}</span>
                </div>
                <div className="mt-3 font-mono text-[0.74rem] text-faint">{p.date}, 2026</div>
                <h3 className="mt-1.5 font-display text-[1.02rem] font-bold leading-snug tracking-tight text-text transition-colors group-hover:text-ember-bright">{p.title}</h3>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
