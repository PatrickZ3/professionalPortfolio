# Napas: project info for my resume and applications

> **How to use this file:** paste it (or upload it) into Claude on the web and ask things like
> "Write 3 resume bullets for Napas for a digital health software job", "Turn this into a
> paragraph for my university application", or "Quiz me on interview questions about this project".
> Everything below is factual and checked against the code. Don't add numbers that aren't here
> (no user counts, no downloads).

---

## 1. Quick facts

| | |
|---|---|
| **Name** | Napas (Indonesian for "breath"; tagline "breathe easy", from *bernapas lega*) |
| **What it is** | A free, installable web app (PWA) that shows the air quality where you are and tells you whether you need a mask, and which one |
| **Live app** | https://napas-chi.vercel.app |
| **Code** | https://github.com/PatrickZ3/Napas |
| **Type** | Solo personal / portfolio project, aimed at eHealth and digital health roles |
| **Built** | November 2026 (first commit Nov 27, feature-complete Nov 29; 13 commits) |
| **Size** | About 2,350 lines of TypeScript/TSX across `app/`, `components/` and `lib/` |
| **Tests** | 64 unit tests (Vitest), all passing |
| **Lighthouse (live site, mobile)** | Accessibility 100 · Best Practices 100 · SEO 100 · Performance 87–99 |
| **Cost to run** | $0, for me and for users. No accounts, ads, subscriptions or API keys |
| **Stack** | Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS 4, Vitest, ESLint, Vercel |

---

## 2. The problem it solves

- Air pollution and wildfire smoke are real public health risks (for example the 2023 wildfire smoke in Toronto), but most people don't check air quality until it's already bad.
- The advice people actually need, "should I wear a mask, and which one?", is spread across several government websites (CDC, U.S. EPA, Health Canada) and written for experts.
- Napas turns that public health guidance into one clear answer on a phone screen: a number, a color, a level in plain words, and one sentence of mask advice.

---

## 3. Features (what the user sees)

### Core
- **Location or city search.** Uses the phone's location; if the user says no, they can search any city in the world.
- **Air quality at a glance.** The U.S. Air Quality Index (AQI) as a big number, an official EPA color, and a plain-language level ("Good", "Unhealthy", …). Color is never the only signal; the level is always written out.
- **Mask advice.** One plain sentence per level, for example "N95 or KN95 recommended outside." Based on CDC, U.S. EPA and Health Canada guidance.
- **Gas-aware advice.** If the main pollutant is a gas (ozone or nitrogen dioxide), the app says a mask won't help much and recommends cutting outdoor activity instead. Masks filter particles, not gases.
- **Health disclaimer.** "Not medical advice" is always visible.

### "More details" section
- **Main pollutant and levels:** PM2.5, PM10, ozone, nitrogen dioxide.
- **Forecast:** the next hours and days, shown in the location's own local time.
- **Mask guide table:** every mask type (N95, KN95, P100, surgical, cloth) with an honest protection rating, backed by CDC/EPA quotes.
- **Where to get masks:** types of places (pharmacies, hardware stores, supermarkets, free public-health handouts during smoke events), the tip that a real N95 has "NIOSH" printed on it, and a live list of the 5 closest pharmacies and hardware stores within 3 km, each with an "Open in Maps" link.

### Canada's official AQHI
- For Canadian locations, the main reading is Canada's **Air Quality Health Index (AQHI)** from the nearest Environment and Climate Change Canada monitoring station (within 25 km), with the government's official health messages and forecast.
- If no station is near (or Québec, which doesn't use the AQHI), or the government service is down, it falls back to the U.S. AQI automatically.

### App-like experience (PWA)
- Can be added to the iPhone home screen; opens full screen like a native app, with its own icon.
- Remembers the last place on the phone (localStorage).
- Custom logo ("Breeze") and app icons generated from one master SVG.
- Link previews (Open Graph image) when the link is shared.

---

## 4. Technical highlights (for job applications)

- **Serverless, client-only architecture.** No backend, database or API routes. Next.js builds a static site; Vercel just serves files. The user's phone gets the location, calls the public data APIs directly, and computes the advice on the device. This kept the cost at $0 and protects privacy.
- **Integrated 4 public APIs:**
  1. Open-Meteo Air Quality API (AQI, pollutants, forecast)
  2. Open-Meteo Geocoding (city search)
  3. Environment and Climate Change Canada MSC GeoMet (official AQHI observations and forecasts)
  4. OpenStreetMap Nominatim (nearby pharmacies and hardware stores)
- **One file per data source** (`lib/airQuality.ts`, `lib/geocoding.ts`, `lib/canadaAqhi.ts`, `lib/nearbyStores.ts`). Each converts the provider's response into the app's own types, so a provider can be swapped by changing one file (adapter pattern).
- **Health logic separated from UI.** AQI levels, mask rules, AQHI rounding and forecast summaries are plain, tested TypeScript functions. All thresholds live in one config file (`lib/maskGuidance.ts`) with the source cited in comments, so a clinician or reviewer can check them.
- **Graceful failure.** If Environment Canada is unreachable, the app falls back to the U.S. AQI. If the store search is slow (15 s timeout) or fails, the general list still shows. Every error has a "Try again" button.
- **Respecting API rules.** Nominatim allows max 1 request/second, so the two store searches run one after another with a pause. Stores only load when the user opens that section. Required data credits are shown in the app.
- **Time zones handled correctly.** Forecast times stay in the location's local time, so Beijing's 3 pm doesn't show up as Toronto's 2 am.
- **Nearest-station logic** with distance calculation (haversine) and a freshness check (ignores readings older than 6 hours).
- **Modern React patterns:** `useSyncExternalStore` for reading saved data and for detecting "installed app" mode; `useId` for unique SVG gradient IDs.
- **Build tooling:** a Node script (`sharp`) generates every app icon size and the link-preview image from one SVG.

---

## 5. Health-tech / eHealth angle (strong for both university and jobs)

- **Evidence-based advice.** Every mask rating is backed by quotes from the CDC (NIOSH), U.S. EPA and the Public Health Agency of Canada, documented in `docs/mask-guidance.md`, with sources linked in the app.
- **Honest about evidence limits.** Where I had to make a choice (exact thresholds, wording, AQHI rounding and colors), it is labeled as Napas's own choice in the code and the app, not presented as official guidance.
- **Uses an official government health index** (Canada's AQHI) with its official health messages for the general population and for at-risk people.
- **Communicates uncertainty.** The app says the AQI is a modeled estimate that can lag sudden wildfire smoke: "if it looks or smells smoky, trust your senses."
- **No commercial pressure on health decisions.** Advice names mask types, never brands, and never links to shops. It always says "a basic disposable one is enough; fit matters more than price." The store list is sorted by distance only.
- **Plain-language health communication** for the general public, not experts.
- **Special groups considered:** advice for sensitive groups, and the guidance that children under 2 shouldn't wear masks.

---

## 6. Accessibility

- Lighthouse Accessibility score: **100**.
- All text passes **WCAG AA** contrast; I checked and adjusted colors (for example a darker green for small text, because the first one was only 4.18:1).
- Color is never the only way meaning is shown.
- Works with keyboard and screen readers: proper heading structure, screen-reader text for the big number ("Air quality index 289"), a status message while loading, visible focus outline.
- Animations stop when the phone's "reduce motion" setting is on.
- Large tap targets, mobile-first layout.

---

## 7. Privacy and security

- No accounts, no analytics, no server, no database: no personal data is collected or stored by me.
- The location is **rounded to about 1 km** before it's sent to the store search; exact distances are calculated on the phone.
- The last place is saved only on the user's own phone.
- No API keys exist, so there are no secrets to leak.
- Data licences followed: CC BY 4.0 (Open-Meteo), ECCC Data Server End-use Licence, OpenStreetMap ODbL attribution. No implied government endorsement.

---

## 8. Quality and process

- **64 unit tests** covering every AQI boundary (50/51, 100/101, …), the mask and gas rules, AQHI rounding ("10+"), forecast summaries, nearest-station choice, store sorting and the privacy rounding.
- ESLint, TypeScript strict typing.
- Small, working steps with a clear git commit per feature; continuous deployment (every push to `main` goes live on Vercel).
- README with screenshots, architecture diagram, sources and known limitations.
- Measured performance on the live site, not just locally.
- **Tools:** I built it with an AI coding assistant (Claude Code) as a pair programmer. I planned each feature, made the design and health-guidance decisions, reviewed the code, and can explain every part. *(Decide yourself whether to mention this; many employers value it if you can show you understand the code.)*

---

## 9. Skills demonstrated

**Technical:** TypeScript, React, Next.js (App Router, static export), Tailwind CSS, REST API integration, JSON data handling, geolocation API, localStorage, Progressive Web Apps, unit testing (Vitest), ESLint, Git/GitHub, CI/CD with Vercel, web accessibility (WCAG), responsive/mobile-first design, performance optimization (Lighthouse), Node.js scripting.

**Health / domain:** public health guidance (CDC, EPA, Health Canada), air quality indices (U.S. AQI, Canadian AQHI), health risk communication, evidence review, health data ethics and privacy.

**Soft skills:** independent project ownership from idea to deployment, working to a deadline (about one week), scoping an MVP, reading API documentation and licences, writing documentation, design decisions with trade-offs.

---

## 10. Draft resume bullets (pick 3–4, edit to your style)

**Title line:**
Napas: Air Quality & Mask Advice Web App | Next.js, TypeScript, React, Tailwind CSS | Nov 2026 | napas-chi.vercel.app

**Bullets:**
- Built and deployed a mobile-first Progressive Web App that turns live air-quality data into evidence-based mask advice, using CDC, U.S. EPA and Health Canada guidance.
- Integrated 4 free public APIs (Open-Meteo, Environment and Climate Change Canada, OpenStreetMap) in a serverless, client-only architecture with $0 running cost and no personal data collected.
- Added Canada's official Air Quality Health Index from the nearest government monitoring station, with automatic fallback to the U.S. AQI when no station is available.
- Reached Lighthouse scores of 100 for Accessibility, Best Practices and SEO by meeting WCAG AA contrast, screen-reader support and reduced-motion settings.
- Wrote 64 unit tests (Vitest) for the health logic, separating tested thresholds from UI code so medical rules can be reviewed in one place.
- Protected user privacy by rounding location to ~1 km before external requests and storing data only on the device.

**Short one-liner (for a project list or LinkedIn):**
Napas is a free, installable web app that shows the air quality where you are and recommends the right mask, based on CDC, EPA and Health Canada guidance.

---

## 11. Angle for a university application

Things worth highlighting (write them in your own voice):
- **Motivation:** interest in where technology meets public health; wildfire smoke as a real problem in Canada; the name comes from my Indonesian background ("napas" = breath).
- **Initiative:** I identified a problem, scoped it, built it alone and shipped it to a public link in about a week.
- **Responsibility with health information:** I learned to base advice on official sources, to cite them, to label my own choices, and to be honest about uncertainty (model estimates, "not medical advice").
- **Inclusive design:** accessibility for people with low vision or using screen readers; free for everyone, no app store needed.
- **What I learned:** reading scientific/government guidance, API documentation, testing, accessibility standards, privacy by design.
- **What's next:** ideas like daily alerts on bad-air days, dark mode, or more countries' official indices.

---

## 12. Likely interview questions (and where the answer is)

- *Why no backend?* Cost ($0 hard requirement), privacy (no data stored), simplicity. Trade-off: rate limits are per user's phone, and some APIs need browser headers.
- *How do you decide the mask advice?* Thresholds in `lib/maskGuidance.ts`, sourced in `docs/mask-guidance.md`; gas vs. particle rule based on the main pollutant.
- *What happens if an API fails?* Fallbacks: AQHI → U.S. AQI; store search → general list; "Try again" buttons.
- *How did you test it?* 64 Vitest unit tests on pure logic functions, especially boundary values; manual tests on iPhone Safari on the live site.
- *Why is the AQI not perfectly accurate?* It's a model estimate (CAMS, ~45 km grid, PM is a 24 h average), so it lags sudden smoke; the app says so.
- *What would you do differently / next?* Push notifications for bad air, dark mode, more official national indices, user testing with people who have asthma.
- *Why did you try Overpass first?* Its public server was often overloaded (HTTP 406/502), so I switched to Nominatim and followed its 1 request/second policy.

---

## 13. Known limitations (be honest about these)

- The U.S. AQI is a modeled estimate, not ground sensors; it can lag wildfire smoke.
- The AQHI covers Canada except Québec.
- The store list can't know what's in stock ("call ahead").
- iPhone users install it by hand from Safari; there's no App Store version.
- General information, not medical advice.
