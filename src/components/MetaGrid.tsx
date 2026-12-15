import type { Project } from "@/content/projects";

function Cell({ label, children, wide = false }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={`flex flex-col gap-1 bg-surface px-5 py-4 ${wide ? "col-span-2 sm:col-span-1" : ""}`}>
      <dt className="text-[13px] text-muted">{label}</dt>
      <dd className="font-semibold text-ink sm:whitespace-nowrap">{children}</dd>
    </div>
  );
}

/**
 * Status · Type · Built with, in one bordered row. Columns size to their
 * content so "Built with" stays on one line; on phones it drops to its own row.
 */
export default function MetaGrid({ project }: { project: Project }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-[auto_auto_minmax(0,1fr)]">
      <Cell label="Status">{project.status}</Cell>
      <Cell label="Type">{project.type}</Cell>
      <Cell label="Built with" wide>
        {project.stack.join(", ")}
      </Cell>
    </dl>
  );
}
