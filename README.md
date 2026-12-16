# MyPortfolio

Personal portfolio of Daniel Aldreen Manjares, built with Vite, React, TypeScript and Tailwind CSS.

All page content lives in `src/data.ts`. Values marked `// MOCK` are placeholders.

Projects use horizontal rows with placeholder SVG logos in `public/images/projects`.
Replace each project's `logo` path in `src/data.ts` when final artwork is available.
Two projects appear initially; **Show more** reveals the rest.

The **Sample Edit Videos** section plays the four supplied MP4s inline. Originals and
preview images live in `public/Sample Edits`, which Vite copies into each build.
Keep new media in `public`, since `dist` is replaced when building. Add entries to
`sampleEditVideos` in `src/data.ts` with a `title` and video `url`, plus an optional
`thumbnail` poster path and `description`. Click a preview to load its player; players pause other
samples when played, and include a link to open the video directly.
Only two samples appear initially; **Show more** reveals the rest and **Show less** collapses them. **View all videos** opens `/videos` with every sample.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type check + production build into dist/
npm run preview  # serve the production build
npm test         # unit tests (Vitest)
```
