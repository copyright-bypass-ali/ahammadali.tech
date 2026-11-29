/**
 * Animated diagram of Tweak's production loop, drawn from the project plan:
 * a channel profile feeds the orchestrator, which calls eight specialist agents in turn; each
 * result lands in the ready-to-publish folder, and ratings loop back to improve the harness.
 * The loop runs on SVG SMIL so every part stays in sync; MotionRoot pauses it for reduced motion.
 * Two layouts: wide (tablet and desktop) and tall (phones).
 */

const AGENTS = [
  { name: "Research", sub: "viral concepts" },
  { name: "Script", sub: "narration + scenes" },
  { name: "Footage", sub: "free-licensed" },
  { name: "Voice", sub: "Kokoro TTS" },
  { name: "Edit", sub: "Remotion + FFmpeg" },
  { name: "Thumbnail", sub: "concept + image" },
  { name: "SEO", sub: "titles + tags" },
  { name: "Policy", sub: "compliance gate" },
];

// file appears after agent index `after`
const FILES = [
  { name: "script.md", after: 1 },
  { name: "assets/", after: 2 },
  { name: "voice.wav", after: 3 },
  { name: "video.mp4", after: 4 },
  { name: "thumbnail.jpg", after: 5 },
  { name: "metadata.json", after: 6 },
];

const SLOT = 2; // seconds per agent
const CYCLE = AGENTS.length * SLOT + 3; // + time to show "ready"

type Box = { x: number; y: number; w: number; h: number };
type Layout = {
  W: number;
  H: number;
  channel: Box;
  orch: Box;
  agents: Box[];
  out: Box;
  links: string[]; // orchestrator -> agent
  chanLink: string;
  outLink: string;
  loop: string;
  loopLabel: { x: number; y: number };
};

const r = (b: Box) => ({ x: b.x, y: b.y, width: b.w, height: b.h });
const cx = (b: Box) => b.x + b.w / 2;
const cy = (b: Box) => b.y + b.h / 2;

function wide(): Layout {
  const channel = { x: 20, y: 248, w: 160, h: 104 };
  const orch = { x: 420, y: 258, w: 180, h: 84 };
  const xs = [250, 390, 530, 670];
  const agents = [
    ...xs.map((x) => ({ x, y: 70, w: 128, h: 58 })),
    ...xs.map((x) => ({ x, y: 472, w: 128, h: 58 })),
  ];
  const out = { x: 860, y: 168, w: 220, h: 264 };
  const links = agents.map((a, i) => {
    const top = i < 4;
    const sx = cx(orch);
    const sy = top ? orch.y : orch.y + orch.h;
    const ex = cx(a);
    const ey = top ? a.y + a.h : a.y;
    const my = (sy + ey) / 2;
    return `M${sx},${sy} C${sx},${my} ${ex},${my} ${ex},${ey}`;
  });
  return {
    W: 1100,
    H: 600,
    channel,
    orch,
    agents,
    out,
    links,
    chanLink: `M${channel.x + channel.w},${cy(channel)} L${orch.x},${cy(orch)}`,
    outLink: `M${orch.x + orch.w},${cy(orch)} L${out.x},${cy(orch)}`,
    loop: `M${cx(out)},${out.y} C${cx(out)},20 ${cx(out) - 120},22 ${cx(out) - 260},22 L${cx(channel) + 120},22 C${cx(channel)},22 ${cx(channel)},60 ${cx(channel)},${channel.y}`,
    loopLabel: { x: 560, y: 34 },
  };
}

function tall(): Layout {
  const channel = { x: 120, y: 30, w: 180, h: 80 };
  const orch = { x: 135, y: 390, w: 150, h: 70 };
  const rows = [170, 290, 500, 620];
  const agents: Box[] = [];
  AGENTS.forEach((_, i) => {
    const left = i % 2 === 0;
    agents.push({ x: left ? 16 : 284, y: rows[Math.floor(i / 2)], w: 120, h: 56 });
  });
  const out = { x: 70, y: 740, w: 280, h: 250 };
  const links = agents.map((a, i) => {
    const left = i % 2 === 0;
    const sx = left ? orch.x : orch.x + orch.w;
    const sy = cy(orch);
    const ex = left ? a.x + a.w : a.x;
    const ey = cy(a);
    const mx = (sx + ex) / 2;
    return `M${sx},${sy} C${mx},${sy} ${mx},${ey} ${ex},${ey}`;
  });
  return {
    W: 420,
    H: 1010,
    channel,
    orch,
    agents,
    out,
    links,
    chanLink: `M${cx(channel)},${channel.y + channel.h} L${cx(orch)},${orch.y}`,
    outLink: `M${cx(orch)},${orch.y + orch.h} L${cx(orch)},${out.y}`,
    loop: `M${out.x},${cy(out)} C8,${cy(out)} 8,${cy(out) - 40} 8,${cy(out) - 120} L8,110 C8,70 40,${cy(channel)} ${channel.x},${cy(channel)}`,
    loopLabel: { x: 210, y: 0 },
  };
}

function Diagram({ L, id, className }: { L: Layout; id: string; className: string }) {
  const k = (t: number) => (t / CYCLE).toFixed(4);
  return (
    <svg viewBox={`0 0 ${L.W} ${L.H}`} className={`tp-svg ${className}`} role="img" aria-labelledby={`${id}-t`}>
      <title id={`${id}-t`}>
        Tweak&apos;s production loop: a channel profile feeds the orchestrator, which runs eight specialist agents in turn and
        collects their results in a ready-to-publish folder that the owner reviews and uploads by hand.
      </title>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" x2="1">
          <stop offset="0" stopColor="var(--signal)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
      </defs>

      {/* self-improvement loop */}
      <path d={L.loop} className="tp-loop" fill="none" />
      <text x={L.loopLabel.x} y={L.loopLabel.y + 14} textAnchor="middle" className="tp-loop-label" style={L.W < 600 ? { display: "none" } : undefined}>
        ratings → lessons → a better harness
      </text>

      {/* static links */}
      <g data-draw>
        <path d={L.chanLink} className="tp-link" />
        <path d={L.outLink} className="tp-link" />
        {L.links.map((d, i) => (
          <path key={i} d={d} className="tp-link" />
        ))}
      </g>

      {/* traveling packets: out to the agent, then back with the result */}
      {L.links.map((d, i) => {
        const t0 = i * SLOT;
        const kt = `0;${k(t0)};${k(t0 + 0.7)};${k(t0 + 1.2)};${k(t0 + 1.9)};1`;
        return (
          <circle key={i} r="5" className="tp-packet" opacity="0">
            <animateMotion dur={`${CYCLE}s`} repeatCount="indefinite" path={d} keyPoints="0;0;1;1;0;0" keyTimes={kt} calcMode="linear" />
            <animate attributeName="opacity" dur={`${CYCLE}s`} repeatCount="indefinite" values="0;1;1;1;1;0" keyTimes={kt} />
          </circle>
        );
      })}
      <circle r="4" className="tp-packet tp-packet-cool">
        <animateMotion dur={`${CYCLE}s`} repeatCount="indefinite" path={L.chanLink} keyPoints="0;1;1" keyTimes={`0;${k(1)};1`} calcMode="linear" />
      </circle>

      {/* channel profile */}
      <g>
        <rect {...r(L.channel)} rx="12" className="tp-card" />
        <text x={L.channel.x + 14} y={L.channel.y + 24} className="tp-kicker">CHANNEL PROFILE</text>
        {["brand rules", "hook formulas", "voice", "banned topics"].slice(0, L.W < 600 ? 2 : 4).map((t, i) => (
          <text key={t} x={L.channel.x + 14} y={L.channel.y + 46 + i * 15} className="tp-small">
            {t}
          </text>
        ))}
      </g>

      {/* orchestrator */}
      <g>
        <rect x={L.orch.x - 8} y={L.orch.y - 8} width={L.orch.w + 16} height={L.orch.h + 16} rx="20" className="tp-orch-ring" />
        <rect {...r(L.orch)} rx="14" className="tp-orch" />
        <text x={cx(L.orch)} y={cy(L.orch) - 4} textAnchor="middle" className="tp-orch-name">
          Orchestrator
        </text>
        <text x={cx(L.orch)} y={cy(L.orch) + 16} textAnchor="middle" className="tp-orch-sub">
          decides who runs next
        </text>
      </g>

      {/* agents */}
      {AGENTS.map((a, i) => {
        const b = L.agents[i];
        const t0 = i * SLOT;
        const kt = `0;${k(t0 + 0.6)};${k(t0 + 0.75)};${k(t0 + 1.4)};${k(t0 + 1.9)};1`;
        return (
          <g key={a.name}>
            <rect {...r(b)} rx="10" className="tp-agent" />
            <rect {...r(b)} rx="10" className="tp-agent-on" opacity="0">
              <animate attributeName="opacity" dur={`${CYCLE}s`} repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes={kt} />
            </rect>
            <rect x={b.x + 10} y={b.y + 10} width="7" height="7" rx="1.5" className="tp-agent-dot" />
            <text x={b.x + 24} y={b.y + 18} className="tp-agent-name">
              {a.name}
            </text>
            <text x={b.x + 10} y={b.y + 40} className="tp-small">
              {a.sub}
            </text>
          </g>
        );
      })}

      {/* ready-to-publish folder */}
      <g>
        <rect {...r(L.out)} rx="14" className="tp-card" />
        <text x={L.out.x + 16} y={L.out.y + 26} className="tp-kicker">READY-TO-PUBLISH FOLDER</text>
        {FILES.map((f, i) => {
          const t = (f.after + 1) * SLOT - 0.1;
          const y = L.out.y + 52 + i * 26;
          return (
            <g key={f.name} opacity="0.18">
              <animate attributeName="opacity" dur={`${CYCLE}s`} repeatCount="indefinite" values="0.18;0.18;1;1;0.18" keyTimes={`0;${k(t)};${k(t + 0.3)};${k(CYCLE - 0.4)};1`} />
              <rect x={L.out.x + 16} y={y - 11} width="12" height="14" rx="2" className="tp-file-ic" />
              <text x={L.out.x + 36} y={y} className="tp-file">
                {f.name}
              </text>
            </g>
          );
        })}
        <g opacity="0">
          <animate attributeName="opacity" dur={`${CYCLE}s`} repeatCount="indefinite" values="0;0;1;1;0" keyTimes={`0;${k(AGENTS.length * SLOT)};${k(AGENTS.length * SLOT + 0.3)};${k(CYCLE - 0.4)};1`} />
          <rect x={L.out.x + 16} y={L.out.y + L.out.h - 52} width={L.out.w - 32} height="36" rx="18" className="tp-ready" />
          <text x={cx(L.out)} y={L.out.y + L.out.h - 29} textAnchor="middle" className="tp-ready-t">
            Ready for owner review
          </text>
        </g>
      </g>
    </svg>
  );
}

export function TweakPipeline({ id = "tp" }: { id?: string }) {
  return (
    <figure className="tp">
      <Diagram L={wide()} id={`${id}-w`} className="hidden md:block" />
      <Diagram L={tall()} id={`${id}-t`} className="md:hidden" />
    </figure>
  );
}
