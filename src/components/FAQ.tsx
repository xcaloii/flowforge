import { useState } from "react";
import { Reveal } from "./Reveal";
import { Plus } from "./icons";

const ITEMS = [
  { q: "How long does a typical build take?", a: "Most single workflows are live within two weeks. Larger systems with multiple flows and a chatbot usually land in four to six weeks." },
  { q: "Do we own what you build?", a: "Yes. We build on your stack and hand over full ownership, access, and documentation. You're never locked into us." },
  { q: "Which tools do you integrate with?", a: "Anything with an API — CRMs, inboxes, helpdesks, databases, and the major LLM providers. If it connects, we can automate around it." },
  { q: "Is my data secure?", a: "We follow least-privilege access, encrypt data in transit and at rest, and run a security review for enterprise engagements." },
  { q: "What if we need changes later?", a: "Growth and Enterprise plans include ongoing optimization. For one-time builds, we offer support retainers whenever you need them." },
];

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-[820px]">
        <div className="text-center">
          <Reveal as="p" className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ember">FAQ</Reveal>
          <Reveal as="h2" delay={60} className="mt-4 font-display text-[clamp(2rem,4.4vw,3.2rem)] font-bold leading-[1.05] tracking-[-0.025em] text-text">
            Questions, answered.
          </Reveal>
        </div>
        <Reveal className="mt-12 space-y-3">
          {ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="overflow-hidden rounded-2xl border border-line bg-surface">
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                >
                  <span className="font-display text-[1.05rem] font-semibold tracking-tight text-text">{item.q}</span>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-ember transition-transform duration-300 ${isOpen ? "rotate-45 bg-ember/10" : ""}`}>
                    <Plus className="h-4 w-4" />
                  </span>
                </button>
                <div className="grid transition-all duration-300 ease-out" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[0.96rem] text-muted">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
