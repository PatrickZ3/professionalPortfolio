# Udah? — project info for resumes and applications

*Context file: paste this into a Claude chat (or attach it) and ask for resume bullets, a project description, a cover-letter paragraph or a personal-statement paragraph. Everything below is factual and can be checked against the repository.*

## One-line summary

**Udah?** is a personal medication tracker I designed and built as an installable web app (PWA): schedules, one-tap dose logging, push reminders, side-effect tracking, refill alerts, insights and a PDF report for the doctor, with drug data from Health Canada, on-device label scanning and a nearby-pharmacy map.

## Short descriptions (pick by length)

- **~25 words:** Full-stack medication tracker (Next.js, TypeScript, Postgres) with push reminders, side-effect logging, insights, a doctor PDF report and Health Canada drug data. Privacy and accessibility first.
- **~60 words:** Udah? is a personal medication tracker built as a progressive web app. Users schedule medications, get push reminders, log doses in one tap, record side effects and notes, track supply and refills, view "recorded doses taken" over time, and download a PDF report for their doctor. It pulls drug facts from Health Canada's Drug Product Database, scans the DIN on a box with on-device OCR, and finds nearby pharmacies on OpenStreetMap.
- **Pitch for eHealth roles:** a health app that refuses to overstate the data (a scheduled dose isn't a taken dose), never sends health data where it doesn't need to go, shows official drug information unaltered, and meets WCAG 2.2 AA because its users include older adults and people with low vision.

## Facts and numbers

| | |
| --- | --- |
| Type | Solo portfolio project, aimed at eHealth / digital health roles |
| Started | December 3, 2026 (planned as a 3-week build in versions V1 → V1.5 → V2 → V3) |
| Live | https://udah-plum.vercel.app ("Try the demo", no sign-up) |
| Code | GitHub repository `udah` (public), 48 pull requests, 125+ commits |
| Size | about 13,800 lines of TypeScript / TSX |
| Database | 15 migrations, 9 app tables plus 4 auth tables, Postgres on Neon (separate production, development and test branches) |
| Tests | 235 unit and database tests (Vitest, 22 files); 11 Playwright end-to-end specs, including an automated accessibility (axe) check on every screen |
| Design record | 32 written design decisions (A–AF) with reasons and rejected options, 15 mockup screens |
| Data | Synthetic data only; not medical software, gives no dosing advice |
| Name | "Udah?" is Indonesian for "done yet?", short for *udah minum obat?* ("have you taken your medicine?"). Mascot: Cek, a green gecko, drawn as one SVG component that also generates the app icons |

## Tech stack

- **Frontend:** Next.js 16 (App Router, React Server Components, Server Actions), TypeScript (strict), Tailwind CSS 4, shadcn/ui (Base UI), lucide icons, Atkinson Hyperlegible font
- **Backend:** Next.js Route Handlers and Server Actions, Zod validation on client and server
- **Database:** Neon serverless Postgres, Drizzle ORM, versioned SQL migrations
- **Auth:** Better Auth (email + password, anonymous demo accounts that delete themselves after 24 h)
- **Notifications:** Web Push (VAPID) via `web-push`, a hand-written service worker, Upstash QStash as a 5-minute scheduler
- **PDF:** `@react-pdf/renderer`
- **External data:** Health Canada Drug Product Database API (server-side, cached); OpenStreetMap Nominatim + Leaflet maps
- **Computer vision:** `tesseract.js` OCR in a Web Worker in the browser, camera via `getUserMedia`
- **Dates:** `date-fns` + `@date-fns/tz` (time-zone and daylight-saving-safe schedule maths)
- **Testing:** Vitest, React Testing Library, Playwright, axe-core
- **Hosting / DevOps:** Vercel (production + preview deployments), Vercel Cron, GitHub pull-request workflow, environment separation (production / preview / local / test)

## Features

1. **Medications and schedules:** daily, chosen weekdays or every N hours, start and end dates, half-tablet doses. Edits are versioned so history never changes.
2. **Today view:** doses grouped by time of day, "Did you miss any?" for yesterday, a week strip and a month calendar (History) for past days, progress ring, next dose, refill alerts.
3. **One-tap logging:** "I took it", or taken at the scheduled or another time, skipped with a reason, or snoozed; Undo, optional chime and check animation.
4. **Side effects and notes:** several symptoms per dose, each with a severity, plus a note for the doctor; shown as chips on the dose card, in the medication's log and as markers in the history grid and calendar.
5. **Supply and refills:** pills and days left calculated from counts; refill alert; "I got more" or "Count what I have".
6. **Push reminders:** web push at the scheduled time plus one follow-up, snooze, quiet hours, Taken / Snooze buttons on the notification, generic lock-screen text with no drug names.
7. **Insights:** "recorded doses taken" over 14 / 30 / 90 days or all time, by medication and time of day, skip reasons, side-effect counts, plain-HTML bar charts.
8. **Doctor report:** PDF download or print for any date range, optional side effects and notes, downloaded to the device only.
9. **Drug details:** Health Canada product data (ingredients, strength, form, schedule, ATC class, company) shown exactly as published with source and date; auto-fills Add medication by name or DIN.
10. **Scan the DIN:** take a photo of the box; OCR runs on the phone in two passes (overview, then each number-like line enlarged and contrast-stretched), outlines the numbers it found, and the user confirms the matched product. The photo is never uploaded.
11. **Pharmacies near you:** map and list of the 15 nearest pharmacies, open now / within 2 km filters, opening-hours parsing, directions and call buttons. Location used once and never sent to the app's server.
12. **Demo mode:** "Try the demo" creates a temporary account with 30 days of synthetic history, rate-limited and auto-deleted after 24 hours.
13. **Your data:** download everything as JSON; delete the account and all its data in one step.
14. **Installable PWA:** works on iPhone and Android from the browser, safe-area aware (notch, home indicator), phone layout with floating nav, desktop layout with sidebar.

## Engineering highlights (good interview stories)

- **"A schedule is not proof."** An unlogged dose is *unconfirmed*, then *missed* after a user-set grace period; only an explicit tap records *taken*. Only facts are stored; statuses, percentages, pills left and days left are calculated by pure, unit-tested functions.
- **Honest metric.** Changed my own mockup's adherence percentage so missed doses count against it; otherwise a user who stopped using the app would show 100% to their doctor. Labelled "recorded doses taken", never "adherence".
- **Time zones and daylight saving.** Each schedule version stores its own time zone; changing zones takes effect at the next local midnight so past days keep their real times. Unit tests cover DST transitions in America/Toronto.
- **Idempotent reminders.** Each 5-minute run claims a reminder by inserting a uniquely keyed row before sending, so overlapping runs can never double-notify; webhook signatures are verified; dead push subscriptions are cleaned up.
- **Security and privacy.** Server-side authorization on every action with an automated "user A can't touch user B" test; no server caching of per-user health data; HMAC-hashed keys for rate limits on sign-in, sign-up and demo; security headers against clickjacking; signed tokens for notification buttons; on-device OCR; location never stored.
- **Regulatory-minded data handling.** Health Canada drug data is never summarised or rewritten (no AI); a "records what you report, not medical advice" note is always visible; scope deliberately excludes dosing advice and interaction checking.
- **Accessibility (WCAG 2.2 AA).** 44 px touch targets, 16 px minimum text, status always as words or icons as well as colour, screen-reader labels on charts and calendars, keyboard support, layouts tested down to 320 px wide, axe checks in the end-to-end tests.
- **A bug the tests caught.** An end-to-end test that logged a side effect and then edited the medication exposed a missing `ON UPDATE CASCADE` on a foreign key: editing a schedule failed whenever today's dose had symptoms. Reproduced it with a failing database test, fixed it with a migration, applied it to production, then shipped.
- **Real-device iteration.** Several rounds of iPhone testing led to fixes such as one-row dose cards for long Health Canada names, safe-area padding, and downloads through the iOS share sheet in the Home Screen app.
- **Process.** Built in versions that each had to work end to end; two full code reviews; every change to the plan recorded in a decisions log; pull-request workflow with manual test steps before merge.

## Skills demonstrated

Full-stack web development · TypeScript · React / Next.js · REST and server actions · PostgreSQL and relational data modelling · database migrations · authentication and authorization · web push and service workers · PWA · API integration (government open data) · client-side computer vision (OCR) · maps and geolocation · PDF generation · time-zone-safe date logic · automated testing (unit, integration, end-to-end, accessibility) · accessibility (WCAG) · privacy by design · security (rate limiting, HMAC, signed webhooks) · UX design and mockups · cloud deployment (Vercel, Neon, Upstash) · technical writing and documentation

## How it was built (state this accurately)

I directed the project: scope, product and design decisions, mockups, priorities, review and testing on my own iPhone. I used Claude Code (an AI coding assistant) as a pair programmer for much of the implementation, and commits note this. When writing about the project, describe it truthfully, for example "designed and built with an AI coding assistant" or "led design and development, using AI-assisted coding", and be ready to explain any part of the code in an interview.

## Resume bullets (adapt and shorten)

**Udah? — Medication tracker web app** · Next.js, TypeScript, PostgreSQL, Vercel · [udah-plum.vercel.app](https://udah-plum.vercel.app)

- Designed and built a full-stack medication tracker PWA with scheduling, one-tap dose logging, web push reminders, side-effect tracking, refill alerts, insights and a downloadable doctor PDF report.
- Integrated Health Canada's Drug Product Database to show official drug information and auto-fill medications, and added on-device OCR (tesseract.js) to read the DIN from a photo of the box without uploading the image.
- Modelled versioned, time-zone-aware medication schedules in PostgreSQL (Drizzle ORM, 15 migrations), keeping past history accurate across edits, travel and daylight-saving changes.
- Built an idempotent reminder pipeline (Upstash QStash → signed webhook → Web Push) that cannot send duplicate notifications, with quiet hours, snooze and one follow-up.
- Applied privacy by design: server-side authorization tested between users, no server caching of health data, HMAC-hashed rate-limit keys, location and photos never leave the device.
- Met WCAG 2.2 AA with automated axe checks on every screen, 44 px touch targets and status never shown by colour alone.
- Wrote 235 unit and database tests and 11 Playwright end-to-end specs; an end-to-end test caught a foreign-key bug that I fixed with a migration before it affected users.

Shorter set (2–3 lines):

- Built a medication-tracking PWA (Next.js, TypeScript, PostgreSQL) with push reminders, side-effect logging, insights and a doctor PDF report; deployed on Vercel.
- Integrated Health Canada drug data and on-device OCR label scanning; designed for privacy (no health data cached or shared) and WCAG 2.2 AA accessibility.
- 235 automated tests plus 11 end-to-end specs, including accessibility checks on every screen.

## Angles for a university application

- **Motivation:** the app comes from a family question, *udah minum obat?*: everyday care for parents and grandparents who manage several medications. It connects technology to health and to people I know.
- **Responsibility with health data:** I made deliberate choices to avoid misleading numbers, keep data private, show official drug information unaltered and stay clear of medical advice, and I can explain why each one matters.
- **Learning independently:** I learned Postgres, Drizzle, Better Auth, web push, QStash and OCR during the project, documented 32 decisions, and changed my own designs when testing showed they were wrong.
- **Inclusive design:** accessibility was built in from the first screen for older adults and people with low vision, and checked automatically.
- **Seeing it through:** planned in versions, shipped to production, tested on a real phone, reviewed, documented and maintained, from idea to live app.
- **Possible directions to mention:** health informatics, human-computer interaction, software engineering, or computer science with a health focus.

## Links

- Live app: https://udah-plum.vercel.app
- Case study: `docs/case-study.md` in the repository
- Design decisions: `docs/decisions.md`
- Screenshots: `docs/screenshots/`

## Prompt to use with this file

> Here is information about a project I built (attached). Write [3 resume bullets for a junior full-stack / eHealth developer role at ___] / [a 150-word project description for my university application to ___] / [a cover-letter paragraph]. Use only facts from the file, keep numbers accurate, and describe AI-assisted development honestly.
