import { useState } from 'react';
import { useHref, useMounted, useSite } from '../site/context';
import { coverImage, flag, image, imagePairs, list, monthLabel, ordinal, paragraphs, splitDescription, text } from '../site/model';
import { BundledPicture, MediaPicture } from '../components/Picture';
import { BeforeAfter, ClosingBand, Consents, Datum, Faq, PageHead, Process, ProjectIndex, ProjectTile, ServiceImage, ServiceRows, ServiceSpread, priceOf } from '../components/Blocks';
import { Hero } from '../components/Hero';
import { MassingStudy } from '../components/MassingStudy';
import { telHref } from '../components/Layout';

// ---- Home -------------------------------------------------------------------

function Practice() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const title = text(v, 'practice.title');
  const body = paragraphs(text(v, 'practice.body'));
  if (!title && !body.length) return null;
  return (
    <section className="section practice" aria-labelledby="practice-title">
      <div className="practice-image">
        <BundledPicture id="practice" sizes="(min-width: 64em) 38vw, 100vw" />
      </div>
      <div className="practice-text">
        <Datum>Practice</Datum>
        <h2 id="practice-title" className="display practice-title">
          {title}
        </h2>
        <div className="practice-body">
          {body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <a className="link-arrow" href={href('/about/')}>
          About the practice
        </a>
      </div>
    </section>
  );
}

function SelectedWork() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  if (!data.projects.length) return null;
  const featured = data.projects.find((p) => p.featured) ?? data.projects[0]!;
  const rest = data.projects.filter((p) => p.slug !== featured.slug).slice(0, 6);
  const cover = coverImage(featured);
  return (
    <section className="section work" aria-labelledby="work-title">
      <div className="section-head section-head--split">
        <div>
          <Datum>Work</Datum>
          <h2 id="work-title" className="section-title">
            {text(v, 'home.workTitle') || 'Selected work'}
          </h2>
        </div>
        {text(v, 'home.workIntro') ? <p className="section-intro">{text(v, 'home.workIntro')}</p> : null}
      </div>
      <article className="work-feature">
        <a href={href(`/projects/${featured.slug}/`)} className="work-feature-link">
          {cover ? <MediaPicture image={cover} sizes="100vw" alt="" className="work-feature-image" /> : null}
          <span className="work-feature-caption">
            <span className="work-row-no" aria-hidden="true">
              {ordinal(0)}
            </span>
            <h3 className="work-feature-title">{featured.title}</h3>
            {featured.summary ? <span className="work-feature-summary">{featured.summary}</span> : null}
            {data.mode !== 'live' ? <span className="tag">Demonstration</span> : null}
          </span>
        </a>
      </article>
      {rest.length ? <ProjectIndex projects={rest} start={1} /> : null}
      {data.projects.length > rest.length + 1 ? (
        <p className="section-more">
          <a className="link-arrow" href={href('/projects/')}>
            All projects
          </a>
        </p>
      ) : null}
    </section>
  );
}

export function HomePage() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  return (
    <>
      <Hero />
      <Practice />
      {flag(v, 'massing.show') ? <MassingStudy /> : null}
      <section className="section services-section" aria-labelledby="services-title">
        <div className="section-head section-head--split">
          <div>
            <Datum>Services</Datum>
            <h2 id="services-title" className="section-title">
              {text(v, 'home.servicesTitle') || 'What we do'}
            </h2>
          </div>
          {text(v, 'home.servicesIntro') ? <p className="section-intro">{text(v, 'home.servicesIntro')}</p> : null}
        </div>
        <ServiceSpread services={data.services} />
      </section>
      <SelectedWork />
      <Consents />
      <Process />
      {data.areas.length ? (
        <section className="section areas-strip" aria-labelledby="areas-strip-title">
          <h2 id="areas-strip-title" className="eyebrow">
            {text(v, 'areas.title') || 'Where we work'}
          </h2>
          <p className="areas-strip-list">{data.areas.map((a) => a.name).join(' · ')}</p>
          <a className="link-arrow" href={href('/areas/')}>
            Service areas
          </a>
        </section>
      ) : null}
      <ClosingBand />
    </>
  );
}

// ---- Services ---------------------------------------------------------------

export function ServicesPage() {
  const { data } = useSite();
  return (
    <>
      <PageHead eyebrow={text(data.values, 'brand.descriptor')} title="Services" intro={text(data.values, 'home.servicesIntro')} />
      <section className="section services-section services-section--page" aria-label="All services">
        <ServiceSpread services={data.services} headingLevel={2} />
      </section>
      <Process />
      <ClosingBand />
    </>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const { data } = useSite();
  const href = useHref();
  const index = data.services.findIndex((s) => s.slug === slug);
  const service = data.services[index];
  if (!service) return <NotFoundPage />;
  const price = priceOf(service, data.business);
  const { prose, included } = splitDescription(service.description);
  const related = data.projects.filter((p) => p.services.some((s) => s.slug === slug)).slice(0, 4);
  const others = data.services.filter((s) => s.slug !== slug);
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href={href('/services/')}>Services</a>
          </li>
          <li aria-current="page">{service.name}</li>
        </ol>
      </nav>
      <section className="service-hero" aria-labelledby="service-title">
        <div className="service-hero-text">
          <p className="service-no" aria-hidden="true">
            {ordinal(index)}
          </p>
          <h1 id="service-title" className="display page-title">
            {service.name}
          </h1>
          {service.summary ? <p className="page-intro">{service.summary}</p> : null}
          <dl className="spec">
            {price ? (
              <div>
                <dt>Fee</dt>
                <dd>{price}</dd>
              </div>
            ) : null}
            {service.priceNote ? (
              <div>
                <dt>How it is priced</dt>
                <dd>{service.priceNote}</dd>
              </div>
            ) : null}
          </dl>
          <a className="button button--accent button--large" href={href(`/quote/?service=${encodeURIComponent(service.slug)}`)}>
            Start a brief: {service.name.toLowerCase()}
          </a>
        </div>
        <ServiceImage service={service} sizes="(min-width: 64em) 46vw, 100vw" priority className="service-hero-image" />
      </section>
      {prose.length || included.length ? (
        <section className="section service-body" aria-label={`About ${service.name.toLowerCase()}`}>
          <div className="prose">
            {prose.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {included.length ? (
            <div className="included">
              <h2 className="eyebrow">What it includes</h2>
              <ul>
                {included.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}
      {related.length ? (
        <section className="section" aria-labelledby="related-title">
          <div className="section-head">
            <Datum>Work</Datum>
            <h2 id="related-title" className="section-title">
              {service.name}: examples
            </h2>
          </div>
          <ProjectIndex projects={related} />
        </section>
      ) : null}
      {others.length ? (
        <section className="section" aria-labelledby="others-title">
          <div className="section-head">
            <Datum>Services</Datum>
            <h2 id="others-title" className="section-title">
              Other services
            </h2>
          </div>
          <ServiceRows services={others} />
        </section>
      ) : null}
      <ClosingBand service={service.slug} />
    </>
  );
}

// ---- Projects ---------------------------------------------------------------

export function ProjectsPage() {
  const { data } = useSite();
  const mounted = useMounted();
  const [filter, setFilter] = useState<string | null>(null);
  const used = data.services.filter((s) => data.projects.some((p) => p.services.some((ps) => ps.slug === s.slug)));
  const shown = filter ? data.projects.filter((p) => p.services.some((s) => s.slug === filter)) : data.projects;
  return (
    <>
      <PageHead eyebrow="Projects" title={text(data.values, 'home.workTitle') || 'Selected work'} intro={text(data.values, 'home.workIntro')}>
        {data.mode !== 'live' ? <p className="demo-note">Demonstration projects — stock photographs, not this practice's own work.</p> : null}
      </PageHead>
      {mounted && used.length > 1 ? (
        <div className="filters" role="group" aria-label="Show projects by service">
          <button type="button" className="chip" aria-pressed={filter === null} onClick={() => setFilter(null)}>
            All
          </button>
          {used.map((s) => (
            <button key={s.slug} type="button" className="chip" aria-pressed={filter === s.slug} onClick={() => setFilter(s.slug)}>
              {s.name}
            </button>
          ))}
        </div>
      ) : null}
      <p className="visually-hidden" role="status">
        {mounted ? `${shown.length} ${shown.length === 1 ? 'project' : 'projects'} shown` : ''}
      </p>
      {shown.length ? (
        <div className="project-grid">
          {shown.map((p) => (
            <ProjectTile key={p.slug} project={p} sizes="(min-width: 64em) 46vw, 100vw" headingLevel={2} />
          ))}
        </div>
      ) : (
        <p className="empty">Projects will appear here once they are published.</p>
      )}
      <ClosingBand />
    </>
  );
}

export function ProjectPage({ slug }: { slug: string }) {
  const { data } = useSite();
  const href = useHref();
  const project = data.project && data.project.slug === slug ? data.project : null;
  const summary = data.projects.find((p) => p.slug === slug);
  if (!project) {
    // Published after the last build and still loading — or not published at all.
    return summary ? <LoadingPage /> : <NotFoundPage />;
  }
  const { pairs, others } = imagePairs(project.images);
  const cover = pairs[0]?.after ?? others[0] ?? null;
  const gallery = pairs.length ? others : others.slice(1);
  const month = monthLabel(project.completedMonth, data.business.locale);
  const more = data.projects.filter((p) => p.slug !== slug).slice(0, 4);
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href={href('/projects/')}>Projects</a>
          </li>
          <li aria-current="page">{project.title}</li>
        </ol>
      </nav>
      <PageHead title={project.title} intro={project.summary ?? undefined}>
        {data.mode !== 'live' ? <p className="demo-note">Demonstration project — stock photographs, not this practice's own work.</p> : null}
      </PageHead>
      {cover ? <MediaPicture image={cover} sizes="100vw" priority className="project-cover" /> : null}
      <section className="section project-body" aria-label="The project">
        <div className="prose">
          {paragraphs(project.story ?? '').map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <dl className="spec spec--column">
          {project.place ? (
            <div>
              <dt>Place</dt>
              <dd>{project.place}</dd>
            </div>
          ) : null}
          {month ? (
            <div>
              <dt>Completed</dt>
              <dd>{month}</dd>
            </div>
          ) : null}
          {project.services.length ? (
            <div>
              <dt>Services</dt>
              <dd>
                <ul className="plain-list">
                  {project.services.map((s) => (
                    <li key={s.slug}>
                      <a href={href(`/services/${s.slug}/`)}>{s.name}</a>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ) : null}
        </dl>
      </section>
      {pairs.length ? (
        <section className="section" aria-labelledby="before-after-title">
          <div className="section-head">
            <h2 id="before-after-title" className="section-title">
              Before and after
            </h2>
          </div>
          {pairs.map((pair, i) => (
            <BeforeAfter key={i} before={pair.before} after={pair.after} sizes="(min-width: 80em) 1200px, 100vw" />
          ))}
        </section>
      ) : null}
      {gallery.length ? (
        <section className="section" aria-label="More photographs">
          <div className="gallery">
            {gallery.map((img, i) => (
              <MediaPicture key={i} image={img} sizes="(min-width: 64em) 46vw, 100vw" className="gallery-image" />
            ))}
          </div>
        </section>
      ) : null}
      {more.length ? (
        <section className="section" aria-labelledby="more-title">
          <div className="section-head">
            <Datum>Work</Datum>
            <h2 id="more-title" className="section-title">
              More projects
            </h2>
          </div>
          <ProjectIndex projects={more} />
        </section>
      ) : null}
      <ClosingBand />
    </>
  );
}

// ---- About, areas, contact, privacy -----------------------------------------

export function AboutPage() {
  const { data } = useSite();
  const v = data.values;
  const own = image(v, 'about.image');
  const principles = list<{ title?: string; body?: string }>(v, 'about.principles').filter((p) => (p.title ?? '').trim());
  return (
    <>
      <PageHead eyebrow="About" title={text(v, 'about.title')} intro={text(v, 'about.intro')} />
      {own ? <MediaPicture image={own} sizes="100vw" priority className="wide-image" /> : <BundledPicture id="about-drawing" sizes="100vw" priority className="wide-image" />}
      <section className="section about-body" aria-label="About the practice">
        <Datum>Practice</Datum>
        <div className="prose prose--large">
          {paragraphs(text(v, 'about.body')).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>
      {principles.length ? (
        <section className="section" aria-labelledby="principles-title">
          <div className="section-head">
            <Datum>Principles</Datum>
            <h2 id="principles-title" className="section-title">
              How we work
            </h2>
          </div>
          <ul className="principles">
            {principles.map((p, i) => (
              <li key={i}>
                <span className="principles-no" aria-hidden="true">
                  {ordinal(i)}
                </span>
                <h3>{p.title}</h3>
                {p.body ? <p>{p.body}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <Consents />
      <ClosingBand />
    </>
  );
}

export function AreasPage() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'areas.image');
  return (
    <>
      <PageHead eyebrow="Service areas" title={text(v, 'areas.title') || 'Where we work'} intro={text(v, 'areas.intro')} />
      {own ? <MediaPicture image={own} sizes="100vw" priority className="wide-image" /> : <BundledPicture id="areas-city" sizes="100vw" priority className="wide-image" />}
      <section className="section" aria-labelledby="area-list-title">
        <div className="section-head">
          <Datum>Areas</Datum>
          <h2 id="area-list-title" className="section-title">
            Areas
          </h2>
        </div>
        {data.areas.length ? (
          <table className="area-table">
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col">Postcodes</th>
              </tr>
            </thead>
            <tbody>
              {data.areas.map((a) => (
                <tr key={a.name}>
                  <th scope="row">{a.name}</th>
                  <td>{a.postcodePrefixes.length ? a.postcodePrefixes.join(', ') : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="empty">Ask us whether we work in your area.</p>
        )}
        <p className="section-more">
          <a className="link-arrow" href={href('/quote/')}>
            Not listed? Ask anyway
          </a>
        </p>
      </section>
      <ClosingBand />
    </>
  );
}

export function ContactPage() {
  const { data } = useSite();
  const href = useHref();
  const b = data.business;
  const hours = text(data.values, 'contact.hours');
  return (
    <>
      <PageHead eyebrow="Contact" title="Get in touch" intro={text(data.values, 'contact.intro')} />
      <section className="section contact-grid" aria-label="Ways to reach us">
        <div className="contact-form-card">
          <h2 className="display contact-card-title">Start a project brief</h2>
          <p>A few questions about the building, where you are up to and timing. It asks for a fee proposal — it does not appoint us to anything.</p>
          <a className="button button--accent button--large" href={href('/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Start a project brief'}
          </a>
        </div>
        <dl className="spec spec--column contact-details">
          {b.phone ? (
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={telHref(b.phone)}>{b.phone}</a>
              </dd>
            </div>
          ) : null}
          {b.email ? (
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${b.email}`}>{b.email}</a>
              </dd>
            </div>
          ) : null}
          {b.messagingUrl ? (
            <div>
              <dt>Message</dt>
              <dd>
                <a href={b.messagingUrl} rel="noopener">
                  Send a message
                </a>
              </dd>
            </div>
          ) : null}
          {b.address ? (
            <div>
              <dt>Studio</dt>
              <dd>{b.address}</dd>
            </div>
          ) : null}
          {hours ? (
            <div>
              <dt>Hours</dt>
              <dd>{hours}</dd>
            </div>
          ) : null}
        </dl>
      </section>
      <Faq />
    </>
  );
}

export function PrivacyPage() {
  const { data } = useSite();
  return (
    <>
      <PageHead eyebrow="Privacy" title="Privacy and your brief" />
      <section className="section narrow prose" aria-label="Privacy">
        {data.mode !== 'live' ? <p className="demo-note">This is a demonstration website: briefs sent here are not sent to anyone, and nothing leaves your browser.</p> : null}
        {paragraphs(text(data.values, 'privacy.body')).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>
    </>
  );
}

export function NotFoundPage() {
  const { data } = useSite();
  const href = useHref();
  return (
    <>
      <PageHead eyebrow="404" title="Page not found" intro="The page may have moved, or the address may have a typing mistake." />
      <section className="section narrow" aria-label="Where to go next">
        <ul className="plain-list link-list">
          <li>
            <a className="link-arrow" href={href('/')}>
              Home
            </a>
          </li>
          <li>
            <a className="link-arrow" href={href('/services/')}>
              Services
            </a>
          </li>
          {data.projects.length ? (
            <li>
              <a className="link-arrow" href={href('/projects/')}>
                Projects
              </a>
            </li>
          ) : null}
          <li>
            <a className="link-arrow" href={href('/contact/')}>
              Contact
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}

export function LoadingPage() {
  return (
    <section className="section narrow loading" aria-busy="true">
      <p role="status">Loading…</p>
    </section>
  );
}
