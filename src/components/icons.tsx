import type { SVGProps, ReactElement } from "react";

type Icon = (props: SVGProps<SVGSVGElement>) => ReactElement;

const base = (props: SVGProps<SVGSVGElement>) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

export const ArrowRight: Icon = (p) => (<svg {...base(p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const ArrowUpRight: Icon = (p) => (<svg {...base(p)}><path d="M7 17 17 7M8 7h9v9" /></svg>);
export const ChevronDown: Icon = (p) => (<svg {...base(p)}><path d="m6 9 6 6 6-6" /></svg>);
export const Menu: Icon = (p) => (<svg {...base(p)}><path d="M3 6h18M3 12h18M3 18h18" /></svg>);
export const Close: Icon = (p) => (<svg {...base(p)}><path d="M18 6 6 18M6 6l12 12" /></svg>);
export const Check: Icon = (p) => (<svg {...base(p)} strokeWidth={2.2}><path d="M20 6 9 17l-5-5" /></svg>);
export const Cross: Icon = (p) => (<svg {...base(p)} strokeWidth={2.2}><path d="M18 6 6 18M6 6l12 12" /></svg>);
export const Plus: Icon = (p) => (<svg {...base(p)} strokeWidth={2.2}><path d="M12 5v14M5 12h14" /></svg>);
export const Star: Icon = (p) => (<svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2Z" /></svg>);

export const Bot: Icon = (p) => (<svg {...base(p)}><rect x="4" y="8" width="16" height="11" rx="3" /><path d="M12 8V4M9 13h.01M15 13h.01M9 16h6" /><path d="M2 12v3M22 12v3" /></svg>);
export const Workflow: Icon = (p) => (<svg {...base(p)}><rect x="3" y="3" width="6" height="6" rx="1.5" /><rect x="15" y="15" width="6" height="6" rx="1.5" /><path d="M9 6h4a2 2 0 0 1 2 2v8" /></svg>);
export const Spark: Icon = (p) => (<svg {...base(p)}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" /></svg>);
export const Gauge: Icon = (p) => (<svg {...base(p)}><path d="M12 13a9 9 0 1 0-9-9" transform="rotate(0)" /><path d="M3 13a9 9 0 0 1 18 0" /><path d="M12 13l4-3" /></svg>);
export const Shield: Icon = (p) => (<svg {...base(p)}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-4" /></svg>);
export const Clock: Icon = (p) => (<svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
export const Users: Icon = (p) => (<svg {...base(p)}><path d="M16 21v-2a4 4 0 0 0-8 0v2" /><circle cx="12" cy="7" r="4" /></svg>);

export const XSocial: Icon = (p) => (<svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.5 8.6L23.3 22h-6.9l-5.4-7-6.2 7H1.7l8-9.2L.9 2h7.1l4.9 6.5L18.9 2Zm-1.2 18h1.9L7.1 4H5.1l12.6 16Z" /></svg>);
export const LinkedIn: Icon = (p) => (<svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.5 8h4V24h-4V8Zm7.5 0h3.8v2.2h.05c.53-1 1.83-2.2 3.77-2.2 4 0 4.75 2.65 4.75 6.1V24h-4v-7.1c0-1.7 0-3.9-2.37-3.9-2.38 0-2.75 1.85-2.75 3.77V24h-4V8Z" /></svg>);
export const YouTube: Icon = (p) => (<svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.5 31 31 0 0 0-.4-4.5ZM9.8 15.3V8.7l5.7 3.3-5.7 3.3Z" /></svg>);

/** Brand mark — a forge spark / flow glyph. */
export const Logo: Icon = (p) => (
  <svg {...p} viewBox="0 0 28 28" fill="none" aria-hidden="true">
    <rect width="28" height="28" rx="8" fill="currentColor" opacity="0.14" />
    <path d="M9 19c0-5.5 2.2-9 6-10-1 2.2-.6 3.8 1 5 2 1.5 3 3.2 2 5.5-.9 2-2.9 3.2-5 2.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
