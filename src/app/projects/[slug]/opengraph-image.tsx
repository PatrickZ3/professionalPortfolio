import { getCategory, getProject, projects } from "@/content/projects";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "A project by Patrick Lay";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug)!;
  return ogImage({
    eyebrow: `Projects / ${getCategory(project.category).name}`,
    title: project.name,
    path: `/projects/${project.slug}`,
  });
}
