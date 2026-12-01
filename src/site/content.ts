// The words, photos and choices the owner edits in the dashboard
// (/admin/ → Website). Every field has a default, so the website is complete
// before anything is edited — and every default is true of any small
// architecture practice: no business name, no town, no registration, no award
// (the demo's Oriel-&-Close-and-Glasgow words are in demo.ts). Bounded on
// purpose: the owner changes content, never the layout. Field ids are
// permanent — rename a label, never an id. See CUSTOMIZE.md.
import { defineSiteContent } from '@profitstudio/service-business-engine';
import { ACCENTS, DEFAULT_ACCENT } from './palette';

const massingNote = (id: string, label: string, text: string) => ({
  id: `massing.${id}`,
  type: 'longText' as const,
  label,
  default: text,
  maxLength: 360,
  help: 'Leave empty to leave this volume out of the Massing Study.',
});

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your logo and the accent colour of buttons and links. The practice name, phone and email are in Settings.',
      fields: [
        { id: 'brand.logo', type: 'image', label: 'Logo', default: null, aspect: 'wide, transparent background', help: 'Optional. A wide PNG or WebP on a transparent background, at least 400 px wide. Without one, the practice name is set as the wordmark.' },
        { id: 'brand.accent', type: 'color', label: 'Accent colour', default: DEFAULT_ACCENT, options: [...ACCENTS], help: 'Buttons and links. Every choice keeps text readable.' },
        { id: 'brand.descriptor', type: 'text', label: 'What you do, in a few words', default: 'Architects', maxLength: 40, required: true, help: 'Shown beside your name in the header.' },
      ],
    },
    {
      id: 'home',
      label: 'Home page — top',
      fields: [
        { id: 'home.eyebrow', type: 'text', label: 'Line above the headline', default: 'Houses · extensions · conversions', maxLength: 60, help: 'For example what you design and where.' },
        { id: 'home.headline', type: 'text', label: 'Headline', default: 'Good buildings begin with *a good brief.*', maxLength: 70, required: true, help: 'Put a word or two between *asterisks* to set them in italic.' },
        {
          id: 'home.intro',
          type: 'longText',
          label: 'Introduction',
          default: 'An architecture practice for houses, extensions, conversions and small buildings — from the first question of what is possible to the drawings a builder works from.',
          maxLength: 300,
        },
        { id: 'home.heroImage', type: 'image', label: 'Main photo', default: null, aspect: '2:1', help: 'Landscape, at least 2400 px wide: a building of your own. Without one, the bundled demonstration photograph is shown.' },
        { id: 'home.primaryCta', type: 'text', label: 'Main button', default: 'Start a project brief', maxLength: 30, required: true, help: 'Opens the project brief.' },
        { id: 'home.secondaryLabel', type: 'text', label: 'Second link', default: 'Try a massing study', maxLength: 30 },
        { id: 'home.secondaryLink', type: 'link', label: 'Second link goes to', default: '#massing-study', allow: ['path', 'anchor'] },
      ],
    },
    {
      id: 'practice',
      label: 'Home page — the practice',
      fields: [
        { id: 'practice.title', type: 'text', label: 'Title', default: 'We start with what is already there.', maxLength: 80 },
        {
          id: 'practice.body',
          type: 'longText',
          label: 'Text',
          default:
            'Every project begins on site: the building as it stands, the street, the light at different times of day, what the neighbours see. Most good ideas are found there, not at the desk.\n\nFrom that we test volumes before we draw rooms — what could be added, where and how big — so that the first decisions are made with you, while they are still cheap to change.',
          maxLength: 900,
        },
      ],
    },
    {
      id: 'massing',
      label: 'The Massing Study',
      description: 'The drawn house on the home page where visitors try kinds of project. The drawings are fixed; the words are yours. An empty note leaves that volume out.',
      fields: [
        { id: 'massing.show', type: 'toggle', label: 'Show the Massing Study', default: true },
        { id: 'massing.title', type: 'text', label: 'Title', default: 'A massing study of your own', maxLength: 60 },
        {
          id: 'massing.intro',
          type: 'longText',
          label: 'Introduction',
          default: 'Before rooms, we test volumes. Choose a kind of project to see where it usually sits on an ordinary house, what it tends to involve — and start a brief with it chosen.',
          maxLength: 300,
        },
        massingNote(
          'rear',
          'Rear extension',
          'One storey at the back, often a kitchen opened to the garden. Some small rear extensions need no planning permission, but that depends on the house, the size and the boundary, and is more limited for flats, listed buildings and conservation areas. A building warrant is needed before work starts.',
        ),
        massingNote(
          'side',
          'Side or wraparound',
          'Filling the space beside the house, or wrapping round the corner to the back. It comes close to a neighbour’s boundary, so the design, the drains and the way in for the builders are worked out early. Usually planning permission and a building warrant.',
        ),
        massingNote(
          'two-storey',
          'Two storeys',
          'More room upstairs as well as down. It changes what the neighbours see from their windows, so planning permission is normally needed, and the structure is designed with a structural engineer.',
        ),
        massingNote(
          'roof',
          'Rooms in the roof',
          'Dormers or roof windows bring a roof space into use. Head height and the new stair decide whether it works; a dormer facing the street is looked at more closely than one at the back. The building warrant covers the stair, the way out in a fire and the insulation.',
        ),
        massingNote(
          'studio',
          'Garden studio',
          'A separate room at the end of the garden — to work, make or rest in. Small garden buildings can sometimes be built without planning permission; size, height, position and use all matter, and sleeping in it changes the answer.',
        ),
        massingNote(
          'new-house',
          'A new house',
          'A new house on an empty plot, or in place of one that is there now. The site leads: its slope, outlook and light, and the street it joins. Planning permission, a building warrant, and usually surveys of the ground, trees and drainage first.',
        ),
      ],
    },
    {
      id: 'homeSections',
      label: 'Home page — sections',
      fields: [
        { id: 'home.servicesTitle', type: 'text', label: 'Services: title', default: 'What we do', maxLength: 60 },
        { id: 'home.servicesIntro', type: 'longText', label: 'Services: introduction', default: 'Six kinds of work, from a first look at a plot to the joinery of a single room.', maxLength: 300 },
        { id: 'home.workTitle', type: 'text', label: 'Projects: title', default: 'Selected work', maxLength: 60 },
        { id: 'home.workIntro', type: 'longText', label: 'Projects: introduction', default: 'Houses, rooms and details, each with what was asked for and how it was approached.', maxLength: 300 },
        { id: 'home.consentsTitle', type: 'text', label: 'Consents: title', default: 'Planning, warrants and listed buildings', maxLength: 80 },
        {
          id: 'home.consentsBody',
          type: 'longText',
          label: 'Consents: text',
          default:
            'Most projects need two separate things from the council: planning permission, which is about how a building looks and affects its surroundings, and a building warrant, which is about how it is built and must be in place before work starts. A listed building also needs listed building consent, and a conservation area changes what can be done without permission.\n\nWe tell you early which of these your project needs, and prepare the drawings and statements for each. We cannot promise an outcome — the decisions are the council’s — but a clear application, made with the right information, gives a project its best chance.',
          maxLength: 1200,
        },
        { id: 'process.title', type: 'text', label: 'How a project runs: title', default: 'How a project runs', maxLength: 60 },
        {
          id: 'process.steps',
          type: 'list',
          label: 'How a project runs: stages',
          itemLabel: 'Stage',
          maxItems: 6,
          fields: [
            { id: 'title', type: 'text', label: 'Stage', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'The brief', body: 'You tell us what you need and what you have. We visit, listen and look at the building or the site. It commits you to nothing.' },
            { title: 'A fee proposal', body: 'A written proposal: what we would do at each stage and what it costs. Nothing starts until you have agreed it.' },
            { title: 'Options and design', body: 'Massing studies first, then one design developed with you — plans, sections, materials, light.' },
            { title: 'Consents', body: 'Planning permission, listed building consent and the building warrant, as the project needs them.' },
            { title: 'Building it', body: 'Drawings a builder can price, help choosing one, and visits while the work goes on, if you want them.' },
          ],
        },
        { id: 'home.closingTitle', type: 'text', label: 'Closing: title', default: 'Tell us what you have in mind.', maxLength: 60 },
        { id: 'home.closingBody', type: 'longText', label: 'Closing: text', default: 'A brief is not a commitment. It starts a conversation, and you decide once you have a fee proposal.', maxLength: 300 },
      ],
    },
    {
      id: 'about',
      label: 'About page',
      fields: [
        { id: 'about.title', type: 'text', label: 'Title', default: 'A small practice, close to the work.', maxLength: 80, required: true },
        { id: 'about.intro', type: 'longText', label: 'Introduction', default: 'We design houses, extensions, conversions and interiors, and take them through planning and the building warrant.', maxLength: 400 },
        {
          id: 'about.body',
          type: 'longText',
          label: 'Text',
          default:
            'We are deliberately small: the person you meet at the first visit is the person who draws your project. That keeps the decisions close to the people who live with them.\n\nWe like ordinary buildings made better — a house that finally opens to its garden, a roof that becomes rooms, a plot that becomes a home — and we like explaining what we are doing and why, in plain words, as we go.',
          maxLength: 2000,
        },
        { id: 'about.image', type: 'image', label: 'Photo', default: null, aspect: '2:1', help: 'Without one, the bundled demonstration photograph is shown.' },
        {
          id: 'about.principles',
          type: 'list',
          label: 'How we work',
          itemLabel: 'Principle',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Site before drawing', body: 'We look properly at what is there — the building, the street, the light — before we propose anything.' },
            { title: 'Volumes before rooms', body: 'The big decisions are made early, with massing studies you can understand, while they are still cheap to change.' },
            { title: 'Fees in writing', body: 'A written fee proposal, stage by stage, before any work starts — and a word straight away if the scope changes.' },
          ],
        },
      ],
    },
    {
      id: 'areas',
      label: 'Service areas page',
      description: 'The list of areas itself is in Settings → Service areas.',
      fields: [
        { id: 'areas.title', type: 'text', label: 'Title', default: 'Where we work', maxLength: 60, required: true },
        { id: 'areas.intro', type: 'longText', label: 'Introduction', default: 'Most of our projects are within reach of a site visit in an afternoon. If yours is further away, ask anyway.', maxLength: 400 },
        { id: 'areas.image', type: 'image', label: 'Photo', default: null, aspect: '16:9', help: 'Without one, the bundled demonstration photograph is shown.' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact page',
      description: 'Your phone number, email and address are in Settings → Business details.',
      fields: [
        { id: 'contact.intro', type: 'longText', label: 'Introduction', default: 'The best way to begin is a project brief: a few minutes of questions, so our first reply is a useful one. For anything else, call or email.', maxLength: 300 },
        { id: 'contact.hours', type: 'text', label: 'When you answer', default: '', maxLength: 80, help: 'Optional, e.g. “Monday to Friday, 9 am to 5.30 pm”. Leave empty to hide it.' },
      ],
    },
    {
      id: 'faq',
      label: 'Questions and answers',
      fields: [
        { id: 'faq.title', type: 'text', label: 'Title', default: 'Questions', maxLength: 60 },
        {
          id: 'faq.items',
          type: 'list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { id: 'question', type: 'text', label: 'Question', default: '', maxLength: 120, required: true },
            { id: 'answer', type: 'longText', label: 'Answer', default: '', maxLength: 600 },
          ],
          default: [
            { question: 'Is sending a brief the same as appointing you?', answer: 'No. A brief starts a conversation. We reply, usually to arrange a first meeting or a visit, then send a written fee proposal. Nothing is agreed until you accept it.' },
            { question: 'Will you tell us what the building work will cost?', answer: 'Not from a form. A builder prices the work from drawings. Early on we can tell you whether a budget is realistic for what you have in mind, and help you keep the design within it.' },
            { question: 'Do we need planning permission?', answer: 'It depends on the building, what you want to do and where it is. Flats, listed buildings and conservation areas have fewer freedoms. We tell you early which consents your project needs, including the building warrant, which almost every project needs before work starts.' },
            { question: 'We live in a tenement flat. Can we still change things?', answer: 'Often, inside. Changes to the roof, the outside walls, the close or the back court usually need the other owners to agree, as well as any consents. We can help you explain the proposal to them.' },
            { question: 'Can you work with drawings someone else started?', answer: 'Yes, for applications or the next stage. We will look at what exists first and tell you honestly what it needs.' },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy page',
      description: 'Check this text against how you actually handle requests before you publish.',
      fields: [
        {
          id: 'privacy.body',
          type: 'longText',
          label: 'Text',
          maxLength: 5000,
          default:
            'When you send a project brief through this website, we receive what you enter: your name, your email address and/or phone number, the area (and postcode, if you give it), your answers about the project and any description. We use them only to reply to you and to prepare a fee proposal.\n\nYour brief is stored in this website’s own database, which only the people of the practice can open after signing in. It is never sold or used for advertising.\n\nThis website does not use advertising or tracking cookies, and the brief form does not save what you type in your browser.\n\nWe keep briefs for as long as we need them to reply, to propose and to keep basic business records, then delete them. To see, correct or delete what we hold about you, contact us using the details on the Contact page.',
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { id: 'footer.note', type: 'text', label: 'Short line', default: 'Houses, extensions, conversions and interiors.', maxLength: 80 },
        { id: 'footer.legal', type: 'text', label: 'Legal line', default: '', maxLength: 160, help: 'Optional, e.g. your company name and number, and your ARB registration if you hold one. Leave empty to hide it.' },
        { id: 'footer.instagram', type: 'link', label: 'Instagram address', default: '', allow: ['https'], help: 'Optional: https://www.instagram.com/…' },
        { id: 'footer.ownerLink', type: 'toggle', label: 'Show “Owner sign-in” in the footer', default: true },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      fields: [
        {
          id: 'seo.description',
          type: 'longText',
          label: 'Home page description',
          default: 'An architecture practice designing houses, extensions, conversions and interiors, with feasibility studies and planning, listed building and building warrant applications.',
          maxLength: 300,
          help: 'What search results show under your name: one or two plain sentences.',
        },
      ],
    },
  ],
});

export default siteContent;
