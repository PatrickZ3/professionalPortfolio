# Claude Handoff: Patrick Lay Portfolio

## Project overview

A personal portfolio for Patrick Lay, built with the Next.js App Router. It presents a profile, selected projects, about/skills, experience, and a contact form. The home page is `/`; the full project collection is `/allProject`.

## Stack and structure

- Next.js 15, React 19, TypeScript (strict mode), Tailwind CSS 4, and custom global CSS.
- `src/app/page.tsx` — homepage composition and profile/featured projects.
- `src/app/allProject/page.tsx` — all-projects page.
- `src/app/components/` — reusable sections: about, contact, experience, footer, project, and skill details.
- `src/app/data/project.js` — featured and full project lists, with local image paths and external links.
- `src/app/data/about-me.js` — terminal-style profile statements.
- `src/app/globals.css` — main visual system and responsive styles; most styling is class-based custom CSS with some Tailwind utilities.
- `src/app/layout.tsx` — root layout, Geist font setup, and page metadata.
- `public/` — portfolio imagery, icons, and `PatrickLay_Resume.pdf`.

## Local development and checks

Use Node.js with npm and the checked-in `package-lock.json`.

```bash
npm install
npm run dev       # Next.js dev server (Turbopack), normally http://localhost:3000
npm run lint      # ESLint via the package script
npm run build     # production build
npm start         # serve a production build
```

There is no test script or configured automated test suite in `package.json`. Use `npm run lint` and `npm run build` as the available project checks; do not claim a test suite passed unless one is added and run.

## Environment variables

The contact form sends mail from the browser using `@emailjs/browser`. Configure these in the project environment (for local development, `.env.local` or the environment file used by the deployment):

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`

These are intentionally public client-side EmailJS settings (`NEXT_PUBLIC_`); never put private credentials in client code. Other currently listed project variables include `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL`, but no Supabase integration or use of that value was found in the portfolio source. Do not add secrets to this handoff file.

## Conventions and constraints

- Keep routes in `src/app/` and shared page sections in `src/app/components/`; preserve the existing App Router structure.
- Portfolio project entries are currently maintained in `src/app/data/project.js`; use the existing fields (`name`, `image`, `description`, `github`, `liveDemo`) and ensure image paths resolve under `public/`.
- Profile/interest copy currently lives in `src/app/data/about-me.js`; experience entries are currently defined in `src/app/components/experience.tsx`.
- The contact form is a client component and uses EmailJS directly from the browser. Preserve its existing variable names unless intentionally changing the EmailJS template contract.
- Global and responsive styling lives in `src/app/globals.css`; inspect existing breakpoints and class names before changing layout.
- This project has no CMS or application database configured. Avoid inventing integrations or replacing the current static content flow unless requested.
- Repository: `PatrickZ3/professionalPortfolio`; Vercel project is connected. Keep changes focused and do not commit directly to `main` unless explicitly requested.

## Redesign in progress

Redesign in progress: read docs/redesign-brief.md (plus docs/screenshots and docs/reference) and the facts in docs/context/ before working on the new layout. Facts come from docs/context/; layout and style come from the brief.

Decisions and build phases are in PLAN.md. Follow it; where PLAN.md and docs/redesign-brief.md disagree, PLAN.md wins.
