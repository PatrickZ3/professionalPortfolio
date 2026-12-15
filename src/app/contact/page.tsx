import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import type { Metadata } from "next";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Patrick Lay by email, LinkedIn or GitHub, or download his resume.",
};

const row =
  "contact-row flex min-h-[76px] items-center justify-between gap-4 px-5 py-4 hover:bg-[#F6F7F9]";

export default function ContactPage() {
  const { links } = profile;

  return (
    <article className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,360px)] md:gap-12">
      <header className="flex flex-col gap-5">
        <h1 className="page-title text-[44px] sm:text-[52px]">Let&apos;s build something.</h1>
        <p className="text-[18px] leading-[1.6] text-ink-2">
          I&apos;m open to software and eHealth roles. Email is the quickest way to reach me.
        </p>
        <p className="text-[15px] text-muted">{profile.timezone}</p>
      </header>

      <ul className="flex flex-col self-start overflow-hidden rounded-[14px] border border-line bg-white">
        <li className="border-b border-line">
          <a href={`mailto:${links.email}`} className={row}>
            <span className="flex min-w-0 flex-col">
              <span className="text-[13px] text-muted">Email</span>
              <span className="truncate font-semibold text-ink">{links.email}</span>
            </span>
            <ArrowRight size={18} aria-hidden="true" className="arrow shrink-0 text-ink" />
          </a>
        </li>
        <li className="border-b border-line">
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={row}>
            <span className="flex min-w-0 flex-col">
              <span className="text-[13px] text-muted">LinkedIn</span>
              <span className="truncate font-semibold text-ink">{links.linkedinLabel}</span>
              <span className="sr-only">(opens in a new tab)</span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" className="arrow shrink-0 text-ink" />
          </a>
        </li>
        <li>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className={row}>
            <span className="flex min-w-0 flex-col">
              <span className="text-[13px] text-muted">GitHub</span>
              <span className="truncate font-semibold text-ink">{links.githubLabel}</span>
              <span className="sr-only">(opens in a new tab)</span>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" className="arrow shrink-0 text-ink" />
          </a>
        </li>
        <li>
          <a
            href={links.resume}
            download
            className="flex min-h-[60px] items-center justify-between gap-4 bg-ink px-5 font-semibold text-white hover:bg-ink-2"
          >
            Download resume
            <Download size={18} aria-hidden="true" />
          </a>
        </li>
      </ul>
    </article>
  );
}
