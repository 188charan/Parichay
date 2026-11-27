import type { CSSProperties } from "react";

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const a = (name: string, dur: number, delay = 0, timing = "linear"): CSSProperties => ({
  animation: `${name} ${dur}s ${timing} ${delay}s infinite`,
});

/** AI Dynamic Form Intelligence — PDF → parallel agents → validator → form. */
export function AiVisual() {
  const agents = [
    { y: 34, label: "TEXT" },
    { y: 104, label: "CHECKBOX" },
    { y: 174, label: "DATE+SIGN" },
  ];
  return (
    <svg viewBox="0 0 420 240" className="h-full w-full" aria-hidden>
      {/* pdf */}
      <rect x="10" y="62" width="58" height="76" rx="6" {...S} />
      {[78, 90, 102, 114].map((y) => (
        <line key={y} x1="20" y1={y} x2="58" y2={y} {...S} opacity=".4" />
      ))}
      <text x="16" y="154" fontSize="8" fill="currentColor" fontFamily="var(--font-mono)">PDF</text>

      {agents.map((g, i) => (
        <g key={g.label}>
          <path d={`M68 100 C 120 100, 120 ${g.y + 16}, 168 ${g.y + 16}`} {...S} opacity=".3" />
          <path d={`M68 100 C 120 100, 120 ${g.y + 16}, 168 ${g.y + 16}`} {...S} stroke="var(--accent)" strokeWidth={2.4} strokeDasharray="10 200" style={{ ...a("dash-flow", 2.2, i * 0.35), strokeDashoffset: 0 }} />
          <rect x="168" y={g.y} width="82" height="32" rx="8" {...S} />
          <text x="178" y={g.y + 20} fontSize="8.5" fill="currentColor" fontFamily="var(--font-mono)">{g.label}</text>
          <path d={`M250 ${g.y + 16} C 290 ${g.y + 16}, 290 120, 322 120`} {...S} opacity=".3" />
          <circle cx="250" cy={g.y + 16} r="3" fill="var(--accent)" style={{ ...a("blink", 1.2, i * 0.3, "steps(1)") }} />
        </g>
      ))}

      <circle cx="338" cy="120" r="26" fill="var(--accent)" />
      <path d="M326 120 l8 8 l16 -16" stroke="var(--bg)" strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="338" cy="120" r="26" fill="none" stroke="var(--accent)" style={{ ...a("ping-ring", 2.2, 0, "ease-out"), transformOrigin: "338px 120px" }} />
      <text x="310" y="166" fontSize="8" fill="currentColor" fontFamily="var(--font-mono)">VALIDATOR</text>
    </svg>
  );
}

/** Aadhaar — face + voice flows converge into verification. */
export function AadhaarVisual() {
  const bars = Array.from({ length: 15 }, (_, i) => i);
  return (
    <svg viewBox="0 0 420 240" className="h-full w-full" aria-hidden>
      {/* face */}
      <ellipse cx="82" cy="70" rx="34" ry="42" {...S} />
      <circle cx="70" cy="62" r="3" fill="currentColor" />
      <circle cx="94" cy="62" r="3" fill="currentColor" />
      <path d="M68 84 q14 10 28 0" {...S} />
      <line x1="40" y1="30" x2="124" y2="30" stroke="var(--accent)" strokeWidth="2.4" style={a("scan-y", 2.4, 0, "ease-in-out")} />
      <text x="52" y="132" fontSize="8" fill="currentColor" fontFamily="var(--font-mono)">FACE · 95%</text>

      {/* voice */}
      <g transform="translate(38 168)">
        {bars.map((i) => (
          <rect
            key={i}
            x={i * 6.4}
            y={-14}
            width="3.2"
            height="28"
            rx="1.6"
            fill="currentColor"
            opacity=".85"
            style={{ transformBox: "fill-box", transformOrigin: "center", ...a("wave", 0.9 + (i % 4) * 0.18, i * 0.05, "ease-in-out") }}
          />
        ))}
      </g>
      <text x="38" y="216" fontSize="8" fill="currentColor" fontFamily="var(--font-mono)">VOICE · 92%</text>

      {/* converge */}
      <path d="M130 70 C 200 70, 220 118, 282 118" {...S} opacity=".35" />
      <path d="M140 168 C 200 168, 220 122, 282 122" {...S} opacity=".35" />
      <circle r="3.5" fill="var(--accent)" style={{ offsetPath: "path('M130 70 C 200 70, 220 118, 282 118')", ...a("travel-path", 2, 0, "ease-in-out") }} />
      <circle r="3.5" fill="var(--accent)" style={{ offsetPath: "path('M140 168 C 200 168, 220 122, 282 122')", ...a("travel-path", 2, 0.5, "ease-in-out") }} />
      <circle cx="324" cy="120" r="34" fill="var(--accent)" />
      <path d="M308 120 l11 11 l22 -22" stroke="var(--bg)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="290" y="176" fontSize="8" fill="currentColor" fontFamily="var(--font-mono)">VERIFIED</text>
    </svg>
  );
}

/** Annamrutha — donor → food → NGO → volunteer → delivery. */
export function AnnaVisual() {
  const nodes = [
    { x: 34, y: 170, t: "DONOR" },
    { x: 110, y: 96, t: "FOOD" },
    { x: 206, y: 150, t: "NGO" },
    { x: 296, y: 78, t: "VOLUNTEER" },
    { x: 380, y: 140, t: "DELIVERY" },
  ];
  const d = "M34 170 C 60 170, 80 96, 110 96 S 170 150, 206 150 S 262 78, 296 78 S 350 140, 380 140";
  return (
    <svg viewBox="0 0 420 240" className="h-full w-full" aria-hidden>
      <path d={d} {...S} strokeDasharray="3 8" opacity=".5" />
      <path d={d} {...S} stroke="var(--accent)" strokeWidth={3} strokeDasharray="1" pathLength={1} style={a("draw-loop", 5, 0, "ease-in-out")} />
      {nodes.map((n, i) => (
        <g key={n.t}>
          <circle cx={n.x} cy={n.y} r="11" fill="var(--bg)" stroke="currentColor" strokeWidth="1.8" />
          <circle cx={n.x} cy={n.y} r="4.5" fill="var(--accent)" style={a("blink", 5, i * 0.9, "steps(1)")} />
          <text x={n.x} y={n.y + (i % 2 ? -20 : 28)} textAnchor="middle" fontSize="8" fill="currentColor" fontFamily="var(--font-mono)">{n.t}</text>
        </g>
      ))}
      <circle r="6" fill="var(--accent)" style={{ offsetPath: `path('${d}')`, ...a("travel-path", 5, 0, "ease-in-out") }} />
    </svg>
  );
}

export function ProjectVisualStyles() {
  return (
    <style>{`
      @keyframes scan-y { 0%,100% { transform: translateY(0); } 50% { transform: translateY(80px); } }
      @keyframes wave { 0%,100% { transform: scaleY(.25); } 50% { transform: scaleY(1); } }
      @keyframes travel-path { from { offset-distance: 0%; opacity: 0; } 10%,90% { opacity: 1; } to { offset-distance: 100%; opacity: 0; } }
      @keyframes draw-loop { 0% { stroke-dashoffset: 1; } 70%,100% { stroke-dashoffset: 0; } }
    `}</style>
  );
}
