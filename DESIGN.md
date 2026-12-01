# Oriel & Close — design

**Oriel & Close** is a fictional architecture practice in Glasgow (demonstration
content; no registration, membership, award or client is claimed). The name
joins two Glasgow building words: an *oriel*, the projecting bay window of so
many of the city's tenements and villas, and the *close*, the common entry of a
tenement. Concepts explored and the choice: `concepts/architecture-studio-massing-study/`.

## The business

What a small practice sells, and how a client asks for it:

- **The offer** is staged professional work, not a product: feasibility and
  site studies (what a building or plot could become), new one-off houses,
  extensions and alterations, conversions (roof spaces, steadings and
  outbuildings, change of use), applications (planning, listed building
  consent, certificates of lawfulness, the building warrant — for the
  practice's own design or someone else's), and interiors and fit-out.
- **What a client is buying** is a *fee proposal*: the stages the practice
  would carry out and what each costs. The building work is priced later, by a
  builder, from the practice's drawings. So the site never promises a build
  price, and the receipt promises only a written fee proposal.
- **Scotland's consents** (the demo is in Glasgow; read on gov.scot and
  mygov.scot, 2026-11-28): *planning permission* is about how a building looks
  and affects its surroundings; a *building warrant* is about how it is built
  and must be granted **before work starts** (a completion certificate
  follows); *listed building consent* is separate from planning permission;
  householder permitted development rights are **narrower for flats, listed
  buildings and conservation areas**, and a certificate of lawfulness can
  confirm that a project needs no permission. Tenement flats share common
  parts: work to the roof, outside walls, close or back court usually needs
  the other owners' agreement. The site says all this in general terms and
  never promises an outcome; CUSTOMIZE.md tells an owner in England or Wales
  what to rewrite (building regulations, Party Wall Act).
- **Regulated title.** "Architect" is a protected title in the UK (ARB). The
  demo claims no ARB registration and no RIBA/RIAS chartered status;
  CUSTOMIZE.md asks the owner to add theirs only if they hold them.

### What the brief asks (and why)

An architect replying usefully needs: **what kind of project** (and, per
service, the one question that shapes it — which kind of extension, what is
being converted, where a new house would go, which applications), **the
building** (what it is now, listed or in a conservation area, whether the
person asking owns it — in a tenement, other owners matter), **where it is**
(an area or town and an optional postcode — never a street address before the
practice has replied), **where they are up to** (an idea, a brief, drawings,
planning permission, ready for a builder), **a rough budget band for the
building work** (not the fee; "not decided" allowed) and **timing** (a
preference, with the honest note that design and consents take months).

Never asked: a full address, title deeds or documents, bank details, access or
alarm details, when the home is empty, dates of birth. Files are not uploaded
(the engine takes no visitor attachments); the practice asks for drawings or
photos when it replies.

## The concept: the Massing Study

Before rooms, an architect tests **volumes**. The home page puts that first
conversation in the visitor's hands: an axonometric drawing (isometric
projection, true vertical) of an ordinary two-storey house on its plot, with a
street, a garden path and a tree, drawn in hairline on plaster. Six kinds of
project — rear extension, side or wraparound, two storeys, rooms in the roof,
garden studio, a new house — are buttons (`aria-pressed`). Choosing one
**places** its volume on the model in red sandstone (it settles down onto the
plot, its shadow fading in; nothing moves with reduced motion), changes the
drawing's description for screen readers, and the card beside it says what
that kind of project usually involves and opens the brief with the service and
the kind of project already answered (`/quote/?service=extensions&massing=rear`).
"A new house" turns the existing house into a dashed outline and stands a new
L-shaped volume on the plot. Without JavaScript the six are a list, each with
its note and link, beside the drawing of the first.

It is deliberately schematic: no sizes, no costs, no "you can build this" —
"Schematic — not a design, not to scale, not advice on your building" sits
under the drawing. The geometry is fixed (`MassingStudy.tsx`): boxes in metres,
projected, only faces turned to the viewer drawn, back to front — the build
and the browser draw the same SVG.

## Composition

- **A practice's monograph.** A plaster-white page on a twelve-column grid; the
  headline set across the full width in Geist Light at up to 9.4 rem with one
  phrase in Bodoni Moda italic; the introduction and the two actions in the
  right-hand columns; then a **full-bleed photograph** (2:1, 4:5 on phones)
  crossed by a **datum line** — ▽ … ±0.00 — drawn in as the page arrives.
- The **datum** (▽ and a hairline) is the opening rule of every section, as
  levels open a section drawing.
- **The practice**: a tall photograph and a short statement, offset.
- **The Massing Study** on a pale concrete band.
- **Services as an editorial spread**: six plates of different sizes and
  proportions placed off-grid like a printed monograph, each captioned with a
  sandstone number, the name, one line and how it is priced.
- **Selected work**: one project full-bleed (21:9) with its title in Bodoni
  italic, then the **project index** practices publish — number, title, kind
  of work — whose photograph appears beside the list for the row under the
  pointer or keyboard (CSS only; on phones each row carries a thumbnail).
- **Consents** — planning, warrant, listed building — under a heavy soot rule.
- **How a project runs** as a **scale bar**: alternating soot and white
  segments, one per stage (vertical on phones).
- The areas as a line of large light type; a **soot closing band** with the
  largest type on the site; a soot footer.
- Square corners everywhere; no shadows except the drawing's.

### Distinct from the collection

No title block or sheet numbers (Verge & Valley), no tracing paper or plan
overlay (Lintel Works), no specification table, monospace labels or condensed
grotesk (LIMNER), no dark hero with a mounted photograph (Ampersand,
Temperate), no arches (Ashlar & Rowan), no rounded cards (Clearday). The
collection's first three-dimensional drawing, its first full-bleed photographic
hero under a full-width headline, and its first project index.

## Type

| Use | Face | Fallback (metric-matched, `size-adjust`) |
|---|---|---|
| Display (300) — headlines, section titles | Geist Variable (OFL, `@fontsource-variable/geist` 5.3.0) | Arial at 101.3 % (weights 100–349) |
| Text (400–500) | Geist Variable | Arial at 103.1 % (350–549) |
| Labels (550, tracked capitals) | Geist Variable | Arial Bold at 94.9 % (550–900) |
| Italic accents, project titles, the massing card | Bodoni Moda Variable italic (OFL, `@fontsource-variable/bodoni-moda` 5.3.0, `wght-italic`) | Georgia Italic at 97.3 % |

Measured with `scripts/measure-fonts.mjs` (Chromium, macOS) against the served
build; `tests/fonts.spec.ts` checks that the hero keeps its lines when the web
fonts never arrive. Geist's latin file is preloaded.

## Colour

| Token | Value | Use |
|---|---|---|
| plaster | `#f6f5f1` | page ground |
| concrete | `#ecebe6` | the Massing Study band, cards, chosen answers |
| soot | `#171614` | display type, closing band; `#201f1c` footer |
| graphite | `#2b2a27` | text (13.2:1 on plaster) |
| stone | `#5f5d57` | secondary text (6.0:1 on plaster, 5.5:1 on concrete); `#a9a69e` on soot (7.4:1) |
| red sandstone | `#a2432b` | drawing colour of a proposed volume, numbers, rules — large or decorative only |
| blond sandstone | `#d8c39e` / `#efe7d8` | the plot in the drawing |

**Owner accents** (buttons, links; `src/site/palette.ts`): Soot `#2a2a28`
(default), Red sandstone `#8e3a24`, Clyde blue `#1f4566`, Moss `#3a5a3c`,
Heather `#5a3d5c` — each at least 6.3:1 against plaster, concrete and white,
with white text on it.

## Photography

Real Pexels photographs (PHOTOS.md): a house reaching over a snowy slope at
dusk for the hero, a sunlit concrete room for the practice, a card site model,
timber, render and glass, a sandstone terrace in Glasgow's West End and the
city from the air for the areas. Chosen for one temperature — cool daylight,
concrete, timber — and for architecture photographed as architecture (no
interiors styled for sale, no people). Every project is labelled a
demonstration and describes only what its photograph shows.

## The brief (form)

Five steps — **The project, The building, Stage and budget, Your details,
Check and send** — with the progress drawn as a scale bar (done segments soot,
the current one half sandstone). Choices are square cards with a sandstone
inner edge when chosen; the review groups answers under the step that asked
them, each with "Change"; the terms say "This asks for a fee proposal — it
does not appoint us" and that nothing is a price for the building work. The
receipt says what happens next: a reply, a written fee proposal, nothing
agreed unless accepted.
