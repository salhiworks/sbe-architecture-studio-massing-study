# Making Oriel & Close yours

Most of the website is the owner's to change in the dashboard, without code.
A few things are code on purpose: the layout, the services' questions, the
colours a design can carry, the bundled photographs.

## In the dashboard (`/admin/`)

**Settings** — the business's name (it is the wordmark, the page titles and
the footer), phone, email, address, messaging link, the website's address,
**Region and currency** (language, time zone, currency — prices show only
once a currency is chosen), **Service areas** (name + postcode beginnings),
taking online requests on or off, the urgent notice, **Email** (the sender
name and address request emails come from — a separate setting: change the
sender name too when you rename the business). The default words
of the website name no business and no town: read every section of
**Website** anyway and make it yours.

**Services** — names, summaries, descriptions, starting price and price note,
a photo per service, which services are offered, and the project brief's
questions. A starting price is optional: most practices leave it empty and
keep the price note (“A fee proposal after a first meeting”). In a
description, lines that start with `- ` become the **What it includes** list
on the service page; blank lines separate paragraphs.

**Projects** — the portfolio: title, place (a neighbourhood, never a street
address), month, services, summary, story and photos. Give a pair of photos
the roles **Before** and **After** with the same pair number and the project
page shows a before-and-after comparison. Only published projects are public.

**Website** — the words and pictures of `src/site/content.ts`:

| Section | What it controls |
|---|---|
| Brand | logo (optional; otherwise the name is set as the wordmark beside the axonometric block, an `&` in Bodoni italic), accent colour (Soot, Red sandstone, Clyde blue, Moss, Heather — every one keeps text readable), the short descriptor beside the name |
| Home page — top | the line above the headline, the headline (put words between `*asterisks*` for the Bodoni italic), the introduction, the main photo (landscape, about 2:1), the button and the second link (by default it jumps to the Massing Study) |
| Home page — the practice | the title and text beside the tall photograph |
| The Massing Study | the axonometric house on the home page: show it or not, its title and introduction, and your note for each of the six volumes (rear extension, side or wraparound, two storeys, rooms in the roof, garden studio, a new house). **Leave a note empty to leave that volume out** — e.g. clear “A new house” if you do not design new houses. The notes say what each kind of project usually involves: keep them general and honest, and adapt them to the planning system where you work. The drawing itself is code |
| Home page — sections | the services' title and introduction, the projects' title and introduction, “Planning, warrants and listed buildings” (title and text), the stages of “How a project runs” (up to six), the closing call to action |
| About page | title, introduction, text, photo, up to four principles |
| Service areas page | title, introduction, photo (the list itself is in Settings) |
| Contact page | introduction, when you answer (optional) |
| Questions and answers | up to eight, shown on Contact and the project brief |
| Privacy page | the text. **Check it against how you really handle briefs before publishing** |
| Footer | short line, legal line (company number, ARB registration if you hold it…), Instagram, “Owner sign-in” link on or off |
| Search engines | the home page's description |

Save draft → Preview → Publish. Published words show at once; the pages search
engines read change at the next build (README, “Publishing”).

## Selling outside the UK

The demo practice is in Glasgow, so the samples are British: English as
written in the UK, pounds, the London time zone, metres and postcodes. A
business elsewhere changes these in the dashboard, without code:

- **Settings → Region and currency.** *Language and region* (a code such as
  `en-US`, `en-IE`, `fr-FR`) sets how dates and amounts are written and
  the language every page declares (`<html lang>`, written into the pages at
  the next build). *Currency* — choose it before entering prices: it cannot
  change once amounts are recorded. *Time zone* — request times and the dates
  visitors may choose follow it (a new installation starts on UTC).
  *Measurements* — metric or imperial.
- **The budget band is in pounds.** The brief's “Roughly what is the budget
  for the building work?” offers bands written in pounds (`src/site/niche.ts`
  for a new installation, Services → Request form on a running website):
  rewrite the labels for another currency. (The engine also has its own
  budget field, Settings → Request form, with ranges in your currency; use
  one or the other, not both.)
- **Consents are Scotland's.** The default words describe planning
  permission, the building warrant, listed building consent and conservation
  areas as they work in Scotland. Elsewhere in the UK the second is “building
  regulations approval” (and there is a Party Wall Act in England and Wales):
  rewrite the Massing Study notes, the consents text, the FAQ and the service
  descriptions for your system.
- **Phone numbers.** Write the public phone (Settings → Contact methods) the
  way your customers dial it. The call link keeps only the digits and a
  leading `+`, so the international form (`+33 1 23 45 67 89`) works from
  anywhere. Visitors may type any number of 6–15 digits, with spaces,
  brackets, dots, dashes and a leading `+`.
- **Words that are code.** The form's own labels (“Postcode”, “Your name”…)
  and the page furniture are English in
  `src/quote/QuoteForm.tsx` and `src/components`; change them there for
  another language or for “ZIP code”. Everything the owner writes is in the
  dashboard.

## In the code

| To change | Edit | Then |
|---|---|---|
| The services and their questions for a **new** installation | `src/site/niche.ts` | `setup` installs them in a new project. On a running website, change them in the dashboard instead — never reuse an option id for a different meaning |
| The defaults of the dashboard's fields, or add a field | `src/site/content.ts` (+ the component that shows it) | Keep field ids: they are the stored keys |
| The accent colours the owner may choose | `src/site/palette.ts` → `ACCENTS` | Each must keep 4.5:1 contrast with plaster (`#f6f5f1`), concrete (`#ecebe6`) and white both ways — check before adding one |
| The volumes of the Massing Study (a new one, or the house drawn) | `src/components/MassingStudy.tsx` (`HOUSE`, `VOLUMES`, `LABELS`) and `MASSING` in `src/site/model.ts` | Add its note field in `content.ts`, and, if it pre-answers a question, the option id in `niche.ts` |
| Which steps of the brief a question appears on | `src/quote/QuoteForm.tsx` → `BUILDING_KEYS` (“The building”), `STAGE_KEYS` (“Stage and budget”); every other question is on “The project” | — |
| Colours, type, spacing | `src/styles/index.css` (tokens at the top) | DESIGN.md says what each is for |
| The demo | `src/site/demo.ts` | Fictional data only: `.example` addresses, drama-range phone numbers |
| The address and indexing | `.env` → `SITE_URL`, `SITE_INDEXING=off` | — |

### Replacing the bundled photographs

The bundled photographs are real stock photographs under the Pexels licence
(PHOTOS.md; credits in ASSETS.md) — illustration, never your business's work.
They fill the home page, the service pages and the About and Areas pages
until the owner uploads photos in the dashboard — the dashboard's photos
always win. Projects never use bundled photos on a live website.

To change the bundled set itself: put your masters (at least 2000 px wide)
in a folder **outside** the repository, edit `photos.json` (one entry per
photo: id, master file, widths, crop, alternative text), then in this folder:

```bash
npm install --no-save sharp@0.34.5          # once: the image tool (not part of the website)
node scripts/process-photos.mjs --masters <folder>
```

It writes AVIF and WebP at three or four widths to `public/photos/` and the
registry `src/site/photos.generated.ts`. Update PHOTOS.md with where each
photo came from and its licence. Never hotlink; never use a photo whose
licence you cannot state.

### What to leave alone

- The request form's rules (validation, request keys, retries, a changed
  form, a paused business) belong to the engine's form controller. Change the
  layout in `src/quote/QuoteForm.tsx`, never the rules.
- `src/site/templates.tsx` renders the same components the browser does; the
  data it embeds is public data only. Never pass it anything private.
- The dashboard is the engine's (`/admin/`). Do not build another one.

## Your registrations and memberships

The demo names none, because a demonstration practice has none. In the UK
the title “architect” is protected: only people on the Architects
Registration Board (ARB) register may use it in business. **Add your ARB
registration, and your RIBA (or RIAS) chartered status, if you hold them** —
in the About text or the footer's legal line, in your own words, only when
true and current. If your practice is not run by a registered architect,
change the descriptor (“Architects”) and the wording throughout to what you
are (for example “Architectural design”). Professional indemnity insurance,
awards and publications: the same rule — only what is true, never copied
from another practice.

## Consents and fees, said honestly

The default words explain what planning permission, a building warrant and
listed building consent are, and say plainly that the decisions are the
council's. Never promise that an application will succeed or how long it will
take. The brief asks for a rough budget band for the building work, never a
price for it, and the receipt promises only a fee proposal. If you publish
fees, put them in Services (starting price and price note) — never a
percentage of a build cost you have not seen.
