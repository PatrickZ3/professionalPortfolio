export type CategoryId = "health" | "productivity" | "hackathons";

export type ProjectStatus = "In progress" | "Shipped" | "Hackathon";

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * How the screenshots sit in the 2:1 frame on a project page:
 * - cover: one wide image fills the frame, cropped from the top
 * - contain: one image shown whole on a tinted panel
 * - phones: up to three portrait phone shots side by side on a tinted panel
 */
export type ImageLayout = "cover" | "contain" | "phones";

export type Slide = { layout: ImageLayout; images: ProjectImage[] };

export type Project = {
  slug: string;
  name: string;
  letter: string;
  /** Accent for the letter square. White text on it must pass 4.5:1. */
  color: string;
  category: CategoryId;
  status: ProjectStatus;
  type: string;
  /** One line for the list row and sidebar. */
  short: string;
  /** Paragraph under the H1 on the project page. */
  tagline: string;
  stack: string[];
  does: string;
  story: { label: string; body: string };
  links: { website?: string; github?: string };
  /** Screenshot slides; more than one turns the frame into a carousel. */
  slides: Slide[];
  /** Shows the "built with Claude Code" note on the project page. */
  aiAssisted?: boolean;
};

export const categories: { id: CategoryId; name: string }[] = [
  { id: "health", name: "Health tech" },
  { id: "productivity", name: "Productivity" },
  { id: "hackathons", name: "Hackathons" },
];

export const projects: Project[] = [
  {
    slug: "udah",
    name: "Udah?",
    letter: "U",
    color: "#2F7D58",
    category: "health",
    status: "Shipped",
    type: "Personal project",
    short: "Medication tracker for people who forget",
    tagline:
      'A medication tracker for people who want to take their meds on time but forget. "Udah?" is Indonesian for "done yet?", and Cek the gecko does the asking.',
    stack: ["Next.js", "TypeScript", "Neon Postgres", "Drizzle"],
    does:
      "Schedule your medications, get a push reminder at dose time, and log each dose with one tap. Udah? tracks side effects, warns you before you run out, shows how many of your recorded doses you took over time, and makes a PDF report for your doctor. Drug details come straight from Health Canada's Drug Product Database, and you can scan the DIN on the box: the photo is read on your phone and never uploaded.",
    story: {
      label: "Why I built it",
      body: 'The name comes from a family question: "udah minum obat?", or "have you taken your medicine?" Udah? is for anyone who means to take their meds and forgets. I cut a caregiver feature to keep it personal-only, so the scope stays on what one person needs every day.',
    },
    links: {
      website: "https://udah-plum.vercel.app",
      github: "https://github.com/PatrickZ3/udah",
    },
    slides: [
      {
        layout: "cover",
        images: [
          {
            src: "/projects/udah/today-desktop.png",
            alt: "Udah? Today screen on desktop: missed doses from yesterday with Mark taken buttons, a progress ring showing 1 of 4 doses recorded, and a refill warning.",
            width: 2880,
            height: 1800,
          },
        ],
      },
      {
        layout: "phones",
        images: [
          {
            src: "/projects/udah/today.png",
            alt: "Today screen on a phone: a missed dose from yesterday and this morning's doses, one taken with a mild dizziness note.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/udah/log-dose.png",
            alt: "Log dose sheet: Lisinopril 10 mg marked taken at 10:11 PM, with optional side effects such as dizziness.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/udah/history.png",
            alt: "History calendar for December 2026 with a taken or missed mark on each day: 47 of 51 doses recorded so far this month.",
            width: 780,
            height: 1688,
          },
        ],
      },
      {
        layout: "phones",
        images: [
          {
            src: "/projects/udah/insights.png",
            alt: "Insights: 83% of recorded doses taken over 30 days, with a daily bar chart and a breakdown by medication.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/udah/doctor-report.png",
            alt: "Doctor report: a one-page summary for Nov 14 to Dec 13 showing 83% of recorded doses taken and each medication's schedule.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/udah/medication-detail.png",
            alt: "Lisinopril detail: two days of supply left with a refill warning, the last 14 days of doses and a recent log.",
            width: 780,
            height: 1688,
          },
        ],
      },
      {
        layout: "phones",
        images: [
          {
            src: "/projects/udah/drug-details.png",
            alt: "Drug details for APO-Atorvastatin from Health Canada's Drug Product Database: DIN, active ingredient, form, drug class and manufacturer.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/udah/pharmacies.png",
            alt: "Pharmacies near you: a map and list of nearby pharmacies with opening hours, directions and call buttons.",
            width: 780,
            height: 1688,
          },
        ],
      },
    ],
    aiAssisted: true,
  },
  {
    slug: "napas",
    name: "Napas",
    letter: "N",
    color: "#2A6A9E",
    category: "health",
    status: "Shipped",
    type: "Personal project",
    short: "Air quality and mask advice",
    tagline:
      'A free web app that shows the air quality where you are and tells you whether you need a mask, and which one. "Napas" is Indonesian for "breath".',
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vitest"],
    does:
      "Napas uses your location, or any city you search, to show the air quality as a big number, a colour and a level in plain words, with one sentence of mask advice based on CDC, U.S. EPA and Health Canada guidance. In Canada it uses the official Air Quality Health Index from the nearest Environment Canada station. It also has a forecast, a mask guide and the closest pharmacies, and it runs entirely on your phone: no accounts, no server, nothing to pay.",
    story: {
      label: "Why I built it",
      body: "During the wildfire smoke in Canada I didn't know whether to wear a mask, or which one, and I saw people wearing nothing or a full respirator for a short walk. The advice existed, but it was spread across several government websites and written for experts. Napas turns it into one clear answer on your phone.",
    },
    links: {
      website: "https://napas-chi.vercel.app",
      github: "https://github.com/PatrickZ3/Napas",
    },
    slides: [
      {
        layout: "phones",
        images: [
          {
            src: "/projects/napas/start.png",
            alt: "Napas start screen: Use my location button and city search.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/napas/result-bad-air.png",
            alt: "Napas result for Beijing: U.S. AQI 289, Very Unhealthy, with advice to wear an N95, KN95 or P100 outdoors.",
            width: 780,
            height: 1688,
          },
          {
            src: "/projects/napas/result-canada-aqhi.png",
            alt: "Napas result for Toronto: Air Quality Health Index 3, Low risk, no mask needed, measured at the Toronto Downtown station.",
            width: 780,
            height: 1688,
          },
        ],
      },
    ],
    aiAssisted: true,
  },
  {
    slug: "kompak",
    name: "Kompak",
    letter: "K",
    color: "#3B6FD8",
    category: "productivity",
    status: "Shipped",
    type: "Personal project",
    short: "Jira-inspired project boards",
    tagline: "A Jira-inspired project management app with boards and drag-and-drop tasks.",
    stack: ["Next.js", "Supabase", "Radix UI"],
    does:
      "Create a board for each project, manage tasks with drag-and-drop cards, and track progress across the whole board in a clean, dark-themed interface.",
    story: {
      label: "What I learned",
      body: "[TODO: what you learned building Kompak]",
    },
    links: {
      github: "https://github.com/PatrickZ3/Kompak",
    },
    slides: [
      {
        layout: "contain",
        images: [
          {
            src: "/projects/kompak.png",
            alt: "Kompak project board with task cards in columns.",
            width: 1920,
            height: 1440,
          },
        ],
      },
    ],
  },
  {
    slug: "jajan",
    name: "Jajan",
    letter: "J",
    color: "#C2416A",
    category: "productivity",
    status: "Shipped",
    type: "Personal project",
    short: "Curbs impulse spending",
    tagline:
      'An expense tracker that helps curb impulse spending. "Jajan" is Indonesian for buying treats.',
    stack: ["React Native", "TypeScript"],
    does: "[TODO: how Jajan works]",
    story: {
      label: "Why I built it",
      body: "I'm pretty bad at making good financial decisions because I'm impulsive, so I built this app to hold myself accountable for my spending.",
    },
    links: {
      github: "https://github.com/PatrickZ3/Jajan",
    },
    slides: [
      {
        layout: "contain",
        images: [
          {
            src: "/projects/jajan.png",
            alt: "Three Jajan phone screens: a monthly calendar with daily totals, the add expense form, and the category picker.",
            width: 1920,
            height: 1440,
          },
        ],
      },
    ],
  },
  {
    slug: "eventure",
    name: "Eventure",
    letter: "E",
    color: "#B4561A",
    category: "hackathons",
    status: "Hackathon",
    type: "Toronto Tech Week 2025",
    short: "AI event picks with a voice assistant",
    tagline:
      "Suggests events that fit your interests and your free time. Built in eight hours at the Toronto Tech Week Hackathon 2025.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI"],
    does:
      "Eventure matches events to your preferences and availability with AI suggestions, and has an ElevenLabs voice assistant you can talk to.",
    story: {
      label: "My role",
      body: "I was the front-end developer on a four-person team and built the complete front-end with Next.js, TypeScript and Tailwind CSS. I worked with the back-end developer to bring OpenAI and Perplexity results and ElevenLabs Voice AI into the experience. We delivered a working product in the eight-hour build window at Toronto Tech Week in June 2025.",
    },
    links: {
      github: "https://github.com/Sawyerh1229/TheCallBacks",
    },
    slides: [
      {
        layout: "contain",
        images: [
          {
            src: "/projects/eventure.png",
            alt: "Eventure screen showing suggested events.",
            width: 1920,
            height: 1440,
          },
        ],
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getCategory(id: CategoryId) {
  return categories.find((c) => c.id === id)!;
}

export function projectsIn(id: CategoryId): Project[] {
  return projects.filter((p) => p.category === id);
}
