import { ArrowRight, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { education, experience } from "@/content/experience";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Experience",
  description: "Where Patrick Lay has worked, studied and built things: Loblaw, Armonía, Toronto Tech Week and Toronto Metropolitan University.",
};

function dotColor(i: number, company: string) {
  if (i === 0) return "bg-ink";
  if (company.toLowerCase().includes("hackathon")) return "bg-[#B4561A]";
  return "bg-[#B7BCC7]";
}

export default function ExperiencePage() {
  return (
    <article className="flex flex-col gap-12">
      <header className="flex flex-col gap-3">
        <h1 className="page-title text-[44px] sm:text-[52px]">Experience</h1>
        <p className="text-[19px] text-muted">Where I&apos;ve worked, studied and built things.</p>
      </header>

      <ol className="relative flex flex-col gap-10 border-l-2 border-line pl-7 ml-[5px]">
        {experience.map((job, i) => (
          <li key={job.role + job.company} className="relative flex flex-col gap-1.5">
            <span
              aria-hidden="true"
              className={`absolute top-[5px] -left-[35px] size-3 rounded-full ring-4 ring-page ${dotColor(i, job.company)}`}
            />
            <p className="text-[15px] text-muted">{job.dates}</p>
            <h2 className="text-[20px] font-semibold text-ink">
              {job.role} · {job.company}
            </h2>
            <p className="leading-[1.65] text-ink-2">{job.description}</p>
            {job.href && (
              <Link href={job.href} className="mt-1 inline-flex items-center gap-1.5 self-start font-semibold text-link hover:underline">
                {job.hrefLabel}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </li>
        ))}
      </ol>

      <section aria-labelledby="education" className="flex flex-col gap-4">
        <h2 id="education" className="section-label">Education</h2>
        <div className="flex flex-col gap-1 rounded-[14px] border border-line bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-ink">
            {education.degree} · {education.school}
          </p>
          <p className="text-[15px] text-muted">{education.years}</p>
        </div>
      </section>

      <a
        href={profile.links.resume}
        download
        className="inline-flex min-h-12 items-center gap-2 self-start rounded-[10px] bg-ink px-5 font-semibold text-white hover:bg-ink-2"
      >
        Download full resume
        <Download size={18} aria-hidden="true" />
      </a>
    </article>
  );
}
