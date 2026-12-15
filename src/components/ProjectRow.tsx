import Link from "next/link";
import LetterSquare from "@/components/LetterSquare";
import type { Project } from "@/content/projects";

/** One row on /projects: letter square, name + one line, status pill. */
export default function ProjectRow({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="project-row flex items-center gap-4 px-4 py-3.5 hover:bg-[#F6F7F9] sm:px-5"
    >
      <LetterSquare letter={project.letter} color={project.color} size={36} />
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-ink">{project.name}</span>
        <span className="block truncate text-[15px] text-muted">{project.short}</span>
      </span>
      <span className="shrink-0 rounded-full bg-line-2 px-2.5 py-1 text-[13px] font-semibold text-ink-2">
        {project.status}
      </span>
    </Link>
  );
}
