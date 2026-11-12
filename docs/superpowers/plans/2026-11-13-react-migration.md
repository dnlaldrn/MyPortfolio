# React Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Angular portfolio with a single-page, white, Vite + React site laid out like marwieang.com.

**Architecture:** One static page. All content lives in `src/data.ts`; each page section is a small component in `src/sections/` that reads its slice of that file. Two pure helpers in `src/lib.ts` carry the only real logic and are unit tested.

**Tech Stack:** Vite, React, TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`), Vitest.

**Spec:** `docs/superpowers/specs/2026-11-13-react-migration-design.md`

## Global Constraints

- Work on branch `react-migration`. Never merge or push.
- Commit message trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`
- Node ≥ 20.19 (local is v24.11.0).
- Dependencies, exhaustive: `react`, `react-dom`; dev: `vite`, `@vitejs/plugin-react`, `typescript`, `@types/react`, `@types/react-dom`, `tailwindcss`, `@tailwindcss/vite`, `vitest`. No icon, router, state, or form library.
- Light-only: no `dark:` classes, no theme code.
- Colors: white bg `#fff`, text `neutral-900`, secondary `neutral-500`, borders `neutral-200` (hover `neutral-400`), tags `neutral-100`. Primary button black bg, white text.
- Every mock value in `src/data.ts` has a trailing `// MOCK` comment.
- Every external link: `target="_blank" rel="noopener noreferrer"`.
- Asset paths are absolute from `public/` (e.g. `/images/profile.jpg`). `public/` is not changed except deleting `public/images/Darkmode-Icons/`.
- Old Angular content is read with `git show main:<path>` after Task 1 deletes it.
- Build script is `tsc --noEmit && vite build` (spec said `tsc -b`; a single tsconfig needs `--noEmit`).

## Review Focus

1. Contact message containing `&`, `?`, `#`, newlines or `ñ`: must reach the mail client intact. Pinned by the `buildMailto` test in Task 2.
2. Spaces in the mailto subject/body must be `%20`, not `+` (some mail clients show a literal `+`). Pinned in Task 2.
3. Visitor with reduced motion enabled: sections must still be visible (the fade-in must not leave them at `opacity: 0`). Checked in Task 5, built in Task 3.
4. Clicking a nav anchor: the section heading must not hide under the sticky nav. `scroll-mt-20` on `Section` (Task 3), checked in Task 5.
5. Phone width 375px: no horizontal page scroll (nav links, Journey strip, long text). Checked in Task 5.

---

### Task 1: Replace Angular with a Vite + React scaffold

**Files:**
- Delete: `angular.json`, `tsconfig.app.json`, `tsconfig.spec.json`, `.postcssrc.json`, `.angular/`, `src/app/`, `src/environments/`, `src/main.ts`, `src/index.html`, `src/styles.css`, `package-lock.json`, `node_modules/`
- Rewrite: `package.json`, `tsconfig.json`, `README.md`
- Create: `index.html`, `vite.config.ts`, `src/main.tsx`, `src/App.tsx`, `src/index.css`

**Interfaces:**
- Produces: `App` default export from `src/App.tsx`; CSS class `fade-in` from `src/index.css`.

- [ ] **Step 1: Delete the Angular files listed above.**

- [ ] **Step 2: Rewrite `package.json`.** Keep `name`, `version`, `private`, and the `prettier` block minus its `overrides` (the angular HTML parser). Scripts: `dev: vite`, `build: tsc --noEmit && vite build`, `preview: vite preview`, `test: vitest run`. Add `"type": "module"`. No dependencies listed yet.

- [ ] **Step 3: Install.**

Run: `npm install react react-dom && npm install -D vite @vitejs/plugin-react typescript @types/react @types/react-dom tailwindcss @tailwindcss/vite vitest`
Expected: exits 0, new `package-lock.json`.

- [ ] **Step 4: Write configs.**
  - `vite.config.ts`: `defineConfig` imported from `vitest/config`, `plugins: [react(), tailwindcss()]`, `test: { environment: 'node' }`.
  - `tsconfig.json`: `target ES2022`, `lib [ES2022, DOM, DOM.Iterable]`, `module ESNext`, `moduleResolution bundler`, `jsx react-jsx`, `strict`, `noEmit`, `skipLibCheck`, `types ["vite/client"]`, `include ["src", "vite.config.ts"]`.
  - `index.html` (root): `lang="en"`, title `Daniel Manjares - Frontend Developer`, favicon `/favicon.jpg`, Inter from Google Fonts (`<link rel="preconnect">` + `family=Inter:wght@400;500;600;700&display=swap`), `<div id="root">`, `<script type="module" src="/src/main.tsx">`.

- [ ] **Step 5: Write source stubs.**
  - `src/index.css`: `@import "tailwindcss";`, `body` font-family `Inter, ui-sans-serif, system-ui, sans-serif`, white bg, `neutral-900` text; keyframes `fade-in` from `opacity:0; transform:translateY(8px)` to none; `.fade-in { animation: fade-in .5s ease-out both }`; `@media (prefers-reduced-motion: reduce) { .fade-in { animation: none } }`. Do not set a base `opacity: 0` anywhere (Review Focus 3).
  - `src/main.tsx`: imports `./index.css`, renders `<App />` in `StrictMode` into `#root`.
  - `src/App.tsx`: returns `<main>` containing the text `Daniel Aldreen Manjares` (replaced in Task 3).

- [ ] **Step 6: Rewrite `README.md`.** Title, one-line description, and the four commands (`npm run dev` → http://localhost:5173, `build`, `preview`, `test`). Remove the Angular CLI content.

- [ ] **Step 7: Verify.**

Run: `npm run build`
Expected: exits 0, `dist/index.html` exists.
Run: `npm run dev` and open http://localhost:5173
Expected: the name shows in Inter on white. Stop the server.

- [ ] **Step 8: Commit.**

```bash
git add -A
git commit -m "Replace Angular with Vite + React scaffold"
```

---

### Task 2: Content and helpers

**Files:**
- Create: `src/data.ts`, `src/lib.ts`
- Test: `src/lib.test.ts`

**Interfaces:**
- Produces from `src/lib.ts`:
  - `type ContactFields = { firstName: string; lastName: string; email: string; message: string }`
  - `buildMailto(to: string, f: ContactFields): string`. Returns `mailto:<to>?subject=<s>&body=<b>` where subject = `Portfolio message from <firstName> <lastName>` and body = `<message>\n\n<firstName> <lastName> <<email>>`, each passed through `encodeURIComponent`.
  - `yearsSince(year: number, now: Date = new Date()): number` → `now.getFullYear() - year`.
- Produces from `src/data.ts` (exact names and shapes):
  ```ts
  export const profile: { name: string; title: string; location: string; bio: string;
    avatar: string; avatarHover: string; resume: string; email: string;
    gmailCompose: string; startedCoding: number }
  export type Social = { name: string; icon: string; url: string; followers: string }
  export const socials: Social[]
  export type Promo = { badge: string; title: string; text: string; href?: string; cta?: string }
  export const promos: Promo[]
  export type Job = { role: string; org: string; period: string; bullets: string[] }
  export const experience: Job[]
  export const organizations: string[]
  export type Project = { name: string; description: string; tag: string; url?: string }
  export const clientProjects: Project[]
  export const personalProjects: Project[]
  export const stack: Record<string, string[]>
  export type Cert = { name: string; image: string }
  export const certifications: Cert[]
  export type JourneyItem = { image: string; url: string }
  export const journey: JourneyItem[]
  export const github: { url: string; contributions: number }
  ```

- [ ] **Step 1: Write the failing tests in `src/lib.test.ts`.**

```ts
import { test, expect } from 'vitest'
import { buildMailto, yearsSince } from './lib'

const f = { firstName: 'Ana', lastName: 'Cruz', email: 'ana@x.com', message: 'Hi & bye? #1\nSeñor' }
test('buildMailto targets the address with an encoded subject', () => {
  const url = buildMailto('danielaldreenm@gmail.com', f)
  expect(url.startsWith('mailto:danielaldreenm@gmail.com?subject=')).toBe(true)
  expect(new URL(url).searchParams.get('subject')).toBe('Portfolio message from Ana Cruz')
})
test('buildMailto keeps special characters intact in the body', () => {
  const body = new URL(buildMailto('a@b.com', f)).searchParams.get('body')
  expect(body).toBe('Hi & bye? #1\nSeñor\n\nAna Cruz <ana@x.com>')
})
test('buildMailto encodes spaces as %20, never +', () => {
  expect(buildMailto('a@b.com', f)).not.toContain('+')
})
test('yearsSince counts whole calendar years', () => {
  // local-time Date(y, m, d): an ISO string is UTC and shifts year in negative-offset zones
  expect(yearsSince(2024, new Date(2026, 10, 13))).toBe(2)
  expect(yearsSince(2026, new Date(2026, 0, 1))).toBe(0)
})
```

- [ ] **Step 2: Run and confirm failure.**

Run: `npm test`
Expected: FAIL, cannot resolve `./lib`.

- [ ] **Step 3: Implement `buildMailto` and `yearsSince` in `src/lib.ts`** per the Interfaces block.

- [ ] **Step 4: Run and confirm pass.**

Run: `npm test`
Expected: 4 passed.

- [ ] **Step 5: Write `src/data.ts`.** Real values come from `git show main:<path>`. Mock values are given here and get `// MOCK`.
  - `profile`: name `Daniel Aldreen Manjares`; title `Frontend Developer`; location `Batangas, Philippines · GMT+8`; bio = the About Me paragraph from `src/app/Components/about-component/about-component.html`, whitespace collapsed; avatar `/images/profile.jpg`; avatarHover `/images/DR.png`; resume `/Resume/Resume.pdf`; email `danielaldreenm@gmail.com`; gmailCompose = the Gmail URL in `src/app/Components/header-component/header-component.html`; startedCoding `2024`.
  - `socials`: LinkedIn, TikTok, GitHub with icon/url from `social-links-component.ts`, except the GitHub url is `https://github.com/dnlaldrn`. followers `500+`, `1.2k`, `40` (MOCK).
  - `promos` (MOCK): `{ badge: 'Coming soon', title: 'Stanza', text: 'A dorm listing app for Batangas City.' }`, `{ badge: 'Available', title: 'Open for freelance work', text: 'Frontend builds with React and Tailwind CSS.', href: profile.gmailCompose, cta: 'Send email' }`.
  - `experience`: role/org/period from `experince-component.html` (`Founder`/`Stanza`/`2025 - Present`; `BS-Computer Science`/`Batangas State University - TNEU`/`2024`; `Wrote my first code`/`At Home`/`2024`). Bullets (MOCK): Stanza: `Leading product and design for a dorm listing app`, `Building the frontend with React and Tailwind CSS`, `Setting up Supabase for listings and sign-in`, `Interviewing students about how they find dorms`. BS CS: `Coursework in data structures, algorithms and web development`, `Built SDO-Website and GreenQuest as student projects`, `Active in three student tech organizations`. First code: `Started with HTML and CSS tutorials`, `Built my first static web page`.
  - `organizations`: the 3 names from `organization-component.ts`.
  - `clientProjects` (MOCK): `{ name: 'Clinic Booking Site', description: 'Appointment booking site for a local clinic.', tag: 'Healthcare' }`, `{ name: 'Resort Landing Page', description: 'Landing page and inquiry form for a beach resort.', tag: 'Hospitality' }`.
  - `personalProjects`: names/descriptions from `projects-component.ts`; tags `Live`, `Beta`, `Soon`; SDO url as-is; GreenQuest url `https://greenquest-ph.vercel.app/` (fixes `https:/`); Stanza has no `url`.
  - `stack`: `{ Frontend: [...], Backend: [...], Tools: [...] }` from `tech-stack-component.ts`, with `MySql` spelled `MySQL`.
  - `certifications`: the 3 names from `certifications-component.ts` paired in order with `/images/certifications/cert1.png`…`cert3.png`.
  - `journey`: the 16 `{img, link}` entries from `src/app/services/gallery/gallery.ts` as `{ image, url }`, with everything from `?` on stripped from each url (tracking params). Each image links to its TikTok video, as it does today.
  - `github`: `{ url: 'https://github.com/dnlaldrn', contributions: 312 }` (contributions MOCK).

- [ ] **Step 6: Verify types.**

Run: `npx tsc --noEmit`
Expected: exits 0.

- [ ] **Step 7: Commit.**

```bash
git add src/data.ts src/lib.ts src/lib.test.ts
git commit -m "Add portfolio content and mailto/years helpers"
```

---

### Task 3: Section wrapper and top sections

**Files:**
- Create: `src/components/Section.tsx`, `src/sections/Nav.tsx`, `Hero.tsx`, `Stats.tsx`, `Community.tsx`, `Promos.tsx` (all in `src/sections/`)
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `data.ts` exports and `yearsSince` (Task 2); `.fade-in` (Task 1).
- Produces: `Section(props: { id?: string; title?: string; count?: number; delay: number; children: ReactNode }): JSX.Element`. It renders `<section id className="fade-in scroll-mt-20 py-8" style={{ animationDelay: `${delay}ms` }}>`; if `title`, an `<h2>` (small, bold) followed by a gray badge showing `String(count).padStart(2, '0')` when `count` is given. Each section component takes no props and passes its own `delay`.

- [ ] **Step 1: `Section.tsx`** per Interfaces.

- [ ] **Step 2: `Nav.tsx`.** `sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-neutral-200`. Left: `profile.name` linking to `#top`. Anchor links `#experience`, `#projects`, `#stack`, `#contact` are `hidden sm:flex` so 375px doesn't overflow. Right: `Resume` link to `profile.resume`, opening in a new tab. No `Section` wrapper.

- [ ] **Step 3: `Hero.tsx`** (`Section id="top" delay={0}`, no title). Avatar is an `<img>` (`rounded-xl`, ~96px) whose `src` swaps to `avatarHover` on `onMouseEnter`/`onMouseLeave` via `useState`; alt = `profile.name`. Then name (`h1`, bold), title, location (gray, with `/images/location.svg`), bio, and two buttons: **Download CV** (primary; `<a download href={profile.resume}>` with `/images/dlbuttonicon.svg`) and **Send Email** (secondary; `profile.gmailCompose`, external, `/images/mail.svg`).

- [ ] **Step 4: `Stats.tsx`** (`delay={80}`, no title). 3 cells in `grid grid-cols-3`: `personalProjects.length` "Projects", `certifications.length` "Certifications", `${yearsSince(profile.startedCoding)}+ yrs` "Coding". Big number, gray label.

- [ ] **Step 5: `Community.tsx`** (`title="Community" delay={160}`). One row per `socials` item: icon (24px), `followers` bold, `on <name>`, the whole row an external link.

- [ ] **Step 6: `Promos.tsx`** (`delay={240}`, no title). `grid sm:grid-cols-2 gap-4` of cards (border, `rounded-xl`, `p-5`, hover border `neutral-400` and `-translate-y-0.5`, transition). Each card: badge pill, title, text, and a CTA link if `href` is set.

- [ ] **Step 7: `App.tsx`.** `<Nav />` then `<main className="mx-auto max-w-3xl px-4">` with Hero, Stats, Community, Promos.

- [ ] **Step 8: Verify.**

Run: `npm run build`
Expected: exits 0.
Run: `npm run dev`
Expected: the 5 parts render in order; avatar swaps on hover; Download CV downloads the PDF.

- [ ] **Step 9: Commit.**

```bash
git add src/components src/sections src/App.tsx
git commit -m "Add nav, hero, stats, community and promo sections"
```

---

### Task 4: Experience, projects, stack, certifications, journey, GitHub

**Files:**
- Create in `src/sections/`: `Experience.tsx`, `Projects.tsx`, `Stack.tsx`, `Certifications.tsx`, `Journey.tsx`, `GitHub.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: `Section` (Task 3), `data.ts` (Task 2).

- [ ] **Step 1: `Experience.tsx`** (`id="experience" title="Experience" delay={320}`). Per job: role · org (bold/gray), period (right, gray), then the first 2 bullets. If `bullets.length > 2`, a button reads `+{bullets.length - 2} more` when collapsed and `Show less` when open, with `aria-expanded`. Expanded state is local `useState` per job (a small `JobItem` in the same file). Below the jobs: an `h3` "Organizations" and a plain list of `organizations`.

- [ ] **Step 2: `Projects.tsx`.** Two `Section`s: `id="projects" title="Client projects" count={clientProjects.length} delay={400}` and `title="Personal projects" count={personalProjects.length} delay={480}`. A local `ProjectCard` renders the card styling from Task 3 Step 6 with an `aspect-video` `bg-neutral-100` block showing `name[0]` large and gray, then the name, description, and tag pill. When `url` is set it's an external `<a>`; when it isn't, it's a `<div>`, never `href={undefined}`. Grid `sm:grid-cols-2`.

- [ ] **Step 3: `Stack.tsx`** (`id="stack" title="Stack" delay={560}`). One row per `Object.entries(stack)`: category label (gray, fixed width on `sm:`, stacked on mobile), then items joined with `, `.

- [ ] **Step 4: `Certifications.tsx`** (`title="Certifications" count={certifications.length} delay={640}`). `grid sm:grid-cols-3 gap-4` of cards: the image (`alt = name`) and the name, each card an external link to `image`.

- [ ] **Step 5: `Journey.tsx`** (`title="Journey" count={journey.length} delay={720}`). `flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2`. Each item is an external link to `url`, `shrink-0 w-40 snap-start`, containing `<img loading="lazy" alt={`Day ${i + 1}`}>` with `rounded-lg border`.

- [ ] **Step 6: `GitHub.tsx`** (`title="GitHub" delay={800}`). One line: an external link to `github.url` reading `{contributions.toLocaleString()} contributions in the last year`.

- [ ] **Step 7: Add the six to `App.tsx` after Promos,** in the order above.

- [ ] **Step 8: Verify.**

Run: `npm run build`
Expected: exits 0.
Run: `npm run dev`
Expected: Stanza has `+2 more`, which expands to 4 bullets and back. The Stanza card is not clickable; SDO and GreenQuest open in new tabs. The Journey strip scrolls sideways and shows 16 images.

- [ ] **Step 9: Commit.**

```bash
git add src/sections src/App.tsx
git commit -m "Add experience, projects, stack, certifications, journey and GitHub sections"
```

---

### Task 5: Contact, footer, cleanup and final check

**Files:**
- Create: `src/sections/Contact.tsx`, `src/sections/Footer.tsx`
- Modify: `src/App.tsx`
- Delete: `public/images/Darkmode-Icons/`

**Interfaces:**
- Consumes: `buildMailto`, `ContactFields` (Task 2); `Section` (Task 3).

- [ ] **Step 1: `Contact.tsx`** (`id="contact" title="Contact" delay={880}`). A controlled form with `useState<ContactFields>`: First name and Last name side by side on `sm:`; Email (`type="email"`); Message (`textarea`, 5 rows). All fields are `required` and each has a visible `<label htmlFor>`. The **Send** primary button's `onSubmit` calls `preventDefault()` then `window.location.href = buildMailto(profile.email, fields)`. Native validation already blocks invalid submits before this runs. Under the button, in gray: `Opens your email app with this message filled in.`

- [ ] **Step 2: `Footer.tsx`.** `border-t`, centered, `py-8`: `© 2026 Daniel Manjares` plus icon links for each of `socials` and a mail icon (`/images/mail.png`) linking to `mailto:${profile.email}`. Each icon link has `aria-label` = the network name.

- [ ] **Step 3: `App.tsx`.** Contact goes at the end of `<main>`, and `<Footer />` after `</main>`.

- [ ] **Step 4: Delete `public/images/Darkmode-Icons/`.** Confirm nothing references it.

Run: `grep -r "Darkmode" src index.html`
Expected: no output.

- [ ] **Step 5: Full verification.**

Run: `npm test && npm run build`
Expected: 4 tests pass; build exits 0.
Run: `npm run dev`. Check at 1280px and 375px widths:
  - All 14 parts render in spec order (Nav … Footer).
  - At 375px, `document.documentElement.scrollWidth <= window.innerWidth`, so there's no horizontal page scroll (Review Focus 5).
  - Clicking a nav anchor (at desktop width) lands with the section heading visible below the nav (Review Focus 4).
  - With reduced motion emulated (DevTools → Rendering → prefers-reduced-motion: reduce), every section is visible (Review Focus 3).
  - Submitting the empty contact form shows the browser's required-field message; submitting a filled form opens a `mailto:` URL.
  - `grep -n "MOCK" src/data.ts` lists the follower counts, promos, experience bullets, client projects and GitHub contributions.

- [ ] **Step 6: Commit.**

```bash
git add -A
git commit -m "Add contact form and footer, remove dark-mode icons"
```
