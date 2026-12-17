import { FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { profile } from "@/content/profile";

const tile =
  "tile flex h-[52px] items-center justify-center rounded-xl bg-glass text-sidebar-ink hover:bg-tile-hover";

/** Four pinned tiles in one row: GitHub, LinkedIn, Email, Resume. */
export default function PinnedTiles() {
  const { links } = profile;
  return (
    <ul className="grid grid-cols-4 gap-2" aria-label="Pinned links">
      <li>
        <a className={tile} href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
          <GithubIcon size={20} />
        </a>
      </li>
      <li>
        <a className={tile} href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
          <LinkedinIcon size={20} className="text-[#2B67C9]" />
        </a>
      </li>
      <li>
        <a className={tile} href={`mailto:${links.email}`} aria-label={`Email ${links.email}`}>
          <Mail size={20} className="text-[#C9412F]" aria-hidden="true" />
        </a>
      </li>
      <li>
        <a className={tile} href={links.resume} download aria-label="Download resume (PDF)">
          <FileDown size={20} aria-hidden="true" />
        </a>
      </li>
    </ul>
  );
}
