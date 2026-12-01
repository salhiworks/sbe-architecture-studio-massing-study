// The demo: a complete fictional Oriel & Close, run entirely in the browser
// by the engine's Demo Engine (`npm run dev:demo`, `npm run build:demo`). It
// makes no Supabase or Resend request and is never indexed. Everything here is
// invented: the practice, its contact details (a reserved .example domain and
// an Ofcom drama-range number) and the briefs. The projects are EXAMPLES of
// how the practice presents its work, illustrated with real stock photographs
// (Pexels, PHOTOS.md): they describe only what each photograph shows — no
// client, place, date, cost, award or outcome is claimed, and none of the
// buildings shown is the practice's work. No prices are set: an architect's
// fee is the owner's to state (CUSTOMIZE.md).
import type { DemoOptions } from '@profitstudio/service-business-engine/demo';
import { niche } from './niche';
import { PHOTOS, type PhotoId } from './photos.generated';

const base = typeof import.meta.env === 'object' && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/';
/** A bundled photo at its largest processed width (the website itself picks the right size). */
const photo = (id: PhotoId) => ({
  src: `${base}photos/${id}-${Math.max(...PHOTOS[id].widths)}.webp`,
  alt: PHOTOS[id].alt,
  width: PHOTOS[id].width,
  height: PHOTOS[id].height,
  role: 'detail' as const,
});
const EXAMPLE =
  'An example of how a project is presented here, illustrated with a stock photograph (credited in the starter) — not a building this practice designed. The notes describe what the photograph shows and how a practice might approach a building like it.';

export const demo: DemoOptions = {
  niche,
  storageKey: 'oriel-close-demo',
  // The demo practice's own words (the schema's defaults name no practice or town).
  content: {
    'home.eyebrow': 'Architects · Glasgow and the west of Scotland',
    'home.intro':
      'A small architecture practice in Glasgow for houses, extensions, conversions and interiors — from the first question of what is possible to the drawings a builder works from.',
    'about.intro':
      'Oriel & Close designs houses, extensions, conversions and interiors across Glasgow and the west of Scotland — tenement flats and sandstone villas, cottages and new houses on difficult plots — and takes them through planning and the building warrant.',
    'areas.intro': 'Most of our projects are in Glasgow and the towns and villages around it. If yours is further away, ask anyway — we will tell you straight away whether we can help.',
    'footer.note': 'An architecture practice in Glasgow.',
    'seo.description':
      'Oriel & Close is an architecture practice in Glasgow designing houses, extensions, conversions and interiors, with feasibility studies and planning, listed building and building warrant applications.',
  },
  business: {
    name: 'Oriel & Close',
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
    units: 'metric',
    countryCode: 'GB',
    email: 'studio@oriel-close.example',
    phone: '0141 496 0718',
  },
  prices: {
    feasibility: { startingPriceMinor: null },
    'new-homes': { startingPriceMinor: null },
    extensions: { startingPriceMinor: null },
    conversions: { startingPriceMinor: null },
    'planning-and-listed': { startingPriceMinor: null },
    interiors: { startingPriceMinor: null },
  },
  areas: [
    { name: 'West End', postcodePrefixes: ['G11', 'G12'] },
    { name: 'Southside', postcodePrefixes: ['G41', 'G42', 'G43'] },
    { name: 'Dennistoun', postcodePrefixes: ['G31'] },
    { name: 'Merchant City', postcodePrefixes: ['G1'] },
    { name: 'Bearsden and Milngavie', postcodePrefixes: ['G61', 'G62'] },
    { name: 'Paisley', postcodePrefixes: ['PA1', 'PA2'] },
    { name: 'Helensburgh', postcodePrefixes: ['G84'] },
  ],
  projects: [
    {
      slug: 'gable-glazed-to-the-ridge',
      title: 'A gable glazed to the ridge',
      summary: 'Example: the end wall of a rendered house opened with oak-framed glass right up to the roof.',
      story: `${EXAMPLE}\n\nThe photograph shows the gable of a white-rendered house, glazed in tall oak-framed panes that follow the slope of the roof up to the ridge, above an old weathered timber beam.\n\nOpening a gable like this changes the structure of the end wall and the way the room inside is heated and shaded, so it is drawn with an engineer and checked for overheating and privacy as well as for the view.`,
      services: ['extensions'],
      featured: true,
      images: [photo('glazed-gable')],
    },
    {
      slug: 'house-over-the-slope',
      title: 'A house that lifts over the slope',
      summary: 'Example: a two-storey house whose upper floor reaches out over a glazed ground floor.',
      story: `${EXAMPLE}\n\nThe photograph shows a white house at dusk above a snow-covered slope. The upper floor is a long white volume lined with timber underneath; it projects beyond the storey below, sheltering a glazed room that opens towards the view.\n\nOn a sloping site, a volume like this is usually tested early in a massing study: how far it can reach, what it shades, and what it looks like from the road below.`,
      services: ['new-homes'],
      images: [photo('hero-wide')],
    },
    {
      slug: 'timber-house-at-dusk',
      title: 'A timber house at dusk',
      summary: 'Example: a small single-storey house in vertical dark timber with a black metal roof.',
      story: `${EXAMPLE}\n\nThe photograph shows a low house clad in vertical boards of dark timber under a black profiled-metal roof, two wall lamps lit beside its doors, a timber deck along its front and a gravel garden laid with stepping stones.\n\nA simple long form like this is often where a small new house or a garden studio begins: one roof, one material, the openings placed for the light and the view.`,
      services: ['new-homes', 'extensions'],
      featured: true,
      images: [photo('svc-new-homes')],
    },
    {
      slug: 'concrete-room',
      title: 'A room of concrete and light',
      summary: 'Example: tall concrete walls lit from one edge — two views of the same space.',
      story: `${EXAMPLE}\n\nThe two photographs show one space: tall walls of smooth concrete panels marked by the regular holes of their formwork ties, lit by a narrow strip of daylight, with a few low concrete blocks used as seats.\n\nIn a room this plain, the joints of the panels and the edge where the daylight enters are the design, so they are drawn to the millimetre.`,
      services: ['interiors'],
      images: [photo('concrete-room-a'), photo('concrete-room-b')],
    },
    {
      slug: 'cantilevered-stair',
      title: 'Treads from the wall',
      summary: 'Example: timber stair treads cantilevered from a plain grey wall.',
      story: `${EXAMPLE}\n\nThe photograph shows timber treads fixed into a smooth grey wall, each one standing out on its own with no string or riser below it.\n\nA stair like this depends on what the wall is made of and how the treads are fixed into it, so it is designed with a structural engineer and checked against the building standards for the rise, the going and the guarding.`,
      services: ['interiors'],
      images: [photo('svc-interiors')],
    },
    {
      slug: 'concrete-stair-to-the-light',
      title: 'A stair to the light',
      summary: 'Example: a straight concrete stair climbing beside a bare wall towards daylight.',
      story: `${EXAMPLE}\n\nThe photograph shows a straight flight of concrete steps rising beside a bare concrete wall towards an opening full of daylight, with a single thin steel handrail.`,
      services: ['interiors'],
      images: [photo('concrete-stair')],
    },
    {
      slug: 'board-marked-corner',
      title: 'A board-marked corner',
      summary: 'Example: the corner of a concrete building, cast against timber boards, under a clear sky.',
      story: `${EXAMPLE}\n\nThe photograph shows the corner of a concrete building whose walls carry the grain of the timber boards they were cast against, standing against a clear blue sky.`,
      services: ['new-homes'],
      images: [photo('concrete-wall')],
    },
    {
      slug: 'inside-a-timber-barn',
      title: 'Inside a timber barn',
      summary: 'Example: the frame of an old barn — the kind of building a conversion begins with.',
      story: `${EXAMPLE}\n\nThe photograph shows the inside of an old timber barn: posts and crossing braces, with sunlight coming through the gaps between the boards.\n\nA conversion starts by recording a frame like this and deciding what has to stay visible, so that insulation, windows and services are fitted around the structure rather than hiding it.`,
      services: ['conversions'],
      images: [photo('svc-conversions')],
    },
  ],
  leads: [
    { name: 'Iona Strachan', service: 'extensions', ageHours: 5, status: 'new', area: 'Southside', seen: false, note: 'Semi-detached villa, kitchen to the garden. Conservation area — not sure what that means for us.' },
    { name: 'Callum Reid', service: 'conversions', ageHours: 30, status: 'contacted', area: 'West End' },
    { name: 'Morven Quigley', service: 'feasibility', ageHours: 80, status: 'quote_sent', estimatedValueMinor: 180000, area: 'Helensburgh' },
    { name: 'Tomasz Brannigan', service: 'planning-and-listed', ageHours: 190, status: 'won', estimatedValueMinor: 240000, area: 'Dennistoun' },
  ],
  owner: { email: 'owner@oriel-close.example', password: 'oriel-demo' },
};

export default demo;
