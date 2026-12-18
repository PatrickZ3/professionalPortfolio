export const profile = {
  name: "Patrick Lay",
  badge: "Open to SWE & PM roles",
  // Big headline on the About page. __text__ gets the highlighter underline.
  headline: "I design and build __digital products__, from first idea to launch.",
  // Quick facts in the About page's profile column.
  facts: [
    { icon: "location", text: "Toronto, from Indonesia" },
    { icon: "school", text: "TMU, Computer Science" },
    { icon: "languages", text: "English, Indonesian" },
  ],
  location: "Toronto",
  timezone: "Toronto · Eastern Time",
  photo: "/portrait.jpg",
  // Draft from patrick.md. Patrick edits this before launch.
  bio: "I grew up in Indonesia and now live in Toronto. By day I __move servers from an on-premise data centre to the cloud__ at **Loblaw**, where I've led **10 of 28** migrations end to end, working with project managers, engineers and business teams. On the side I build web and mobile apps, from a Jira-style project board to a medication tracker and an air-quality guide.",
  // Not shown right now (the About page's stats section is commented out).
  stats: [
    { value: "4", label: "Projects shipped" },
    { value: "1", label: "Hackathon build" },
    { value: "2", label: "Health apps shipped" },
    { value: "eHealth", label: "Current focus" },
  ],
  skills: [
    { label: "Frontend", values: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native"] },
    { label: "Backend & data", values: ["Node.js", "PostgreSQL", "Drizzle", "Supabase", "SQL", "Python/Pandas"] },
    { label: "AI & APIs", values: ["OpenAI", "Claude Code", "REST and government open-data APIs", "OCR"] },
    { label: "Tools", values: ["Git", "GitHub Actions", "Vercel", "AWS", "Docker", "Linux/AIX", "Jira", "Vitest/Playwright"] },
  ],
  latestProject: "udah",
  links: {
    email: "patzesantoso@gmail.com",
    github: "https://github.com/PatrickZ3",
    githubLabel: "github.com/PatrickZ3",
    linkedin: "https://www.linkedin.com/in/pslay",
    linkedinLabel: "linkedin.com/in/pslay",
    resume: "/PatrickLay_Resume.pdf",
  },
} as const;

export const site = {
  url: "https://patlay.vercel.app",
  host: "patlay.vercel.app",
};
