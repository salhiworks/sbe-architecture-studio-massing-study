// Oriel & Close's services and the questions the project brief asks for each —
// what an architect needs before writing a FEE PROPOSAL (DESIGN.md, "The
// business"): what kind of project, what the building is, whether it is
// listed or in a conservation area, whether the person asking owns it, where
// they are up to, a rough budget band and timing. It is a brief for a
// conversation, never a price for the build.
// Never asked: a full address (an area and an optional postcode only), title
// deeds or documents, bank details, alarm or access details, when the home is
// empty.
// `service-business-engine setup` installs these in a new Supabase project;
// after that the owner changes them in the dashboard (Services, Request form)
// and this file is only used for the development preview and the demo.
// Option ids and question keys are permanent: change a label freely, never
// reuse an id for a different meaning. The Massing Study
// (src/components/MassingStudy.tsx) pre-answers project_type (rear, side,
// two-storey, studio) and conversion_type (roof) by these option ids.
import { defineServiceNiche } from '@profitstudio/service-business-engine';

const options = (...pairs: Array<[string, string]>) => pairs.map(([id, label]) => ({ id, label }));

export const niche = defineServiceNiche({
  id: 'architecture-studio',
  label: 'Architecture Studio',
  contact: { mode: 'email_or_phone', preferred: ['email', 'phone'] },
  location: { area: 'required', postcode: 'optional', address: 'hidden' },
  description: 'optional',
  questions: {
    feasibility_question: {
      kind: 'multiSelect',
      label: 'What would you like to find out?',
      required: true,
      options: options(
        ['possible', 'Whether what we have in mind is possible'],
        ['options', 'A few ways the building or site could work'],
        ['planning', 'How planning might see it'],
        ['buy', 'Whether a property or plot is worth buying'],
        ['scope', 'Roughly what a project like this involves, before we commit'],
      ),
    },
    project_type: {
      kind: 'select',
      label: 'Which kind of extension?',
      required: true,
      options: options(
        ['rear', 'A single-storey extension at the back'],
        ['side', 'A side or wraparound extension'],
        ['two-storey', 'An extension over two storeys'],
        ['studio', 'A separate garden room or studio'],
        ['alterations', 'Alterations inside — opening up, moving rooms'],
        ['unsure', 'Not sure yet — that is part of the question'],
      ),
    },
    conversion_type: {
      kind: 'select',
      label: 'What is being converted?',
      required: true,
      options: options(
        ['roof', 'A loft or roof space, with dormers or roof windows'],
        ['outbuilding', 'A garage, steading, barn or outbuilding'],
        ['commercial', 'A shop, office or church into a home'],
        ['split', 'One house into flats, or flats into one house'],
        ['other', 'Something else'],
      ),
    },
    new_home_site: {
      kind: 'select',
      label: 'Where would the new house go?',
      required: true,
      options: options(
        ['plot', 'On a plot we own'],
        ['buying', 'On a plot we are thinking of buying'],
        ['garden', 'In the garden of an existing house'],
        ['replace', 'In place of a house that is there now'],
        ['looking', 'We have not found a site yet'],
      ),
    },
    approval_needed: {
      kind: 'multiSelect',
      label: 'Which applications do you think you need?',
      help: '“Not sure” is a fine answer — telling you which consents a project needs is part of the work.',
      required: true,
      options: options(['planning', 'Planning permission'], ['listed', 'Listed building consent'], ['warrant', 'A building warrant'], ['lawful', 'A certificate of lawfulness'], ['unsure', 'Not sure']),
    },
    approval_status: {
      kind: 'select',
      label: 'Is there a design already?',
      options: options(['none', 'No — we need one'], ['ours', 'We have our own drawings or sketches'], ['refused', 'An application was refused and we want to try again'], ['other-designer', 'Another designer started it']),
    },
    interior_scope: {
      kind: 'multiSelect',
      label: 'Which parts of the interior?',
      required: true,
      options: options(
        ['layout', 'The layout: moving or opening up rooms'],
        ['kitchen', 'A kitchen'],
        ['bathroom', 'Bathrooms'],
        ['joinery', 'Built-in joinery, storage, stairs'],
        ['lighting', 'Lighting and finishes'],
        ['workplace', 'A shop, studio, office or restaurant'],
      ),
    },
    building_type: {
      kind: 'select',
      label: 'What is the building now?',
      options: options(
        ['tenement', 'A flat in a tenement or a block'],
        ['terrace', 'A terraced house'],
        ['semi', 'A semi-detached house'],
        ['detached', 'A detached house or villa'],
        ['cottage', 'A cottage, steading or farm building'],
        ['commercial', 'A shop, office or other non-residential building'],
        ['empty', 'Nothing yet — an empty site'],
      ),
    },
    protection: {
      kind: 'select',
      label: 'Is it listed, or in a conservation area?',
      help: 'The council can tell you, or its online map. Either one changes which consents are needed, and how a design is approached.',
      options: options(['listed', 'It is a listed building'], ['conservation', 'It is in a conservation area'], ['both', 'Both'], ['neither', 'Neither'], ['unsure', 'Not sure']),
    },
    ownership: {
      kind: 'select',
      label: 'Do you own it?',
      help: 'In a tenement, changes to the roof, the outside walls or the back court usually need the other owners to agree.',
      options: options(['own', 'Yes, we own it'], ['shared', 'We own a flat; other owners share the building'], ['buying', 'We are buying it'], ['tenant', 'We rent it'], ['organisation', 'It belongs to a business or organisation we act for']),
    },
    stage: {
      kind: 'select',
      label: 'Where are you up to?',
      required: true,
      options: options(
        ['idea', 'An idea — we would like to talk it through'],
        ['brief', 'We know what we need, and want a design'],
        ['drawings', 'We have drawings and need applications'],
        ['approved', 'We have planning permission and need technical drawings'],
        ['builder', 'We are ready to find a builder'],
      ),
    },
    budget_band: {
      kind: 'select',
      label: 'Roughly what is the budget for the building work?',
      help: 'A band for the build itself, not our fee. It helps us say honestly what is achievable; “not decided” is fine.',
      options: options(['under-50', 'Under £50,000'], ['50-150', '£50,000 to £150,000'], ['150-400', '£150,000 to £400,000'], ['over-400', 'More than £400,000'], ['undecided', 'Not decided yet']),
    },
    timing: {
      kind: 'select',
      label: 'When would you like to start?',
      help: 'Design and consents usually take months before anyone builds — a preference to plan around, not a booking.',
      options: options(['now', 'As soon as we can'], ['months', 'In the next six months'], ['year', 'Within a year or so'], ['exploring', 'Just exploring for now']),
    },
  },
  services: [
    {
      slug: 'feasibility',
      name: 'Feasibility and site studies',
      summary: 'What a building or plot could become, before anyone commits to it.',
      description:
        'A short piece of work at the start: we visit, look at the building or the site, its surroundings and its planning history, and come back with a few ways it could work — sketches and massing studies, with what each would involve and where the risks are.\n\nUseful before buying a house or a plot, before setting a budget, or when you are not sure whether an idea is worth pursuing.\n\n- A visit and a measured look at what is there\n- Planning history and constraints, in plain words\n- Two or three options as sketches and massing studies\n- What each option would need: consents, surveys, other consultants',
      priceNote: 'A fixed fee, agreed first',
      questions: ['feasibility_question', 'building_type', 'protection', 'ownership', 'stage', 'budget_band', 'timing'],
    },
    {
      slug: 'new-homes',
      name: 'New houses',
      summary: 'One-off houses designed for a particular plot and the people who will live there.',
      description:
        'A new house begins with the site: its slope, its outlook, its light, the street it joins and what the planning authority expects there. We design from that and from how you live, then take the house through planning permission, the building warrant and the drawings a builder prices from.\n\n- Site appraisal and brief\n- Concept design and massing\n- Planning application\n- Building warrant and technical drawings\n- Help choosing a builder, and visits while it is built',
      priceNote: 'A fee proposal after a first meeting',
      questions: ['new_home_site', 'protection', 'ownership', 'stage', 'budget_band', 'timing'],
    },
    {
      slug: 'extensions',
      name: 'Extensions and alterations',
      summary: 'More room, more light, a better plan — at the back, the side, upwards or inside.',
      description:
        'Most of our work is making an existing house work better: a kitchen opened to the garden, a side return filled in, a second storey, rooms rearranged so the light reaches them. We draw the house as it is first, then test a few volumes before designing one properly.\n\nSome small extensions need no planning permission, but that depends on the house, where the extension goes and whether it is a flat, listed or in a conservation area. Almost all of them need a building warrant before work starts.\n\n- Measured drawings of the house as it is\n- Options and massing studies\n- Planning permission or a certificate of lawfulness\n- Building warrant drawings\n- Visits during the build',
      priceNote: 'A fee proposal after a first meeting',
      questions: ['project_type', 'building_type', 'protection', 'ownership', 'stage', 'budget_band', 'timing'],
    },
    {
      slug: 'conversions',
      name: 'Conversions',
      summary: 'Roof spaces, steadings, garages and buildings changing their use.',
      description:
        'Converting a building means working with what it already is: its structure, its roof, its windows, its character. Roof spaces need head height and a stair that fits; steadings and outbuildings need insulation, light and services without losing what made them worth converting; a change of use usually needs planning permission.\n\n- Roof and loft conversions with dormers or roof windows\n- Steadings, barns, garages and outbuildings\n- Shops, offices and churches to homes\n- Change-of-use applications and building warrants',
      priceNote: 'A fee proposal after a first meeting',
      questions: ['conversion_type', 'building_type', 'protection', 'ownership', 'stage', 'budget_band', 'timing'],
    },
    {
      slug: 'planning-and-listed',
      name: 'Planning, listed building and warrant applications',
      summary: 'The drawings and statements a council needs — for a design of ours or one you already have.',
      description:
        'Applications are a design task as much as paperwork: a clear drawing set, a short statement that explains the decisions, and a conversation with the planning officer early when it helps. For listed buildings and conservation areas we explain what matters about the building and how the change respects it.\n\n- Planning applications and certificates of lawfulness\n- Listed building consent and conservation area applications\n- Building warrant applications and amendments\n- A second attempt after a refusal, when the reasons can be answered',
      priceNote: 'A fixed fee per application, agreed first',
      questions: ['approval_needed', 'approval_status', 'building_type', 'protection', 'ownership', 'timing'],
    },
    {
      slug: 'interiors',
      name: 'Interiors and fit-out',
      summary: 'Plans, joinery, kitchens and light inside an existing building — homes and small workplaces.',
      description:
        'Inside an existing building the architecture is in the plan, the joinery and the light: where the walls go, how storage is built in, which surfaces catch the daylight. We draw it closely enough that a joiner and a builder can price exactly what you will get.\n\n- Layouts and reconfiguration\n- Kitchens, bathrooms and built-in joinery\n- Stairs and new openings in existing walls (with a structural engineer)\n- Lighting and finishes\n- Small shops, studios, offices and restaurants',
      priceNote: 'A fee proposal after a first meeting',
      questions: ['interior_scope', 'building_type', 'protection', 'ownership', 'stage', 'budget_band', 'timing'],
    },
  ],
});

export default niche;
