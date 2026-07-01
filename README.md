# Mirza Hussain — Portfolio v3

A from-scratch rebuild: Three.js hero (a RAG-style vector-space graph — the
"MH" node radiates out to project nodes the same way a retriever pulls
context around a query), a sun-aware dark/light theme, live LeetCode stats,
and a project list pulled directly from the resume.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` produces the production
build (Turbopack).

> Note: `next/font/google` fetches Space Grotesk, Inter, and IBM Plex Mono
> at build time, so the machine you build on needs normal internet access
> to fonts.googleapis.com. That was the only thing blocked inside this
> sandboxed environment; everything else (types, build, routes) is verified
> working here.

## What's here

- `src/app/page.tsx` — landing page, Three.js vector graph as the hero
- `src/components/VectorGraph.tsx` — the Three.js scene (react-three-fiber)
- `src/lib/theme.tsx` — theme provider: defaults to light/dark based on the
  sun's actual position at your location (falls back to local clock hours
  7am–7pm if geolocation is denied), with a manual toggle that overrides
  and persists in `localStorage`
- `src/details.ts` — the 4 projects pulled from the resume + shared `slugify`
- `src/app/second/…` — hub, profile, and project pages
- `src/components/LeetCodeStats.tsx` + `src/app/api/leetcode/route.ts` —
  live stats fetched server-side from LeetCode's GraphQL API (avoids
  browser CORS issues), cached for an hour
- `src/components/CertificatesSection.tsx` — links straight to your
  Coursera/HackerRank credential pages (no PDFs to host or keep in sync)

## Things to swap in

- `public/images/me.jpeg` and everything in `public/images/projects/` are
  solid-color placeholders — drop your real photo and project screenshots
  in at the same filenames (or update the paths in `src/details.ts` /
  `src/app/second/profile/page.tsx`).
- The **AI-Powered GitHub Documentation Generator**, **House Price
  Prediction**, and **Full-Stack Retail/Media** projects don't have GitHub
  repo links yet — add them to the `github_repos` array in `src/details.ts`
  if you want the "Repo" button to show up (it's hidden automatically when
  the array is empty).
- LeetCode stats pull from username `mirzamd` (matches your profile URL) —
  update `USERNAME` in `src/app/api/leetcode/route.ts` if that ever changes.

## Dependencies added

`three`, `@react-three/fiber`, `@react-three/drei`, `framer-motion`,
`react-icons` (+ `@types/three` as a dev dependency).
