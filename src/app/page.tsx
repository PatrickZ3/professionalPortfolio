import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import RichText, { plainText } from "@/components/RichText";
import { profile } from "@/content/profile";
import { getProject } from "@/content/projects";

export const metadata: Metadata = {
  title: { absolute: "Patrick Lay · Full-stack developer in Toronto" },
  description: plainText(profile.bio),
};

export default function AboutPage() {
  const latest = getProject(profile.latestProject)!;

  return (
    <article className="flex flex-col gap-12">
      <header className="flex flex-col gap-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
          <div className="photo-blob size-[104px] shrink-0">
            <Image src={profile.photo} alt="Patrick Lay" fill priority sizes="104px" className="object-cover" />
          </div>
          <div className="flex flex-col items-start gap-2">
            <p className="inline-flex items-center gap-2 rounded-full bg-success-bg px-3 py-1 text-sm font-semibold text-success">
              <span className="size-2 rounded-full bg-success" aria-hidden="true" />
              {profile.badge}
            </p>
            <h1 className="page-title text-[40px] sm:text-[44px]">{profile.name}</h1>
            <p className="text-[17px] text-muted">{profile.line}</p>
          </div>
        </div>
        <p className="text-[18px] leading-[1.65] text-ink-2 sm:text-[19px]"><RichText text={profile.bio} /></p>
      </header>

      <section aria-label="At a glance">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line sm:grid-cols-4">
          {profile.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end gap-1 bg-page p-5">
              <dt className="text-[15px] text-muted">{s.label}</dt>
              <dd className="font-display text-[30px] leading-tight font-semibold tracking-[-0.02em] text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="skills" className="flex flex-col gap-4">
        <h2 id="skills" className="section-label">Skills</h2>
        <dl className="divide-y divide-line border-y border-line">
          {profile.skills.map((row) => (
            <div key={row.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
              <dt className="shrink-0 font-semibold text-ink sm:w-40">{row.label}</dt>
              <dd className="text-ink-2">{row.values.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="latest">
        <Link
          href={`/projects/${latest.slug}`}
          className="latest-card group flex flex-col gap-3 rounded-[14px] border border-now-line bg-now-bg p-6 sm:flex-row sm:items-center sm:justify-between sm:px-7"
        >
          <span className="flex flex-col gap-1">
            <span id="latest" className="section-label text-success">Latest project</span>
            <span className="text-[19px] font-semibold text-ink">
              {latest.name} — {latest.short.charAt(0).toLowerCase() + latest.short.slice(1)}
            </span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-success">
            Open project
            <ArrowRight size={18} aria-hidden="true" className="arrow" />
          </span>
        </Link>
      </section>
    </article>
  );
}
