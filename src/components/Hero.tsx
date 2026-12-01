import { useHref, useSite } from '../site/context';
import { image, text } from '../site/model';
import { PHOTOS } from '../site/photos.generated';
import { MediaPicture } from './Picture';

/** "Good buildings begin with *a good brief.*" → the asterisked words in Bodoni italic. */
export function Headline({ text: value }: { text: string }) {
  const parts = value.split(/(\*[^*]+\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? <em key={i}>{part.slice(1, -1)}</em> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

const SIZES_WIDE = '100vw';

function BundledHero() {
  const { env } = useSite();
  const wide = PHOTOS['hero-wide'];
  const tall = PHOTOS['hero-tall'];
  const set = (id: string, widths: readonly number[], ext: string) => widths.map((w) => `${env.base}photos/${id}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture className="hero-picture">
      <source media="(max-width: 47.99em)" type="image/avif" srcSet={set('hero-tall', tall.widths, 'avif')} sizes="100vw" />
      <source media="(max-width: 47.99em)" type="image/webp" srcSet={set('hero-tall', tall.widths, 'webp')} sizes="100vw" />
      <source type="image/avif" srcSet={set('hero-wide', wide.widths, 'avif')} sizes={SIZES_WIDE} />
      <source type="image/webp" srcSet={set('hero-wide', wide.widths, 'webp')} sizes={SIZES_WIDE} />
      <img src={`${env.base}photos/hero-wide-1280.webp`} alt={wide.alt} width={wide.width} height={wide.height} fetchPriority="high" decoding="async" />
    </picture>
  );
}

export function Hero() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'home.heroImage');
  const secondary = text(v, 'home.secondaryLabel');
  const secondaryLink = text(v, 'home.secondaryLink');
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-text">
        {text(v, 'home.eyebrow') ? <p className="eyebrow hero-eyebrow">{text(v, 'home.eyebrow')}</p> : null}
        <h1 id="hero-title" className="display hero-title">
          <Headline text={text(v, 'home.headline')} />
        </h1>
        <div className="hero-sub">
          {text(v, 'home.intro') ? <p className="hero-intro">{text(v, 'home.intro')}</p> : null}
          <div className="hero-actions">
            <a className="button button--accent button--large" href={href('/quote/')}>
              {text(v, 'home.primaryCta') || 'Start a project brief'}
            </a>
            {secondary && secondaryLink ? (
              <a className="link-arrow" href={secondaryLink.startsWith('#') ? secondaryLink : href(secondaryLink)}>
                {secondary}
              </a>
            ) : null}
          </div>
        </div>
      </div>
      <figure className="hero-figure">
        <div className="hero-frame">{own ? <MediaPicture image={own} sizes={SIZES_WIDE} priority className="hero-picture" /> : <BundledHero />}</div>
        <div className="hero-datum" aria-hidden="true">
          <span className="hero-datum-mark">▽</span>
          <span className="hero-datum-line" />
          <span className="hero-datum-level">±0.00</span>
        </div>
        {!own ? <figcaption className="hero-caption">Demonstration photograph · a house above a slope, at dusk</figcaption> : null}
      </figure>
    </section>
  );
}
