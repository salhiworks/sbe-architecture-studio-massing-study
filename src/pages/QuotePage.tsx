import { useMounted, useSite } from '../site/context';
import { Faq, PageHead } from '../components/Blocks';
import { telHref } from '../components/Layout';
import { BundledPicture } from '../components/Picture';
import { QuoteForm, QuoteSkeleton } from '../quote/QuoteForm';

export function QuotePage() {
  const { data, env } = useSite();
  const mounted = useMounted();
  const b = data.business;
  return (
    <>
      <PageHead
        eyebrow="Project brief"
        title="Tell us about the project"
        intro="What you have in mind, the building, where you are up to — about five minutes. Rough answers are fine: this is the start of a conversation, not a specification."
      />
      <div className="quote-layout">
        <aside className="quote-aside" aria-label="About the project brief">
          <section>
            <h2 className="aside-title">A brief, not an appointment</h2>
            <p>Sending this asks for a fee proposal. You are not appointing anyone or agreeing to any fee, and it is not a price for the building work.</p>
          </section>
          <section>
            <h2 className="aside-title">What happens next</h2>
            <ol className="next-steps">
              <li>We reply with questions, or to arrange a first meeting or a visit.</li>
              <li>You receive a written fee proposal: what we would do at each stage, and what it costs.</li>
              <li>You decide. Nothing starts unless you accept it.</li>
            </ol>
          </section>
          <section className="aside-photo-section">
            <BundledPicture id="concrete-wall" sizes="(min-width: 64em) 300px, 100vw" className="aside-photo" />
            <h2 className="aside-title">Not sure what you need?</h2>
            <p>That is a fine place to start. Choose “Feasibility and site studies”, or answer “Not sure” — working it out is part of the job.</p>
          </section>
          {b.phone || b.email ? (
            <section>
              <h2 className="aside-title">Rather talk?</h2>
              <ul className="plain-list contact-alt">
                {b.phone ? (
                  <li>
                    <a href={telHref(b.phone)}>{b.phone}</a>
                  </li>
                ) : null}
                {b.email ? (
                  <li>
                    <a href={`mailto:${b.email}`}>{b.email}</a>
                  </li>
                ) : null}
              </ul>
            </section>
          ) : null}
        </aside>
        <div className="quote-main">
          {mounted && env.engine ? (
            <QuoteForm engine={env.engine} turnstileSiteKey={env.turnstileSiteKey ?? null} />
          ) : (
            <div className="quote-card" aria-busy="true">
              <QuoteSkeleton className="js-only" />
              <p className="js-only visually-hidden" role="status">
                Loading the form…
              </p>
              <div className="nojs-only">
                <p>The project brief needs JavaScript, which is switched off in this browser.</p>
                {b.phone || b.email ? (
                  <p>
                    You can tell us about your project by {b.phone ? <a href={telHref(b.phone)}>phone ({b.phone})</a> : null}
                    {b.phone && b.email ? ' or ' : null}
                    {b.email ? <a href={`mailto:${b.email}`}>email ({b.email})</a> : null}.
                  </p>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </div>
      <Faq headingId="quote-faq-title" />
    </>
  );
}
