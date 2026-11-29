"use client";

import { useEffect, useMemo, useState } from "react";

type NodeId = "you" | "planner" | "router" | "research" | "coder" | "executor" | "memory";

const NODES: Record<NodeId, { x: number; y: number; label: string; role: string }> = {
  you: { x: 92, y: 92, label: "You", role: "Gives the goal and approves anything that touches the computer." },
  planner: { x: 268, y: 48, label: "Planner", role: "Breaks a goal into tasks and decides who does what." },
  router: { x: 440, y: 120, label: "Model router", role: "Sends each task to a local Ollama model or a cloud model." },
  research: { x: 450, y: 306, label: "Research agent", role: "Finds and summarises information, saves it to memory." },
  coder: { x: 262, y: 392, label: "Coding agent", role: "Writes and changes code through OpenCode." },
  executor: { x: 72, y: 300, label: "Executor", role: "Runs commands and renders, only after permission." },
  memory: { x: 260, y: 220, label: "Shared memory", role: "One context every agent reads from and writes to." },
};

const STEPS: { from: NodeId; to: NodeId; verb: string; text: string }[] = [
  { from: "you", to: "planner", verb: "goal", text: "Turn today's script into a 60-second short" },
  { from: "planner", to: "memory", verb: "plan", text: "3 tasks written to shared memory" },
  { from: "planner", to: "router", verb: "route", text: "Drafting goes to a local model" },
  { from: "research", to: "memory", verb: "task", text: "Sources and facts saved" },
  { from: "coder", to: "executor", verb: "task", text: "Scenes 1 to 6 ready to render" },
  { from: "executor", to: "you", verb: "ask", text: "Allow writing to the renders folder?" },
  { from: "planner", to: "you", verb: "done", text: "Short is ready for your review" },
];

const ORDER: NodeId[] = ["you", "planner", "router", "research", "coder", "executor"];

export function HeroMesh() {
  const [step, setStep] = useState(0);
  const [focus, setFocus] = useState<NodeId | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (reduced || focus) return;
    const t = window.setInterval(() => setStep((s) => (s + 1) % STEPS.length), 2400);
    return () => window.clearInterval(t);
  }, [reduced, focus]);

  const active = STEPS[step];
  const log = useMemo(() => {
    const out = [];
    for (let i = 3; i >= 0; i--) out.push({ ...STEPS[(step - i + STEPS.length) % STEPS.length], age: i });
    return out;
  }, [step]);

  const isLit = (id: NodeId) => (focus ? focus === id : active.from === id || active.to === id);
  const a = NODES[active.from];
  const b = NODES[active.to];

  return (
    <figure className="relative w-full" aria-label="Illustration of how agents hand off work in AgenticOS">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-[color-mix(in_srgb,var(--panel)_70%,transparent)] backdrop-blur-sm">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="text-[0.8rem] text-text-2">An AgenticOS run, illustrated</span>
          <span className="font-mono text-[0.72rem] text-text-3">
            step {step + 1}/{STEPS.length}
          </span>
        </div>

        <svg viewBox="0 0 520 440" className="block h-auto w-full" role="img" aria-labelledby="mesh-title">
          <title id="mesh-title">Agents connected through a shared memory core</title>
          <defs>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* ring */}
          {ORDER.map((id, i) => {
            const n = NODES[id];
            const m = NODES[ORDER[(i + 1) % ORDER.length]];
            return <line key={`r-${id}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke="var(--line)" strokeWidth="1" />;
          })}
          {/* spokes */}
          {ORDER.map((id) => {
            const n = NODES[id];
            const lit = isLit(id);
            return (
              <line
                key={`s-${id}`}
                x1={n.x}
                y1={n.y}
                x2={NODES.memory.x}
                y2={NODES.memory.y}
                stroke={lit ? "var(--line-2)" : "var(--line)"}
                strokeWidth="1"
              />
            );
          })}

          {/* active hand-off */}
          {!focus && (
            <line
              key={`a-${step}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="var(--signal)"
              strokeWidth="2"
              strokeLinecap="round"
              className="mesh-flow"
            />
          )}

          {/* core */}
          <circle cx={NODES.memory.x} cy={NODES.memory.y} r="70" fill="url(#coreGlow)" />
          <circle cx={NODES.memory.x} cy={NODES.memory.y} r="30" fill="none" stroke="var(--accent)" className="core-ring" />
          <g
            tabIndex={0}
            role="button"
            aria-label={`${NODES.memory.label}: ${NODES.memory.role}`}
            onMouseEnter={() => setFocus("memory")}
            onMouseLeave={() => setFocus(null)}
            onFocus={() => setFocus("memory")}
            onBlur={() => setFocus(null)}
            className="cursor-default outline-none"
          >
            <rect x={NODES.memory.x - 26} y={NODES.memory.y - 26} width="52" height="52" rx="10" fill="var(--bg-2)" stroke="var(--accent)" strokeWidth="1.5" />
            <rect x={NODES.memory.x - 7} y={NODES.memory.y - 7} width="14" height="14" rx="2.5" fill="var(--accent)" />
            <text x={NODES.memory.x} y={NODES.memory.y + 48} textAnchor="middle" className="fill-text font-display" fontSize="14" fontWeight="600">
              Shared memory
            </text>
          </g>

          {ORDER.map((id) => {
            const n = NODES[id];
            const lit = isLit(id);
            return (
              <g
                key={id}
                tabIndex={0}
                role="button"
                aria-label={`${n.label}: ${n.role}`}
                onMouseEnter={() => setFocus(id)}
                onMouseLeave={() => setFocus(null)}
                onFocus={() => setFocus(id)}
                onBlur={() => setFocus(null)}
                className="cursor-default outline-none"
              >
                <rect
                  x={n.x - 15}
                  y={n.y - 15}
                  width="30"
                  height="30"
                  rx="7"
                  fill="var(--bg-2)"
                  stroke={lit ? "var(--signal)" : "var(--line-2)"}
                  strokeWidth={lit ? 1.8 : 1}
                  style={{ transition: "stroke .3s" }}
                />
                <rect x={n.x - 4} y={n.y - 4} width="8" height="8" rx="1.5" fill={lit ? "var(--signal)" : "var(--text-3)"} style={{ transition: "fill .3s" }} />
                <text
                  x={n.x}
                  y={n.y + (n.y < 220 ? -24 : 34)}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="500"
                  className={lit ? "fill-text" : "fill-[var(--text-2)]"}
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="border-t border-line px-4 py-3 font-mono text-[0.74rem] leading-6" aria-live="polite">
          {focus ? (
            <p className="text-text">
              <span className="text-accent-2">{NODES[focus].label}</span>
              <span className="text-text-2"> {NODES[focus].role}</span>
            </p>
          ) : (
            <ol>
              {log.map((l) => (
                <li
                  key={`${l.verb}-${l.text}`}
                  className="flex gap-3 truncate"
                  style={{ opacity: l.age === 0 ? 1 : 0.62 - l.age * 0.14 }}
                >
                  <span className={l.age === 0 ? "text-signal" : "text-text-3"}>{l.verb.padEnd(5, " ")}</span>
                  <span className="truncate text-text-2">
                    <span className="text-text">{NODES[l.from].label}</span> to {NODES[l.to].label.toLowerCase()}: {l.text}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
      <figcaption className="mt-3 text-[0.78rem] text-text-3">
        A diagram of the idea, not live data. Hover or tab through the agents to see what each one does.
      </figcaption>
    </figure>
  );
}
