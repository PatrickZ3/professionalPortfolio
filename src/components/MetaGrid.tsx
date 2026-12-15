import { Globe } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import type { Project } from "@/content/projects";

function Cell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 bg-white p-4 sm:p-5">
      <dt className="text-[13px] text-muted">{label}</dt>
      <dd className="font-semibold text-ink">{children}</dd>
    </div>
  );
}

/** Status · Type · Built with · Links, in one bordered row (2×2 on small screens). */
export default function MetaGrid({ project }: { project: Project }) {
  const { website, github } = project.links;

  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-[0.8fr_1fr_1.35fr_1fr]">
      <Cell label="Status">{project.status}</Cell>
      <Cell label="Type">{project.type}</Cell>
      <Cell label="Built with">{project.stack.join(", ")}</Cell>
      <div className="flex flex-col gap-1 bg-white p-4 sm:p-5">
        <dt className="sr-only">Links</dt>
        <dd className="flex flex-wrap items-start gap-2">
          {website && (
            <a
              href={website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-[9px] bg-ink px-3.5 text-[15px] font-semibold text-white hover:bg-ink-2"
            >
              <Globe size={16} aria-hidden="true" />
              Website
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-[9px] border border-line bg-white px-3.5 text-[15px] font-semibold text-ink hover:border-[#C9CDD6] hover:bg-[#F6F7F9]"
            >
              <GithubIcon size={16} />
              GitHub
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </dd>
      </div>
    </dl>
  );
}
