import type { FlowStep } from "@/data/projects";

/**
 * A looping motion graphic of a project's flow: the steps sit on a wave, a light runs along the
 * line, packets travel from step to step, and each step lights up in turn.
 * Pure SVG + CSS/SMIL, so it costs no JavaScript. Packets are hidden with reduced motion.
 */
export function FlowPreview({ steps, id, compact = false }: { steps: FlowStep[]; id: string; compact?: boolean }) {
  const W = 640;
  const H = 300;
  const n = steps.length;
  const pad = 70;
  const pts = steps.map((_, i) => {
    const x = pad + (i * (W - pad * 2)) / Math.max(1, n - 1);
    const y = H / 2 + Math.sin((i / Math.max(1, n - 1)) * Math.PI * 2 + 0.6) * 58;
    return { x, y };
  });
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 1; i < n; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const mx = (a.x + b.x) / 2;
    d += ` C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`;
  }
  const cycle = Math.max(4, n * 0.9);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="flow-svg block h-auto w-full" aria-hidden="true" style={{ ["--cycle" as string]: `${cycle}s` }}>
      <defs>
        <linearGradient id={`fg-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="var(--signal)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
        <pattern id={`dots-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="var(--line-2)" />
        </pattern>
      </defs>
      {!compact && <rect width={W} height={H} fill={`url(#dots-${id})`} opacity="0.5" />}
      <path d={d} fill="none" stroke="var(--line-2)" strokeWidth="1.5" strokeDasharray="3 6" />
      <path d={d} fill="none" stroke={`url(#fg-${id})`} strokeWidth="2.5" pathLength={1} className="flow-run" />
      {[0, 1, 2].map((k) => (
        <circle key={k} r="4" fill="var(--accent-2)" className="pk">
          <animateMotion dur={`${cycle}s`} begin={`${(k * cycle) / 3}s`} repeatCount="indefinite" path={d} />
        </circle>
      ))}
      {pts.map((p, i) => (
        <g key={steps[i].label} className="flow-node" style={{ ["--i" as string]: i, ["--n" as string]: n }}>
          <rect x={p.x - 11} y={p.y - 11} width="22" height="22" rx="4" className="fn-box" />
          <rect x={p.x - 4} y={p.y - 4} width="8" height="8" rx="1.5" className="fn-dot" />
          <text x={p.x} y={p.y + (i % 2 ? -26 : 38)} textAnchor="middle" className="fn-label">
            {steps[i].label}
          </text>
        </g>
      ))}
    </svg>
  );
}
