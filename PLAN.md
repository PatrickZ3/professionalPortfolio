# Portfolio redesign plan

Rebuild the site as the "browser" layout in `docs/redesign-brief.md`, on the `redesign` branch. Facts come from `docs/context/`; layout and style come from the brief and `docs/screenshots/`. This file records the decisions that override or fill gaps in the brief.

## Audience and tone

- Written for both hiring managers (junior full-stack / eHealth roles) and master's admissions, with copy aimed at employers. eHealth is the thread.
- I draft the About bio from `patrick.md`: grew up in Indonesia, works in Toronto as an IT Support Analyst, and builds software products on the side. Health apps are among the projects, not the headline. Patrick edits it before launch.

## Decisions that change the brief

| Topic | Decision |
|---|---|
| Address bar | Shows `patlay.vercel.app{pathname}` (Patrick doesn't own `patlay.dev`) |
| Badge | "Open to software & eHealth roles" instead of "Open to work" |
| Stats strip | `4` Projects shipped · `1` Hackathon build · `2` Health apps shipped · `eHealth` Current focus |
| "Now building" card | Renamed **"Latest project"**, links to Udah? |
| Contact | Links only: email, LinkedIn, GitHub, resume. Remove the EmailJS form, `@emailjs/browser` and its three env vars. No phone number |
| Resume | Stays at `public/PatrickLay_Resume.pdf` (Patrick will replace the file before launch); not `/resume.pdf` |
| Project images | `Project.image?: string` becomes `images` plus `layout: 'cover' \| 'contain' \| 'phones'`. `cover` fills the 2:1 frame (Udah?), `contain` shows a 4:3 image whole on a tinted panel (Kompak, Jajan, Eventure), `phones` lays out up to 3 phone shots side by side (Napas) |
| AI note | One line under the two columns on **Udah? and Napas only**: "Designed and built with Claude Code as a pair programmer: I made the product and design decisions and reviewed every change." |
| Old route | `/allProject` redirects to `/projects` |
| Open Graph | Per-page `opengraph-image` (title + "Patrick Lay" on the `--frame` lilac) |
| Extras | Only the new favicon (Phase 3) and subtle animations (Phase 6). No dark mode, analytics or persisted folder state |

## Projects

Five projects; Coaca, onTrack, Gridfolio, the old portfolio and the Census ML project are dropped.

| Project | Category | Status | Colour | Images / layout | Links | Notes |
|---|---|---|---|---|---|---|
| Udah? | Health tech | Shipped | `#2F7D58` (brief's `#2F9E6A` was 3.4:1 with white) | `today-desktop.png`, `cover`, cropped from top | udah-plum.vercel.app · github.com/PatrickZ3/udah | Stack: Next.js, TypeScript, Neon Postgres, Drizzle (not Supabase). "Why I built it": the family question *udah minum obat?* and people who forget; mention dropping a caregiver feature to keep it personal-only. **No grandmother line.** |
| Napas | Health tech | Shipped | `#2A6A9E` | `start`, `result-bad-air`, `result-canada-aqhi`, `phones` | napas-chi.vercel.app · github.com/PatrickZ3/Napas | New. Content from `infoNapas.md`; "Why I built it" = wildfire smoke, not knowing which mask |
| Kompak | Productivity | Shipped | `#3B6FD8` | existing `kompak.png`, `contain` | GitHub only (demo backend is paused, so hide Website) | "What I learned" stays a TODO |
| Jajan | Productivity | Shipped | `#C2416A` (brief's `#C94B6B` was 4.49:1) | existing `jajan.png`, `contain` | GitHub only | Stack React Native / TypeScript; "Why" from old copy (impulse spending, "buying treats"). "How it works" stays a TODO |
| Eventure | Hackathons | Hackathon | `#B4561A` | existing `eventure.png`, `contain` | GitHub (team repo `Sawyerh1229/TheCallBacks`), no Website | "My role": front-end developer, 4-person team, 8-hour build, Toronto Tech Week 2025 |

Any field with no source stays as a visible `TODO`; nothing gets invented.

## Experience and skills

- Timeline (newest first): IT Support Analyst, Loblaw (Dec 2025–present) · Toronto Tech Week Hackathon, Eventure (Jun 2025) · Software Engineer, Armonía (Sep–Dec 2024). Leadership roles stay off the site.
- Education card: BSc (Hons) Computer Science, Toronto Metropolitan University, 2024.
- Skills:
  - **Frontend:** React · Next.js · TypeScript · Tailwind CSS · React Native
  - **Backend & data:** Node.js · PostgreSQL · Drizzle · Supabase · SQL · Python/Pandas
  - **AI & APIs:** OpenAI · Claude Code · REST and government open-data APIs · OCR
  - **Tools:** Git · GitHub Actions · Vercel · AWS · Docker · Linux/AIX · Jira · Vitest/Playwright

## Assets

- Copy the screenshots used into `public/projects/<slug>/`; also commit `docs/udah/` and `docs/napas/` as reference.
- Move `kompak.png`, `jajan.png`, `eventure.png` into `public/projects/`.
- Keep `src/app/favicon.ico` until Phase 3 replaces it.

## Responsive

Below 900px: a top bar with the address bar and a menu button. The drawer slides in from the left with the full sidebar and the 4 pinned tiles at its top. It closes when you navigate, press Esc or tap the backdrop. The stats strip becomes 2×2.

## Phases

**Status (2026-12-15): all phases built on `redesign`, not pushed.** Phases 4 and 5 shipped as one commit, since the content files were needed by the sidebar in Phase 2. The favicon (Phase 3) was done first: a lilac clover, see `docs/favicon/`.

Each phase is its own commit (or a small set of commits). Run `npm run lint` and `npm run build` after every phase. Nothing gets pushed until Patrick says so.

1. **Remove the old site (its own commit, so anything can be restored).** Delete the old components, `src/app/data/`, the old `globals.css` styles, `/allProject` (replaced by a redirect) and unused `public/` images and icons. Keep `favicon.ico` and `PatrickLay_Resume.pdf`. Remove `@emailjs/browser`.
2. **Shell and sidebar.** Add `lucide-react`, Inter + Space Grotesk via `next/font/google`, the design tokens, `BrowserShell`, `Sidebar` (folders from data, `aria-expanded`, `aria-current`), `AddressBar`, `PinnedTiles`, `SidebarTab`, `FolderGroup` and the mobile drawer.
3. **Favicon.** Make several SVG options on a preview page in `docs/favicon/` and **stop for Patrick to pick one**. Then generate `src/app/favicon.ico`, `src/app/icon.svg` and `src/app/apple-icon.png` from the pick (one-off `npx sharp-cli`, no new dependency).
4. **Pages.** About, Experience, All projects (rows, works with 20+), project page (`generateStaticParams`, breadcrumb, `MetaGrid`, image frame with `cover`/`contain`/`phones`), Contact, per-page metadata and OG images, `/allProject` redirect.
5. **Content.** `src/content/profile.ts`, `experience.ts`, `projects.ts` filled from the tables above, plus the bio draft. Copy the screenshots into `public/projects/`.
6. **Animations (CSS only, subtle).** Tab switch, folder open/close (chevron + height), page transition (short fade), hover states. All turned off under `prefers-reduced-motion`.
7. **Check and hand over.** Run the dev server and compare each page with `docs/screenshots/` at 1440px and 390px. **Compare layout and style only**: the screenshots still have placeholder text, and `07-mobile-about.png` shows the old stacked sidebar that the drawer replaces. Check contrast, focus rings and 44px targets. Rewrite the root `CLAUDE.md` for the new structure.

## Before launch (Patrick)

- Edit the bio draft.
- Fill the TODOs: Kompak "What I learned", Jajan "How it works".
- Replace `public/PatrickLay_Resume.pdf` with the updated resume.
