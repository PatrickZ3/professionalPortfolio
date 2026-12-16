import { Folder } from "lucide-react";
import type { Metadata } from "next";
import ProjectRow from "@/components/ProjectRow";
import { categories, projectsIn } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Everything Patrick Lay has built: health apps, productivity tools, small builds, hackathon and school projects.",
};

export default function ProjectsPage() {
  return (
    <article className="flex flex-col gap-10">
      <header className="flex flex-col gap-2">
        <p className="text-[17px] text-muted">Projects</p>
        <h1 className="page-title text-[44px] sm:text-[52px]">Everything I&apos;ve built</h1>
      </header>

      {categories.map((cat) => {
        const items = projectsIn(cat.id);
        if (items.length === 0) return null;
        return (
          <section key={cat.id} aria-labelledby={`cat-${cat.id}`} className="flex flex-col gap-3">
            <h2 id={`cat-${cat.id}`} className="section-label flex items-center gap-2.5">
              <Folder size={15} aria-hidden="true" className="fill-sidebar-icon text-sidebar-icon" />
              {cat.name}
            </h2>
            <ul className="divide-y divide-line-2 overflow-hidden rounded-[14px] border border-line bg-surface">
              {items.map((p) => (
                <li key={p.slug}>
                  <ProjectRow project={p} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </article>
  );
}
