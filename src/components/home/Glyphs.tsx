import type { CSSProperties } from "react";

/**
 * Tiny animated SVG glyphs — one per production system. Each is a miniature of
 * the concept (migration = cards swapping, observability = ECG + alert, etc).
 * Colour comes from `currentColor` (structure) and `var(--g)` (the live bit).
 */

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const live = "var(--g, var(--accent))";

const anim = (name: string, dur: number, delay = 0, extra = ""): CSSProperties => ({
  animation: `${name} ${dur}s ${extra || "linear"} ${delay}s infinite`,
});

function Migration() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <rect x="8" y="26" width="46" height="30" rx="5" {...S} opacity=".55" />
      <text x="14" y="45" fontSize="7.5" fill="currentColor" opacity=".7" fontFamily="var(--font-mono)">VISA</text>
      <rect x="106" y="26" width="46" height="30" rx="5" fill={live} />
      <text x="111" y="45" fontSize="7.5" fill="var(--bg)" fontFamily="var(--font-mono)">RuPay</text>
      <line x1="60" y1="41" x2="100" y2="41" {...S} strokeDasharray="2 4" opacity=".5" />
      {[0, 0.5, 1].map((d) => (
        <circle key={d} cx="60" cy="41" r="2.6" fill={live} style={{ ...anim("travel-x", 1.5, d), ["--travel" as string]: "40px" }} />
      ))}
    </svg>
  );
}

function Incident() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <path d="M4 50 H52 L60 50 L68 22 L78 72 L86 50 H156" {...S} opacity=".3" />
      <path d="M4 50 H52 L60 50 L68 22 L78 72 L86 50 H156" {...S} stroke={live} strokeWidth={2.2} strokeDasharray="38 200" style={anim("g-scan", 2.4)} />
      <circle cx="68" cy="22" r="4" fill={live} style={anim("blink", 1.2, 0, "steps(1)")} />
      <circle cx="68" cy="22" r="4" fill="none" stroke={live} style={{ ...anim("ping-ring", 1.6, 0, "ease-out"), transformOrigin: "68px 22px" }} />
    </svg>
  );
}

function Storage() {
  const rows = [
    { y: 18, w: 132 },
    { y: 40, w: 108 },
    { y: 62, w: 120 },
  ];
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      {rows.map((r, i) => (
        <g key={i}>
          <rect x="12" y={r.y} width={r.w} height="12" rx="6" {...S} opacity=".4" />
          <rect
            x="12"
            y={r.y}
            width={r.w}
            height="12"
            rx="6"
            fill={live}
            style={{ transformOrigin: "12px 0", transformBox: "fill-box", ...anim("bar-breathe", 2.6, i * 0.35, "ease-in-out") }}
          />
        </g>
      ))}
    </svg>
  );
}

function Performance() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <text x="8" y="26" fontSize="6.5" fill="currentColor" opacity=".55" fontFamily="var(--font-mono)">BEFORE</text>
      <line x1="8" y1="34" x2="152" y2="34" {...S} opacity=".3" />
      <circle cx="8" cy="34" r="3.5" fill="currentColor" opacity=".7" style={{ ...anim("travel-x", 3.2), ["--travel" as string]: "142px" }} />
      <text x="8" y="62" fontSize="6.5" fill="currentColor" opacity=".55" fontFamily="var(--font-mono)">AFTER</text>
      <line x1="8" y1="70" x2="152" y2="70" {...S} opacity=".3" />
      <circle cx="8" cy="70" r="3.5" fill={live} style={{ ...anim("travel-x", 1.4), ["--travel" as string]: "142px" }} />
    </svg>
  );
}

function Partner() {
  const sats = [
    [28, 20],
    [132, 20],
    [28, 70],
    [132, 70],
  ];
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      {sats.map(([x, y], i) => (
        <g key={i}>
          <line x1="80" y1="45" x2={x} y2={y} {...S} opacity=".35" />
          <line x1="80" y1="45" x2={x} y2={y} {...S} stroke={live} strokeWidth={2} strokeDasharray="6 60" style={anim("dash-flow", 1.6, i * 0.3)} />
          <circle cx={x} cy={y} r="6" {...S} />
        </g>
      ))}
      <circle cx="80" cy="45" r="11" fill={live} />
      <circle cx="80" cy="45" r="11" fill="none" stroke={live} style={{ ...anim("ping-ring", 2.2, 0, "ease-out"), transformOrigin: "80px 45px" }} />
    </svg>
  );
}

function Emi() {
  const xs = [18, 62, 106, 148];
  return (
    <svg viewBox="0 0 166 90" className="h-full w-full" aria-hidden>
      <line x1="18" y1="45" x2="148" y2="45" {...S} opacity=".35" />
      {xs.map((x, i) => (
        <circle key={x} cx={x} cy="45" r="8" {...(i === xs.length - 1 ? { fill: live } : S)} />
      ))}
      <rect x="10" y="36" width="16" height="10" rx="2" fill={live} style={{ ...anim("travel-x", 2.4), ["--travel" as string]: "122px" }} />
    </svg>
  );
}

function Rbac() {
  const cells = Array.from({ length: 12 }, (_, i) => i);
  const on = [0, 2, 3, 5, 6, 9, 10];
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      {cells.map((i) => {
        const x = 20 + (i % 4) * 34;
        const y = 8 + Math.floor(i / 4) * 26;
        const granted = on.includes(i);
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width="26"
            height="18"
            rx="4"
            {...(granted ? { fill: live } : S)}
            opacity={granted ? 1 : 0.4}
            style={granted ? anim("blink", 3.6, (i % 5) * 0.5, "steps(1)") : undefined}
          />
        );
      })}
    </svg>
  );
}

function Bi() {
  return (
    <svg viewBox="0 0 160 90" className="h-full w-full" aria-hidden>
      <rect x="10" y="14" width="76" height="14" rx="3" fill="currentColor" opacity=".25" />
      <rect x="20" y="36" width="56" height="14" rx="3" fill="currentColor" opacity=".45" />
      <rect x="30" y="58" width="36" height="14" rx="3" fill={live} />
      <path d="M100 70 L118 52 L132 60 L152 22" {...S} stroke={live} strokeWidth={2.2} strokeDasharray="120" style={anim("dash-flow", 2.8, 0, "ease-in-out")} />
      <circle cx="152" cy="22" r="3.5" fill={live} style={anim("blink", 1.4, 0, "steps(1)")} />
    </svg>
  );
}

export const GLYPHS: Record<string, () => React.JSX.Element> = {
  migration: Migration,
  incident: Incident,
  "db-optimization": Storage,
  performance: Performance,
  partner: Partner,
  emi: Emi,
  rbac: Rbac,
  bi: Bi,
};

export function GlyphStyles() {
  return (
    <style>{`
      @keyframes g-scan { from { stroke-dashoffset: 40; } to { stroke-dashoffset: -200; } }
    `}</style>
  );
}
