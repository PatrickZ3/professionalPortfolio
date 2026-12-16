import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import MetaGrid from "@/components/MetaGrid";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectLinks from "@/components/ProjectLinks";
import RichText, { plainText } from "@/components/RichText";
import { getCategory, getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.name, description: plainText(project.tagline) };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const category = getCategory(project.category);

  return (
    <article className="flex flex-col gap-10">
      <header className="flex flex-col gap-4">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[15px] text-muted">
            <li>
              <Link href="/projects" className="hover:text-ink hover:underline">
                Projects
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>{category.name}</li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {project.name}
            </li>
          </ol>
        </nav>
        <h1 className="page-title text-[44px] sm:text-[48px]">{project.name}</h1>
        <p className="text-[18px] leading-[1.6] text-ink-2 sm:text-[19px]"><RichText text={project.tagline} /></p>
        <ProjectLinks project={project} />
      </header>

      <MetaGrid project={project} />
      {project.slides.length > 0 && <ProjectGallery project={project} />}

      <div className="grid gap-10 sm:grid-cols-2">
        <section aria-labelledby="does" className="flex flex-col gap-3">
          <h2 id="does" className="section-label">What it does</h2>
          <p className="leading-[1.7] text-ink-2"><RichText text={project.does} /></p>
        </section>
        <section aria-labelledby="story" className="flex flex-col gap-3">
          <h2 id="story" className="section-label">{project.story.label}</h2>
          <p className="leading-[1.7] text-ink-2"><RichText text={project.story.body} /></p>
        </section>
      </div>

      {project.aiAssisted && (
        <p className="border-t border-line pt-6 text-[15px] leading-[1.6] text-muted">
          Designed and built with Claude Code as a pair programmer: I made the product and design decisions and
          reviewed every change.
        </p>
      )}
    </article>
  );
}
