export type ExperienceEntry = {
  dates: string;
  role: string;
  company: string;
  description: string;
  /** Optional internal link, e.g. to the project built there. */
  href?: string;
  hrefLabel?: string;
};

export const experience: ExperienceEntry[] = [
  {
    dates: "Dec 2025 – Present · Brampton, ON",
    role: "IT Support Analyst",
    company: "Loblaw Companies Limited",
    description:
      "Moving IBM Power servers from an on-premise data centre to IBM Power for Google Cloud. I've run 28 server migrations with senior engineers and led 10 of them end to end, coordinating project managers, technical teams and business stakeholders.",
  },
  {
    dates: "Jun 2025 · Toronto",
    role: "Front-end developer",
    company: "Toronto Tech Week Hackathon",
    description:
      "Built Eventure in eight hours on a team of four: AI event suggestions with OpenAI and Perplexity, and an ElevenLabs voice assistant.",
    href: "/projects/eventure",
    hrefLabel: "See Eventure",
  },
  {
    dates: "Sep 2024 – Dec 2024 · Remote",
    role: "Software Engineer",
    company: "Armonía",
    description:
      "Built full-stack features for a booking platform for beauty salons on a three-person team, with Next.js, TypeScript, PostgreSQL and AWS. Added five types of customizable booking restrictions and optimized the database for 20% faster writes.",
  },
];

export const education = {
  degree: "BSc (Honours), Computer Science",
  school: "Toronto Metropolitan University",
  years: "Graduated 2024",
};
