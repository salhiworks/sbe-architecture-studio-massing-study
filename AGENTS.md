# For AI coding agents — the Oriel & Close starter

A static website for an architecture studio on the Service Business Engine
(`@profitstudio/service-business-engine` 1.0.0 from npm, pinned:
`service-business-engine.lock.json`). Vite 8 + React 19 + TypeScript, plain CSS.
The engine's own rules come first — read them in the installed package:

```
node_modules/@profitstudio/service-business-engine/docs/AGENT-GUIDE.md   rules for agents (secrets, setup, exit codes)
node_modules/@profitstudio/service-business-engine/docs/VITE.md          build, pages, hosting
node_modules/@profitstudio/service-business-engine/docs/API.md           every function
```

## Rules

1. **Engine boundaries.** Use only the package's public entries
   (`virtual:service-business-engine`, `…/form`, `…/react`, `…/demo`,
   `…/vite`, the root). Never import from `node_modules/…/dist/*` paths, never
   query a table, never put a secret anywhere in this folder. Never build a
   second dashboard: `/admin/` is the engine's.
2. **The form's rules are the engine's.** `src/quote/QuoteForm.tsx` lays out
   the controller's state; validation, request keys, retries, paused and
   changed forms stay in the controller.
3. **Pages are written at build time.** `src/site/templates.tsx` renders the
   same components as the browser from **published** data; `main.tsx` takes
   the HTML over (hydration). Anything that renders differently on the server
   and in the browser (dates of "now", random values, browser-only APIs during
   the first render) breaks it — use `useMounted()` for browser-only parts.
4. **Content is bounded.** New owner-editable content goes into
   `src/site/content.ts` with a default and a stable id; never an unrestricted
   page builder. Accent colours only from `ACCENTS` (contrast-checked).
5. **Honesty.** Oriel & Close and its projects are demonstration content; the bundled
   photographs are real stock photographs (Pexels licence, PHOTOS.md), never
   presented as this business's work. Never generate photographs with AI, never
   add a visible stock credit or branding, never pair unrelated photos as a
   before and after. Never present them as real work,
   never invent reviews, ratings, certifications, years in business or
   guarantees. Demo data stays fictional (`.example`, drama-range numbers).
   Architecture especially: no ARB registration, RIBA chartered status,
   awards or publications unless the owner holds them; never a promise that
   planning permission, listed building consent or a building warrant will be
   granted; no build costs, fee percentages or timescales presented as real
   (fees are the owner's, in the dashboard); consents in general, honest terms
   for Scotland's system (planning permission, building warrant, listed
   building consent, conservation areas) — the owner adapts them elsewhere.
9. **The Massing Study is a drawing, not advice.** `src/components/MassingStudy.tsx`
   projects fixed 3D boxes (no randomness: the build and the browser draw the
   same SVG). Its volume ids are content ids (`massing.<id>`) and the brief's
   `?massing=` value; `MASSING` in `src/site/model.ts` maps each to a service
   and an option id of `src/site/niche.ts` — keep them in step.
6. **Modes never stand in for each other.** No demo or preview fallback in a
   live build; the demo makes no network request.
7. **Upgrading the engine** — README "Updating the engine"; always
   `npm run verify:engine` afterwards.
8. **The security check is the engine's and optional.** `src/quote/QuoteForm.tsx`
   uses `useTurnstile` + `<Turnstile>` (README, “A security check on the
   form”). Never load Cloudflare's script yourself; never put the Turnstile
   secret key in a `VITE_` variable (it goes in `.sbe/setup.env`). Off — no
   `VITE_TURNSTILE_SITE_KEY` — nothing renders and nothing loads.

## Checks before you finish

```bash
npm run typecheck && npm run build:demo && npm test
```
