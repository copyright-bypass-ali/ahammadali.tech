import type { ProjectStatus } from "@/data/projects";

const colour: Record<ProjectStatus, string> = {
  Built: "var(--ok)",
  "Live pilot": "var(--ok)",
  "In development": "var(--accent)",
  Experimental: "var(--signal)",
  Exploring: "var(--text-3)",
};

export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="status" style={{ ["--status" as string]: colour[status] }}>
      {status}
    </span>
  );
}
