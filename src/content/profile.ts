export const profile = {
  name: "Patrick Lay",
  badge: "Open to software & eHealth roles",
  line: "Full-stack developer · Toronto · Originally from Indonesia",
  location: "Toronto",
  timezone: "Toronto · Eastern Time",
  photo: "/portrait.png",
  // Draft from patrick.md. Patrick edits this before launch.
  bio: "I grew up in Indonesia and now live in Toronto, where I work as an **IT Support Analyst at Loblaw**, helping __move servers from an on-premise data centre to the cloud__. On the side I __design and build software products__, from a Jira-style project board to **two health apps**: a medication tracker and an air-quality guide.",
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
