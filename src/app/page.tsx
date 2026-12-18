import { ArrowRight, GraduationCap, Languages, MapPin } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import RichText, { plainText } from "@/components/RichText";
import { education, experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { getProject } from "@/content/projects";

export const metadata: Metadata = {
  title: { absolute: "Patrick Lay · Full-stack developer in Toronto" },
  description: plainText(profile.bio),
};

const factIcons = { location: MapPin, school: GraduationCap, languages: Languages };

// Loblaw, Armonía, then school: one line each, with the full story on /experience.
const snapshot = [
  ...experience.map((job) => ({ years: job.years, title: job.role, place: job.company, fact: job.highlight })),
  { years: education.years, title: "BSc (Hons) Computer Science", place: education.school, fact: education.highlight },
];

/*
 * Layout (option F): a profile column (photo, name, badge, quick facts) beside
 * the headline, bio, work snapshot, skills and latest project. The two columns
 * only sit side by side when the content card is wide enough (a container
 * query, since the card's width depends on the sidebar); otherwise they stack.
 */
export default function AboutPage() {
  const latest = getProject(profile.latestProject)!;

  return (
    <article className="@container">
      <div className="grid gap-10 @2xl:grid-cols-[200px_minmax(0,1fr)] @2xl:items-start @2xl:gap-12">
        <aside className="flex flex-col gap-6">
          <div className="flex items-center gap-5 @2xl:flex-col @2xl:items-start @2xl:gap-5">
            <div className="photo-blob size-[104px] shrink-0 @2xl:size-[200px]">
              <Image src={profile.photo} alt="Patrick Lay" fill priority sizes="200px" className="object-cover" />
            </div>
            <div className="flex flex-col items-start gap-2">
              <p className="font-display text-[28px] leading-tight font-semibold tracking-[-0.02em] text-ink">
                {profile.name}
              </p>
              <p className="text-muted">{profile.line}</p>
              <p className="mt-1 inline-flex items-center gap-2 rounded-full bg-success-bg px-3 py-1 text-sm font-semibold text-success">
                <span className="size-2 rounded-full bg-success" aria-hidden="true" />
                {profile.badge}
              </p>
            </div>
          </div>
          <ul aria-label="Quick facts" className="grid gap-3.5 border-t border-line pt-5 text-[15px] sm:grid-cols-2 @2xl:grid-cols-1">
            {profile.facts.map((fact) => {
              const Icon = factIcons[fact.icon];
              return (
                <li key={fact.text} className="flex items-center gap-3 text-ink-2">
                  <Icon size={18} aria-hidden="true" className="shrink-0 text-muted" />
                  {fact.text}
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="flex flex-col gap-10">
          <header className="flex flex-col gap-6">
            <h1 className="page-title text-[36px] leading-[1.1] sm:text-[44px]">
              <RichText text={profile.headline} />
            </h1>
            <p className="text-[18px] leading-[1.65] text-ink-2 sm:text-[19px]">
              <RichText text={profile.bio} />
            </p>
          </header>

          {/* Stats are hidden for now; profile.stats is kept in profile.ts.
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
          */}

          <section aria-labelledby="work" className="flex flex-col gap-4">
            <h2 id="work" className="section-label">Work and school</h2>
            <ol className="divide-y divide-line border-y border-line">
              {snapshot.map((row) => (
                <li key={row.place} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
                  <span className="shrink-0 text-[15px] text-muted sm:w-28">{row.years}</span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-ink">
                      <strong className="font-semibold">{row.title}</strong> · {row.place}
                    </span>
                    <span className="text-[15px] text-ink-2">{row.fact}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link href="/experience" className="group inline-flex items-center gap-1.5 self-start font-semibold text-link hover:underline">
              Full experience
              <ArrowRight size={18} aria-hidden="true" className="arrow" />
            </Link>
          </section>

          <section aria-labelledby="skills" className="flex flex-col gap-4">
            <h2 id="skills" className="section-label">Skills</h2>
            <dl className="divide-y divide-line border-y border-line">
              {profile.skills.map((row) => (
                <div key={row.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
                  <dt className="shrink-0 font-semibold text-ink sm:w-32">{row.label}</dt>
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
        </div>
      </div>
    </article>
  );
}
