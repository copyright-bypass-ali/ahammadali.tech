// The architecture Ali designs his agent systems around, drawn as layers.
const layers = [
  {
    name: "Interfaces",
    items: ["Desktop app", "Telegram assistant", "REST API"],
    note: "Where goals come in and results go out.",
  },
  {
    name: "Planner",
    items: ["Goal to tasks", "Task lifecycle", "Delegation"],
    note: "Turns a goal into tasks with owners and states.",
  },
  {
    name: "Model router",
    items: ["Local models on Ollama", "Cloud models", "Per-task choice"],
    note: "Picks the model that fits the task, its cost and its privacy needs.",
  },
  {
    name: "Specialist agents",
    items: ["Coding (OpenCode)", "Research", "Execution", "Media"],
    note: "Each agent is good at one kind of work.",
  },
  {
    name: "Permission gate",
    items: ["Files", "Terminal", "Apps and browser"],
    note: "Nothing touches the computer until the person allows it.",
  },
];

export function AgentStack() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_18rem]">
      <div className="relative">
      <svg data-draw className="rail-svg pointer-events-none absolute -left-5 top-0 hidden h-full w-3 lg:block" viewBox="0 0 12 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M6 0 V100" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol className="grid gap-2" aria-label="Layers of an agentic system" data-rise>
        {layers.map((l, i) => (
          <li key={l.name} className="grid gap-3 rounded-xl border border-line bg-panel p-4 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-6 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[0.72rem] text-text-3">L{i + 1}</span>
              <span className="t-h3 text-[1.05rem] text-text">{l.name}</span>
            </div>
            <div>
              <ul className="flex flex-wrap gap-1.5">
                {l.items.map((it) => (
                  <li key={it} className="tag">{it}</li>
                ))}
              </ul>
              <p className="mt-2 text-[0.86rem] text-text-2">{l.note}</p>
            </div>
          </li>
        ))}
      </ol>
      </div>
      {/* shared memory spans every layer */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-xl border border-accent/60 bg-[color-mix(in_srgb,var(--accent)_9%,var(--panel))] p-5">
        <div>
          <span className="block h-3 w-3 rounded-[3px] bg-accent" aria-hidden="true" />
          <p className="t-h3 mt-4 text-xl text-text">Shared memory</p>
          <p className="mt-2 text-[0.9rem] leading-6 text-text-2">
            Runs alongside every layer. Goals, plans, findings and results live in one place, so any agent can pick up where another left off.
          </p>
        </div>
        <ul className="mt-6 grid gap-1.5 text-[0.82rem] text-text-2">
          <li>Context for every agent</li>
          <li>Task history and state</li>
          <li>Facts and files found on the way</li>
        </ul>
      </div>
    </div>
  );
}
