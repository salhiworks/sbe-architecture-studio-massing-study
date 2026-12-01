import { useState, type ReactNode } from 'react';
import { currencyExponent, formatMoney, type Business, type ProjectImage, type ProjectSummary, type Service } from '@profitstudio/service-business-engine';
import { useHref, useMounted, useSite } from '../site/context';
import { coverImage, imagePairs, list, monthLabel, ordinal, paragraphs, text } from '../site/model';
import type { PhotoId } from '../site/photos.generated';
import { BundledPicture, MediaPicture } from './Picture';

/** The bundled photograph for each of the six default services (used until the owner uploads one). */
export const SERVICE_PHOTOS: Record<string, PhotoId> = {
  feasibility: 'svc-feasibility',
  'new-homes': 'svc-new-homes',
  extensions: 'svc-extensions',
  conversions: 'svc-conversions',
  'planning-and-listed': 'svc-planning',
  interiors: 'svc-interiors',
};

export function ServiceImage({ service, sizes, priority, className }: { service: Service; sizes: string; priority?: boolean; className?: string }) {
  if (service.image) return <MediaPicture image={service.image} sizes={sizes} priority={priority} className={className} />;
  const bundled = SERVICE_PHOTOS[service.slug];
  return bundled ? <BundledPicture id={bundled} sizes={sizes} priority={priority} className={className} /> : <div className={`${className ?? ''} picture-blank`} aria-hidden="true" />;
}

/** "From £1,200", or null without a price or a currency. */
export function priceOf(service: Service, business: Business): string | null {
  if (service.startingPriceMinor === null || !business.currency) return null;
  const major = service.startingPriceMinor / 10 ** currencyExponent(business.currency);
  const label = Number.isInteger(major)
    ? new Intl.NumberFormat(business.locale || 'en-GB', { style: 'currency', currency: business.currency, maximumFractionDigits: 0 }).format(major)
    : formatMoney(service.startingPriceMinor, business.currency, business.locale);
  return `From ${label}`;
}

/** A level marker, as on a section drawing: the opening rule of every section. */
export function Datum({ children }: { children: ReactNode }) {
  return (
    <p className="datum" aria-hidden="true">
      <span>▽</span> {children}
    </p>
  );
}

/**
 * The services as an editorial spread: six plates of different sizes on a
 * twelve-column grid, each captioned like a printed plate (number, name, one
 * line, how it is priced).
 */
export function ServiceSpread({ services, headingLevel = 3 }: { services: Service[]; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  if (!services.length) return <p className="empty">Services will appear here once they are published.</p>;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <ul className="spread">
      {services.map((s, i) => (
        <li key={s.slug} className={`plate plate--${(i % 6) + 1}`}>
          <a href={href(`/services/${s.slug}/`)} className="plate-link">
            <span className="plate-frame">
              <ServiceImage service={s} sizes={i % 3 === 0 ? '(min-width: 64em) 52vw, 100vw' : '(min-width: 64em) 36vw, 100vw'} className="plate-image" />
            </span>
            <span className="plate-caption">
              <span className="plate-no" aria-hidden="true">
                {ordinal(i)}
              </span>
              <Heading className="plate-name">{s.name}</Heading>
              {s.summary ? <span className="plate-summary">{s.summary}</span> : null}
              <span className="plate-note">{priceOf(s, data.business) ?? s.priceNote ?? 'A fee proposal after a first meeting'}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** A compact list of services (the "other services" rows on a service page). */
export function ServiceRows({ services }: { services: Service[] }) {
  const href = useHref();
  const { data } = useSite();
  return (
    <ul className="service-rows">
      {services.map((s) => {
        const n = data.services.findIndex((x) => x.slug === s.slug);
        return (
          <li key={s.slug}>
            <a href={href(`/services/${s.slug}/`)}>
              <span className="service-rows-no" aria-hidden="true">
                {ordinal(n < 0 ? 0 : n)}
              </span>
              <span className="service-rows-name">{s.name}</span>
              {s.summary ? <span className="service-rows-summary">{s.summary}</span> : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function ProjectMeta({ project }: { project: ProjectSummary }) {
  const { data } = useSite();
  const month = monthLabel(project.completedMonth, data.business.locale);
  const parts = [project.place, month].filter(Boolean);
  return parts.length ? <p className="meta">{parts.join(' · ')}</p> : null;
}

export function ProjectTile({ project, sizes, headingLevel = 3 }: { project: ProjectSummary; sizes: string; headingLevel?: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  const cover = coverImage(project);
  const hasPair = imagePairs(project.images).pairs.length > 0;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className="project-tile">
      <a href={href(`/projects/${project.slug}/`)} className="project-tile-link">
        <div className="project-tile-image">
          {cover ? <MediaPicture image={cover} sizes={sizes} alt="" /> : <div className="picture-blank" aria-hidden="true" />}
          <span className="project-tile-tags" aria-hidden="true">
            {hasPair ? <span className="tag">Before / after</span> : null}
            {data.mode !== 'live' ? <span className="tag">Demonstration</span> : null}
          </span>
        </div>
        <Heading className="project-tile-title">{project.title}</Heading>
      </a>
      <ProjectMeta project={project} />
      {project.services.length ? <p className="project-tile-services">{project.services.map((s) => s.name).join(', ')}</p> : null}
    </article>
  );
}

/**
 * The project index, as every practice publishes it: number, project, kind of
 * work. On a wide screen the photograph of the row under the pointer (or the
 * keyboard) shows beside the list — pure CSS, so it also works without
 * JavaScript; on a phone each row carries a small photograph of its own.
 */
export function ProjectIndex({ projects, headingLevel = 3, start = 0 }: { projects: ProjectSummary[]; headingLevel?: 2 | 3; start?: number }) {
  const { data } = useSite();
  const href = useHref();
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <ol className="work-index">
      {projects.map((p, i) => {
        const cover = coverImage(p);
        const meta = data.mode !== 'live' ? 'Demonstration' : [p.place, monthLabel(p.completedMonth, data.business.locale)].filter(Boolean).join(' · ');
        return (
          <li key={p.slug} className="work-row">
            <a href={href(`/projects/${p.slug}/`)} className="work-row-link">
              <span className="work-row-no" aria-hidden="true">
                {ordinal(start + i)}
              </span>
              <Heading className="work-row-title">{p.title}</Heading>
              <span className="work-row-kind">{p.services.map((s) => s.name).join(', ')}</span>
              {meta ? <span className="work-row-meta">{meta}</span> : null}
              {cover ? <MediaPicture image={cover} sizes="(min-width: 64em) 36vw, 112px" alt="" className="work-row-thumb" /> : null}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Before and after, side by side as built. Once the page is interactive it
 * becomes one frame with a slider (a native range input: keyboard and
 * screen reader friendly). Only for a genuine pair the owner uploads.
 */
export function BeforeAfter({ before, after, sizes }: { before: ProjectImage; after: ProjectImage; sizes: string }) {
  const mounted = useMounted();
  const [split, setSplit] = useState(50);
  if (!mounted) {
    return (
      <div className="before-after before-after--static">
        <figure>
          <MediaPicture image={before} sizes={sizes} />
          <figcaption>Before</figcaption>
        </figure>
        <figure>
          <MediaPicture image={after} sizes={sizes} />
          <figcaption>After</figcaption>
        </figure>
      </div>
    );
  }
  return (
    <figure className="before-after before-after--slider" style={{ ['--split' as string]: `${split}%` }}>
      <div className="before-after-frame">
        <MediaPicture image={after} sizes={sizes} className="before-after-after" />
        <MediaPicture image={before} sizes={sizes} className="before-after-before" />
        <span className="before-after-label before-after-label--before" aria-hidden="true">
          Before
        </span>
        <span className="before-after-label before-after-label--after" aria-hidden="true">
          After
        </span>
        <span className="before-after-handle" aria-hidden="true" />
      </div>
      <label className="before-after-control">
        <span className="visually-hidden">Compare before and after: percentage of the before photo shown</span>
        <input type="range" min={0} max={100} step={1} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-valuetext={`${split}% before, ${100 - split}% after`} />
      </label>
      <figcaption className="visually-hidden">
        Before: {before.alt}. After: {after.alt}.
      </figcaption>
    </figure>
  );
}

/** How a project runs, drawn as a scale bar: one alternating segment per stage. */
export function Process() {
  const { data } = useSite();
  const steps = list<{ title?: string; body?: string }>(data.values, 'process.steps').filter((s) => (s.title ?? '').trim());
  if (!steps.length) return null;
  return (
    <section className="section process" aria-labelledby="process-title">
      <div className="section-head">
        <Datum>Process</Datum>
        <h2 id="process-title" className="section-title">
          {text(data.values, 'process.title') || 'How a project runs'}
        </h2>
      </div>
      <ol className="scale-bar" style={{ ['--stages' as string]: steps.length }}>
        {steps.map((s, i) => (
          <li key={i} className="scale-stage">
            <span className="scale-segment" aria-hidden="true" />
            <span className="scale-no" aria-hidden="true">
              {ordinal(i)}
            </span>
            <h3>{s.title}</h3>
            {s.body ? <p>{s.body}</p> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Planning permission, building warrant, listed building consent — what each is, in general terms. */
export function Consents() {
  const { data } = useSite();
  const href = useHref();
  const title = text(data.values, 'home.consentsTitle');
  const body = text(data.values, 'home.consentsBody');
  if (!title && !body) return null;
  return (
    <section className="section consents" aria-labelledby="consents-title">
      <div className="consents-inner">
        <div className="consents-head">
          <Datum>Consents</Datum>
          <h2 id="consents-title" className="display consents-title">
            {title || 'Planning, warrants and listed buildings'}
          </h2>
        </div>
        <div className="consents-text">
          {paragraphs(body).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {data.services.some((s) => s.slug === 'planning-and-listed') ? (
            <a className="link-arrow" href={href('/services/planning-and-listed/')}>
              Applications we prepare
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function Faq({ headingId = 'faq-title' }: { headingId?: string }) {
  const { data } = useSite();
  const items = list<{ question?: string; answer?: string }>(data.values, 'faq.items').filter((q) => (q.question ?? '').trim());
  if (!items.length) return null;
  return (
    <section className="section faq" aria-labelledby={headingId}>
      <div className="section-head">
        <Datum>Questions</Datum>
        <h2 id={headingId} className="section-title">
          {text(data.values, 'faq.title') || 'Questions'}
        </h2>
      </div>
      <div className="faq-list">
        {items.map((q, i) => (
          <details key={i} className="faq-item">
            <summary>{q.question}</summary>
            {paragraphs(q.answer ?? '').map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </details>
        ))}
      </div>
    </section>
  );
}

export function ClosingBand({ title, body, service }: { title?: string; body?: string; service?: string }) {
  const { data } = useSite();
  const href = useHref();
  const heading = title ?? text(data.values, 'home.closingTitle');
  const text_ = body ?? text(data.values, 'home.closingBody');
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-inner">
        <h2 id="closing-title" className="display closing-title">
          {heading || 'Tell us what you have in mind.'}
        </h2>
        <div className="closing-side">
          {text_ ? <p>{text_}</p> : null}
          <a className="button button--light button--large" href={href(service ? `/quote/?service=${encodeURIComponent(service)}` : '/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Start a project brief'}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHead({ eyebrow, title, intro, children }: { eyebrow?: ReactNode; title: ReactNode; intro?: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
      <h1 className="display page-title">{title}</h1>
      {intro ? <p className="page-intro">{intro}</p> : null}
      {children}
    </header>
  );
}
