import { ArrowRight, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import RichText from "@/components/RichText";
import { community, education, experience } from "@/content/experience";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Experience",
  description: "Where Patrick Lay has worked, studied and volunteered: Loblaw, Armonía, Toronto Tech Week, Toronto TFT, BER.TMU and Toronto Metropolitan University.",
};

// The current role gets a solid dot; past roles a quieter one.
const dotColor = (i: number) => (i === 0 ? "bg-ink" : "bg-line-strong");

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
              className={`absolute top-[5px] -left-[35px] size-3 rounded-full ring-4 ring-page ${dotColor(i)}`}
            />
            <p className="text-[15px] text-muted">{job.dates}</p>
            <h2 className="text-[20px] font-semibold text-ink">
              {job.role} · {job.company}
            </h2>
            <p className="leading-[1.65] text-ink-2"><RichText text={job.description} /></p>
            {job.href && (
              <Link href={job.href} className="mt-1 inline-flex items-center gap-1.5 self-start font-semibold text-link hover:underline">
                {job.hrefLabel}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </li>
        ))}
      </ol>

      <section aria-labelledby="community" className="flex flex-col gap-4">
        <h2 id="community" className="section-label">Community &amp; volunteering</h2>
        <ul className="divide-y divide-line overflow-hidden rounded-[14px] border border-line bg-surface">
          {community.map((item) => (
            <li key={item.role + item.org} className="flex flex-col gap-2 p-5 sm:p-6">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h3 className="text-[18px] font-semibold text-ink">
                  {item.role} · {item.org}
                </h3>
                <p className="shrink-0 text-[15px] text-muted">{item.dates}</p>
              </div>
              <ul className="flex list-disc flex-col gap-1.5 pl-5 leading-[1.6] text-ink-2 marker:text-line-strong">
                {item.points.map((point) => (
                  <li key={point}>
                    <RichText text={point} />
                  </li>
                ))}
              </ul>
              {item.href && (
                <Link href={item.href} className="mt-1 inline-flex items-center gap-1.5 self-start font-semibold text-link hover:underline">
                  {item.hrefLabel}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="education" className="flex flex-col gap-4">
        <h2 id="education" className="section-label">Education</h2>
        <div className="flex flex-col gap-1 rounded-[14px] border border-line bg-surface p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-ink">
            {education.degree} · {education.school}
          </p>
          <p className="text-[15px] text-muted">{education.years}</p>
        </div>
      </section>

      <a
        href={profile.links.resume}
        download
        className="inline-flex min-h-12 items-center gap-2 self-start rounded-[10px] bg-ink px-5 font-semibold text-on-ink hover:bg-ink-2"
      >
        Download full resume
        <Download size={18} aria-hidden="true" />
      </a>
    </article>
  );
}
