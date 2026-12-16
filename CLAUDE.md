# Claude Handoff: Patrick Lay Portfolio

## Project overview

Patrick Lay's portfolio (https://patlay.vercel.app), built with the Next.js App Router. It looks like an Arc/Dia-style browser window: a sidebar of tabs and project folders on the left, and each page in a rounded card on the right. Below 900px the sidebar becomes a slide-over drawer opened from a compact top bar.

Routes: `/` (About me), `/experience`, `/projects`, `/projects/[slug]`, `/contact`. `/allProject` (the old site's route) redirects to `/projects`.

## Stack and structure

- Next.js 15, React 19, TypeScript (strict), Tailwind CSS 4, `lucide-react` icons. No component library, no database, no CMS.
- `src/content/`: all site content, as typed data. Edit content here, not in components.
  - `profile.ts`: name, badge, bio, stats, skills, links, the "Latest project" slug, site host/URL.
  - `experience.ts`: job timeline, community & volunteering entries, and education.
  - `projects.ts`: projects and categories. Sidebar folders, `/projects` groups and project pages are all generated from it.
- `src/app/`: routes, each with its own `metadata` and `opengraph-image.tsx`. `layout.tsx` wraps every page in `BrowserShell` and loads Inter + Space Grotesk. `globals.css` holds the design tokens (`@theme`), a few component classes, and all motion.
- `src/components/`: `BrowserShell` (frame, mobile top bar and drawer, content card), `Sidebar` (folder state, active tab from `usePathname()`), `AddressBar`, `PinnedTiles`, `SidebarTab`, `FolderGroup`, `LetterSquare`, `ProjectRow`, `MetaGrid` (Status · Type · Built with, one row), `ProjectLinks` (Website/GitHub buttons), `ProjectGallery` (screenshot carousel), `ThemeToggle` (sun/moon switch in the sidebar footer), `BrandIcons` (GitHub/LinkedIn, since lucide 1.x has no brand icons).
- `src/lib/og.tsx`: shared Open Graph image renderer. `src/lib/theme.ts`: the inline script that sets the theme before first paint.
- `public/`: `portrait.png`, `PatrickLay_Resume.pdf`, and screenshots under `public/projects/`.
- `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`: the clover favicon. Sources and notes are in `docs/favicon/`.

## Local development and checks

Use Node.js with npm and the checked-in `package-lock.json`.

```bash
npm install
npm run dev       # Next.js dev server (Turbopack), normally http://localhost:3000
npm run lint      # ESLint
npm run build     # production build; also type-checks
npm start         # serve a production build
```

There is no automated test suite. `npm run lint` and `npm run build` are the project checks; don't claim tests passed unless a suite is added and run.

## Environment variables

None are needed. The old EmailJS contact form was removed, so `NEXT_PUBLIC_EMAILJS_*` (and the unused `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL`) can be deleted from `.env` and from the Vercel project. Never commit `.env`.

## Conventions and constraints

- **Adding a project:** add an entry to `projects` in `src/content/projects.ts` and put its screenshots in `public/projects/`. Screenshots are `slides`; each slide picks a `layout`: `cover` (one wide shot, cropped from the top), `contain` (one image shown whole on a tinted panel) or `phones` (up to three portrait phone shots). More than one slide turns the frame into a carousel. `letter`/`color` drive the letter square; white text on `color` must reach 4.5:1 contrast. A new category goes in `categories` with a new `CategoryId`. Hide a Website or GitHub button by leaving its URL out.
- **Keyword highlights:** body copy (`profile.bio`, experience descriptions and points, and a project's `tagline`, `does` and `story.body`) goes through `RichText`. In those strings, `**text**` is bold, for tools, numbers and names, and `__text__` is an amber highlighter underline, for the one key point of a paragraph. Use them sparingly. Use `plainText()` wherever the string goes into metadata. Leave `short` and other strings unmarked. A project with no screenshots (`slides: []`) shows no gallery.
- **The sidebar is in the root layout** so it keeps its folder state across navigation. Only the folder of the current project opens by default; opening a project from anywhere opens its folder.
- **Accessibility:** real `<a>`/`<button>` elements only, `aria-current="page"` on the active tab, `aria-expanded` on folders, collapsed folders are `inert`, sidebar targets ≥ 44px, visible focus ring, text contrast ≥ 4.5:1.
- **Light and dark mode:** colours are CSS variables in `globals.css` (`@theme` for light, `html[data-theme="dark"]` for dark). Use the tokens (`bg-surface`, `bg-hover`, `text-on-ink`, `bg-panel`...), never `bg-white` or hex colours in components, so both themes keep working. The saved choice is in `localStorage.theme`; without one the site follows the system setting.
- **Motion** lives only in the `prefers-reduced-motion: no-preference` block at the end of `globals.css`. Keep it subtle and keep it there.
- **Facts vs. style:** facts about Patrick and his projects come from `docs/context/` (`patrick.md`, `infoUdah.md`, `infoNapas.md`). Don't invent numbers or claims; leave a visible `[TODO: …]` instead. Layout and style come from `docs/redesign-brief.md` and `docs/screenshots/`, and where they disagree, `PLAN.md` records the decisions that won.
- Repository: `PatrickZ3/professionalPortfolio`; Vercel project is connected. Keep changes focused, and don't commit directly to `main` unless explicitly asked.
