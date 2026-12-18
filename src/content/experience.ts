export type ExperienceEntry = {
  dates: string;
  role: string;
  company: string;
  description: string;
  /** Short year range and one key fact, for the About page's work snapshot. */
  years: string;
  highlight: string;
  /** Optional internal link, e.g. to the project built there. */
  href?: string;
  hrefLabel?: string;
};

export const experience: ExperienceEntry[] = [
  {
    dates: "Dec 2025 – Present · Brampton, ON",
    role: "IT Support Analyst",
    company: "Loblaw Companies Limited",
    years: "2025 – now",
    highlight: "28 server migrations to Google Cloud, 10 led end to end",
    description:
      "Moving **IBM Power** servers from an on-premise data centre to **IBM Power for Google Cloud**. I've run **28 server migrations** with senior engineers and __led 10 of them end to end__, coordinating project managers, technical teams and business stakeholders.",
  },
  {
    dates: "Sep 2024 – Dec 2024 · Remote",
    role: "Software Engineer",
    company: "Armonía",
    years: "2024",
    highlight: "Booking platform for beauty salons, 20% faster database writes",
    description:
      "Built __full-stack features for a booking platform__ for beauty salons on a three-person team, with **Next.js**, **TypeScript**, **PostgreSQL** and **AWS**. Added **five types** of customizable booking restrictions and optimized the database for __20% faster writes__.",
  },
];

export const education = {
  degree: "BSc (Honours), Computer Science",
  school: "Toronto Metropolitan University",
  years: "2020 – 2024",
  highlight: "A+ in Introduction to Data Science",
};

export type CommunityEntry = {
  role: string;
  org: string;
  place: string;
  dates: string;
  points: string[];
  href?: string;
  hrefLabel?: string;
};

export const community: CommunityEntry[] = [
  {
    role: "Participant Developer",
    org: "Toronto Tech Week Hackathon",
    place: "Toronto, ON",
    dates: "Jun 2025",
    points: [
      "__Delivered a working product in an eight-hour build window__ as the **front-end developer** on a four-person interdisciplinary team.",
      "Built the complete front-end for **Eventure**, a web app that helps people plan and manage their event selections, with **Next.js**, **TypeScript** and **Tailwind CSS**.",
      "Worked with the back-end developer to bring **OpenAI** and **Perplexity** results and **ElevenLabs Voice AI** into the experience for personalized, natural interactions.",
    ],
    href: "/projects/eventure",
    hrefLabel: "See Eventure",
  },
  {
    role: "Event Organizer",
    org: "Toronto TFT",
    place: "Toronto, ON",
    dates: "Dec 2023 – May 2024",
    points: [
      "Helped plan and organize community Teamfight Tactics events.",
      "__Secured two sponsorships__, in-game prizes from the game's publisher and a discounted venue rate from a local internet café, by contacting sponsors and preparing the supporting documents.",
      "Inspected venues to make sure they met quality standards for players.",
    ],
  },
  {
    role: "Marketing Associate",
    org: "BER.TMU",
    place: "Toronto, ON",
    dates: "Sep 2023 – May 2024",
    points: [
      "Designed graphics and produced videos for the organization's social media channels.",
      "__Led the marketing team__ by providing strategic direction and managing project timelines.",
      "Supported on-site operations during events.",
    ],
  },
];
