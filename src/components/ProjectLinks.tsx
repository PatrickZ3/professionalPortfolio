import { Globe } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import type { Project } from "@/content/projects";

/** Website (solid) and GitHub (outlined) buttons, side by side. A missing URL hides its button. */
export default function ProjectLinks({ project }: { project: Project }) {
  const { website, github } = project.links;
  if (!website && !github) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {website && (
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-[10px] bg-ink px-4 text-[15px] font-semibold text-on-ink hover:bg-ink-2"
        >
          <Globe size={17} aria-hidden="true" />
          Website
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-line bg-surface px-4 text-[15px] font-semibold text-ink hover:border-line-strong hover:bg-hover"
        >
          <GithubIcon size={17} />
          GitHub
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}
