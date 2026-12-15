# Portfolio redesign — "browser" layout

Rebuild Patrick Lay's portfolio (currently at https://patlay.vercel.app) as a site that looks like an Arc/Dia-style browser window: a sidebar of tabs and folders on the left, and the page content in a rounded card on the right.

**Read these context files first** (they sit next to this file in `md context files/`):
- `patrick.md` — who Patrick is. Source for the About, Experience and Contact copy.
- `portfolio.md` — the current site. Use it to fill gaps and keep anything worth carrying over.
- `infoUdah.md` and `infoNapas.md` — the two featured projects. Their facts override the placeholder copy in this brief and in `reference/`. **Napas is a new project**: add it to `projects.ts` and the sidebar folders, using Patrick's Napas screenshots.
Where these files and this brief disagree on facts, the files win. Where they disagree on layout or style, this brief wins.

**Visual source of truth:** `screenshots/` (rendered at 1440px wide, 2× scale).
**Working prototype:** open `reference/index.html` in a browser and click around (add `?tab=udah`, `?tab=all` etc. to jump to a page). It is a throwaway mockup built with a tiny custom renderer. Copy its colours, spacing and copy, **not** its code structure.

| Screenshot | Route |
|---|---|
| `01-about.png` | `/` (About me — home) |
| `02-experience.png` | `/experience` |
| `03-all-projects.png` | `/projects` |
| `04-project-udah.png` | `/projects/udah` |
| `05-project-kompak.png` | `/projects/kompak` (shows a different folder open) |
| `06-contact.png` | `/contact` |
| `07-mobile-about.png` | `/` at 390px wide (see Responsive: the mobile sidebar must change) |

---

## Stack

- Next.js (App Router) + TypeScript. Deploy on Vercel.
- **No database.** All content lives in typed data files (`src/content/*.ts`). Do not use Supabase for this site (free projects pause when inactive, which is what broke the old Kompak demo).
- Styling: Tailwind CSS if the repo already has it; otherwise CSS Modules. Don't add a component library.
- Fonts via `next/font/google`: **Inter** (body/UI, 400/500/600/700) and **Space Grotesk** (headings, 500/600/700).
- Icons: `lucide-react` (Github, Linkedin, Mail, FileDown, Globe, Folder, ChevronRight, Lock, LayoutGrid).

## Structure

```
src/
  app/
    layout.tsx              # BrowserShell: sidebar + content card around {children}
    page.tsx                # About me
    experience/page.tsx
    projects/page.tsx       # All projects
    projects/[slug]/page.tsx  # generateStaticParams from projects data
    contact/page.tsx
  components/
    BrowserShell.tsx        # frame, sidebar, content card
    Sidebar.tsx             # 'use client' — folder open/closed state, active tab from usePathname()
    AddressBar.tsx          # shows "patlay.dev" + current pathname
    PinnedTiles.tsx
    SidebarTab.tsx
    FolderGroup.tsx
    ProjectRow.tsx          # row used on /projects
    MetaGrid.tsx            # Status / Type / Built with / links row on a project page
  content/
    profile.ts              # name, bio, stats, skills, links
    experience.ts
    projects.ts             # projects + folders
public/
  resume.pdf
  projects/<slug>.png       # screenshots
```

The sidebar is part of the layout, so it doesn't re-render or lose its open/closed folder state when you navigate. Each tab is a real `<Link>` to its own URL.

## Design tokens

```
--frame:        #D8DBF4   /* lilac window background behind everything */
--page:         #FCFCFB   /* content card */
--ink:          #191C24   /* main text on page */
--ink-2:        #2C3140   /* body text */
--muted:        #5B6272   /* labels, secondary */
--line:         #E4E6EB   /* borders on page */
--line-2:       #EEF0F3   /* row dividers */
--sidebar-ink:  #1F2340
--sidebar-muted:#4A4F75
--sidebar-icon: #6B7096   /* folder icons, chevrons */
--glass:        rgba(255,255,255,.60)  /* address bar, pinned tiles */
--folder-card:  rgba(255,255,255,.35) with 1px rgba(255,255,255,.60) border
--success-bg:   #E6F4EC  --success: #17633F (Open to work badge, Now building card uses #F1F6F2 / #D5E6DA border)
--link:         #3949C9
Project accent colours: Udah? #2F9E6A, Kompak #3B6FD8, Jajan #C94B6B, Eventure #B4561A
Radii: window 12–14px, cards 14px, tiles 12px, tabs 10px, buttons 8–10px, badge pill 999px
Shadow (active tab / content card): 0 1px 3px rgba(20,24,60,.12–.14)
```

Type scale: page H1 44–52px Space Grotesk 600, letter-spacing -0.03em. Body 16–19px Inter, line-height 1.6–1.7. Section labels 13px, 700, letter-spacing .08em, uppercase, `--muted`. Sidebar items 14–15px.

## The shell

- The whole viewport is `--frame` with 8px padding. Sidebar ~260px wide on the left, content card fills the rest (rounded, `--page`, scrolls on its own; the sidebar stays put).
- The content inside the card is centred, `max-width: 840px`, padding ~56px 48px.

## Sidebar (top to bottom)

1. **Traffic-light dots** (red #F26B5E, yellow #F4BE4F, green #5CC66A, 12px). Decorative, `aria-hidden`.
2. **Address bar**: lock icon + `patlay.dev{pathname}` (e.g. `patlay.dev/projects/udah`). Display only.
3. **Pinned tiles**: exactly **4 in one row**, equal width, 52px tall, glass background: GitHub, LinkedIn (blue icon #2B67C9), Email (`mailto:`, red icon #C9412F), Resume (downloads `/resume.pdf`). Each needs an `aria-label`.
4. **Tabs**: About me, Experience, Contact. Each has a small coloured glyph (About #4B53C9, Experience #B4561A, Contact #2F8F5B). The active tab is a white card with a shadow; inactive tabs are transparent. Min height 44px.
5. **Projects folder** (a rounded "folder card"):
   - Header row: folder icon, "Projects", chevron. Clicking it opens or closes the whole folder.
   - Inside: **All projects** link (→ `/projects`), then one **sub-folder per category** with its count and a chevron. Clicking a sub-folder opens or closes it; its project tabs are indented under it, each with a coloured letter square.
   - Defaults: Projects open; only the folder holding the current project is open. Opening a project from anywhere (including the "Now building" card) also opens its folder.
   - The point of the folders is that the sidebar stays short no matter how many projects there are. Categories come from data, not hard-coded JSX.
6. Footer text "Patrick Lay · Toronto" pinned to the bottom.

Use real `<button>` elements with `aria-expanded` for folders, and `<Link>` with `aria-current="page"` for tabs.

## Pages

### About me (`/`)
- Round photo (96px) | "Open to work" green pill badge, name "Patrick Lay" (44px), line "Full-stack developer · Toronto · Originally from Indonesia".
- Bio paragraph (19px).
- **Stats strip**: 4 equal cells in one bordered box: `4` Projects shipped · `1` Hackathon build · `[X]` Years coding · `eHealth` Current focus.
- **SKILLS**: a table-like list, label column ~160px + values joined with " · ": Frontend, Backend & data, AI & APIs, Tools.
- **Now building** card (green tint): "Udah? — a medication tracker for people who forget" + "Open project →", links to `/projects/udah`.

### Experience (`/experience`)
- H1 + one-line intro, then a **vertical timeline** (2px left line, 12px dots): date line, "Role · Company", one or two lines of description. Includes the Toronto Tech Week Hackathon 2025 entry (Eventure).
- **EDUCATION** card: degree · school | years.
- "Download full resume ↓" dark button.

### All projects (`/projects`)
- Small "Projects" label, H1 "Everything I've built".
- One group per category: folder icon + uppercase category name, then a bordered list of **rows** (not big cards), each row: coloured letter square (36px), name + one-line description, status pill on the right. Rows link to the project page. This has to work with 20+ projects.

### Project page (`/projects/[slug]`)
- Breadcrumb: `Projects / {Category} / {Name}`.
- H1 name (48px), tagline (19px).
- **Meta grid** (one bordered row, 4 cells): Status · Type · Built with · Links.
  - Links cell: **only two buttons: "Website" (dark, Globe icon) and "GitHub" (outlined, GitHub icon).** No "demo video". Hide a button if its URL is missing.
- Screenshot, `aspect-ratio: 2/1`, rounded 14px (`next/image`).
- Two columns: **WHAT IT DOES** and a second section whose label comes from data (`WHY I BUILT IT`, `WHAT I LEARNED`, or `MY ROLE`).

### Contact (`/contact`)
- Two columns: left H1 "Let's build something." + short line + "Toronto · Eastern Time"; right a bordered list of link rows (Email, LinkedIn, GitHub, each with a small label above the value) and a dark "Download resume ↓" row at the bottom.

## Data shapes

```ts
// content/projects.ts
export type Project = {
  slug: string; name: string; letter: string; color: string;
  category: 'health' | 'productivity' | 'hackathons';
  status: 'In progress' | 'Shipped' | 'Hackathon';
  type: string;            // "Personal project" | "Toronto Tech Week 2025"
  short: string;           // one line for the list row
  tagline: string;         // under the H1
  stack: string[];
  does: string;
  story: { label: string; body: string };
  links: { website?: string; github?: string };
  image?: string;
};
export const categories = [
  { id: 'health', name: 'Health tech' },
  { id: 'productivity', name: 'Productivity' },
  { id: 'hackathons', name: 'Hackathons' },
];
```

Seed it from the copy in `reference/index.html` (search for `const P = {`): Udah?, Kompak, Jajan, Eventure.

## Content still to fill in

Anything in `[BRACKETS]` in the screenshots is a placeholder: years coding, work experience entries, education, Udah? key features, Kompak "what I learned", Jajan stack/how it works/why, Eventure role, LinkedIn/GitHub handles. Leave these as clearly marked TODOs rather than inventing them. Email: Patzesantoso@gmail.com.

## Responsive

- ≥ 900px: sidebar left, content right (as in the screenshots).
- < 900px: do **not** stack the full sidebar above the content (see `07-mobile-about.png`: that pushes the page way down). Instead, show a compact top bar (address bar + menu button) and put the sidebar in a slide-over drawer; keep the 4 pinned tiles visible in the top bar or drawer. The stats strip becomes 2×2.

## Accessibility / quality

- Text contrast ≥ 4.5:1 (the white letter on each project square needs a dark enough accent; the values above pass).
- All clickable things are `<a>`/`<button>`, ≥ 44px tall in the sidebar, visible focus ring.
- `metadata` per page (title, description, Open Graph image).
- Respect `prefers-reduced-motion` for the chevron rotation and drawer.
