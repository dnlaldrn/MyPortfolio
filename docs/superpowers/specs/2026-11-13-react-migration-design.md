# Portfolio: Angular → React migration (design)

Date: 2026-11-13
Status: approved in chat, pending spec review

## Goal

Replace the Angular 20 portfolio with a React app whose layout follows
https://www.marwieang.com/ (single long column), styled white/light-only, using
Daniel's real content where it exists and mock data where the reference has
something Daniel doesn't.

**Done when:** the React app runs locally, shows every section below,
`npm run build` and `npm test` pass, and the page has been checked at phone
and desktop widths.

## Decisions

| Topic | Decision |
|---|---|
| Pages | Homepage only. `/journey` and `/certification` are removed; their content becomes homepage sections. No router. |
| Theme | Light-only. Dark-mode toggle, `Theme` service and `public/images/Darkmode-Icons/` are removed. |
| Chat widget | Removed, along with `@google/generative-ai`, `@google/genai` and `src/environments/`. |
| Stack | Vite + React + TypeScript + Tailwind v4 (`@tailwindcss/vite`). Vitest for tests. |
| Location | Replace Angular in this repo, on branch `react-migration`. No merge or push without approval. |
| Contact form | Submits by opening a `mailto:` link to danielaldreenm@gmail.com with the fields pre-filled. No backend. |

## Page content (top to bottom)

Single centered column, `max-w-3xl`, horizontal padding on mobile.

1. **Nav** (sticky, white): name; anchor links Experience · Projects · Stack · Contact; Resume link (`/Resume/Resume.pdf`).
2. **Hero**: `images/profile.jpg`, swapping to `images/DR.png` on hover; "Daniel Aldreen Manjares"; "Frontend Developer"; "Batangas, Philippines · GMT+8"; About Me bio (current text); buttons **Download CV** (download `/Resume/Resume.pdf`) and **Send Email** (Gmail compose link, as today).
3. **Stats**: counts calculated from `data.ts`: personal projects, certifications, years coding (`yearsSince(2024)`, shown as "N+ yrs").
4. **Community**: TikTok, LinkedIn, GitHub with follower counts. Counts are **MOCK**; links are real (current social links).
5. **Promos** (2 cards, **MOCK copy**): "Stanza (coming soon)": dorm listing app for Batangas City; "Open for freelance work": with Send Email link.
6. **Experience**: real entries (Founder · Stanza, 2025–Present; BS Computer Science · Batangas State University – TNEU, 2024; Wrote my first code · At Home, 2024). Each shows the first 2 bullets plus a "+N more" toggle; bullets are **MOCK**. Below: "Organizations" compact list (ACCESS, SCRIPT, ASTRA Developers).
7. **Client projects** (count badge): 2 **MOCK** cards (placeholder thumbnail, title, one-line description, tag). Must be replaced or removed before deploying.
8. **Personal projects** (count badge): SDO-Website (Live, https://sdo-alangilan.vercel.app), GreenQuest (Beta, https://greenquest-ph.vercel.app/; fixes the old `https:/` typo), Stanza (Soon, no link). Placeholder thumbnail (initial letter on neutral block).
9. **Stack**: rows Frontend (HTML, CSS, JavaScript, React, TypeScript, Angular, Tailwind CSS), Backend (Node.js, Supabase, MySQL), Tools (Git, GitHub, Prettier, Vercel, Figma).
10. **Certifications**: Responsive Web Design, Angular Basics, Introduction to MEAN Stack with `images/certifications/cert1–3.png`; clicking opens the image in a new tab.
11. **Journey**: the 16 images in `images/Gallery/` as a horizontal scroll strip (`overflow-x-auto`, snap).
12. **GitHub**: "N contributions in the last year" (**MOCK** number) linking to https://github.com/dnlaldrn.
13. **Contact**: First name, Last name, Email, Message (all `required`, email `type="email"`), **Send** builds a `mailto:` via `buildMailto()` and navigates to it. Note under the form: "Opens your email app with this message filled in."
14. **Footer**: "© 2026 Daniel Manjares" + social icons (LinkedIn, TikTok, GitHub, Email).

Every mock value in `src/data.ts` is marked with a `// MOCK` comment.

## Visual style

- White background `#fff`, text `neutral-900`, secondary `neutral-500`. No accent color.
- Primary button: black bg, white text. Secondary: white bg, `neutral-200` border.
- Cards: 1px `neutral-200` border, `rounded-xl`, no shadow; hover darkens border to `neutral-400` and lifts `-translate-y-0.5`.
- Section heading: small, bold; optional gray count badge (`03`).
- Tags: small pill, `neutral-100` bg.
- Font: Inter via Google Fonts `<link>` in `index.html`; system sans fallback.
- Icons: existing light-mode assets in `public/images/`.
- Motion: staggered fade-in per section (CSS keyframes, `animation-delay` passed from `Section`); disabled under `prefers-reduced-motion`.
- Responsive: card grids `grid-cols-1 sm:grid-cols-2` (projects, promos) / `sm:grid-cols-3` (certifications).

## Code structure

**Removed:** `angular.json`, `tsconfig.app.json`, `tsconfig.spec.json`, `.postcssrc.json`, `.angular/`, `src/app/`, `src/environments/`, `src/main.ts`, `src/index.html`, `src/styles.css`, `public/images/Darkmode-Icons/`; Angular, rxjs, zone.js, Karma/Jasmine, Gemini packages from `package.json`. The Prettier `*.html` angular-parser override is removed.

**Added:**

```
index.html                 Vite entry (title, favicon, Inter link, #root)
vite.config.ts             plugins: react(), tailwindcss(); test env: node
tsconfig.json              Vite React TS defaults
src/main.tsx               createRoot(#root).render(<App/>)
src/index.css              @import "tailwindcss"; font-family; fade-in keyframes
src/App.tsx                Nav + main (sections in order) + Footer
src/data.ts                all content, typed, // MOCK markers
src/lib.ts                 buildMailto(fields), yearsSince(year, now?)
src/lib.test.ts            Vitest tests for lib.ts
src/components/Section.tsx id, title, optional count, delay → <section> with heading + fade-in
src/sections/              Nav, Hero, Stats, Community, Promos, Experience,
                           Projects, Stack, Certifications, Journey, GitHub,
                           Contact, Footer (.tsx each)
```

`package.json` scripts: `dev` (vite), `build` (`tsc -b && vite build`), `preview`, `test` (`vitest run`).

**Data flow:** sections import from `data.ts` and render. Only local state: `useState` for each Experience "+N more" toggle, the Hero hover swap, and the controlled Contact fields.

## Error handling / edge cases

- Contact: native HTML validation blocks empty or invalid submissions; `buildMailto` URL-encodes subject and body so `&`, `?`, newlines and non-ASCII survive.
- External links: `target="_blank" rel="noopener noreferrer"`.
- Images: meaningful `alt` text; Journey images `loading="lazy"`.
- Projects without a URL render as non-link cards.

## Testing

- `src/lib.test.ts`: `buildMailto` encodes special characters and puts name/email in the body; `yearsSince(2024, new Date('2026-11-13'))` returns 2.
- `npm run build` passes (type check + bundle).
- Dev server checked at phone (~375px) and desktop widths: all 14 sections render, no horizontal page scroll, links work.

## Out of scope

Sub-pages (`/about`, `/projects`, `/stack`), chat widget, dark mode, contact backend, live GitHub/follower data, real project thumbnails.

## Follow-ups for Daniel (not code)

- **Rotate the Gemini API key.** It is committed in `src/environments/environment.ts` and remains in git history after this migration deletes the file.
- If hosted on Vercel, change the project's framework preset to Vite and output directory to `dist`.
- Replace `// MOCK` data (especially Client projects) before deploying.
