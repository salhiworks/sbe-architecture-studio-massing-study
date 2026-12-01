// The Massing Study — Oriel & Close's signature. Before an architect draws
// rooms, they test volumes. An ordinary house on its plot, drawn in
// axonometric (isometric projection, true vertical), and the six kinds of
// project a practice is asked about most: choosing one places that volume on
// the model in red sandstone, says in plain words what that kind of project
// usually involves, and opens the brief with it chosen.
//
// Schematic and qualitative on purpose: no sizes, no costs, no "you can build
// this" — the note under the drawing says so. The geometry is in metres in a
// right-handed frame (x across the plot, y from the street to the end of the
// garden, z up) and projected here; only faces turned to the viewer are drawn,
// back to front. Without JavaScript every volume is a plain list with its
// note and its link (the drawing shows the first one).
import { useState } from 'react';
import { useHref, useMounted, useSite } from '../site/context';
import { MASSING, paragraphs, text, type MassingId } from '../site/model';

type P3 = readonly [number, number, number];
type Face = { pts: P3[]; tone: 'top' | 'left' | 'right' | 'slopeFront' | 'slopeBack' | 'line' };

const COS30 = Math.cos(Math.PI / 6);
const S = 22; // px per metre in the drawing's own units
const OX = 522;
const OY = 108;
const project = ([x, y, z]: P3): [number, number] => [OX + (x - y) * COS30 * S, OY + ((x + y) / 2 - z) * S];
const pts = (list: P3[]) =>
  list
    .map(project)
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(' ');

/** The three faces of an axis-aligned box that face the viewer: top, the +y side and the +x side. */
function box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): Face[] {
  return [
    { tone: 'left', pts: [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]] },
    { tone: 'right', pts: [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]] },
    { tone: 'top', pts: [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]] },
  ];
}

/** The existing house: two storeys under a pitched roof (ridge across the plot), with a chimney. */
const HOUSE: Face[] = [
  { tone: 'slopeFront', pts: [[2, 4, 5.6], [10, 4, 5.6], [10, 8.5, 8.6], [2, 8.5, 8.6]] },
  { tone: 'right', pts: [[10, 4, 0], [10, 13, 0], [10, 13, 5.6], [10, 8.5, 8.6], [10, 4, 5.6]] },
  { tone: 'left', pts: [[2, 13, 0], [10, 13, 0], [10, 13, 5.6], [2, 13, 5.6]] },
  { tone: 'slopeBack', pts: [[2, 13, 5.6], [10, 13, 5.6], [10, 8.5, 8.6], [2, 8.5, 8.6]] },
  ...box(3, 7.2, 7, 3.9, 8.1, 9.7),
];
/** Windows and a door, drawn as lines on the faces they belong to. */
const OPENINGS: P3[][] = [
  // rear wall (y = 13): two windows below, two above, a garden door
  [[3, 13, 0.9], [4.4, 13, 0.9], [4.4, 13, 2.3], [3, 13, 2.3]],
  [[5.3, 13, 0], [6.5, 13, 0], [6.5, 13, 2.2], [5.3, 13, 2.2]],
  [[7.6, 13, 0.9], [9, 13, 0.9], [9, 13, 2.3], [7.6, 13, 2.3]],
  [[3, 13, 3.6], [4.4, 13, 3.6], [4.4, 13, 4.9], [3, 13, 4.9]],
  [[7.6, 13, 3.6], [9, 13, 3.6], [9, 13, 4.9], [7.6, 13, 4.9]],
  // gable (x = 10): one window each floor, a small one in the roof
  [[10, 7.5, 0.9], [10, 9.5, 0.9], [10, 9.5, 2.3], [10, 7.5, 2.3]],
  [[10, 7.5, 3.6], [10, 9.5, 3.6], [10, 9.5, 4.9], [10, 7.5, 4.9]],
  [[10, 8.1, 6.2], [10, 8.9, 6.2], [10, 8.9, 7.1], [10, 8.1, 7.1]],
];
const PLOT: P3[] = [[0, 0, 0], [14, 0, 0], [14, 26, 0], [0, 26, 0]];
const PATH: P3[] = [[5.6, 13, 0], [6.6, 13, 0], [6.6, 24.6, 0], [5.6, 24.6, 0]];

/** The proposed volume of each kind of project, and the footprint its shadow falls on. */
const VOLUMES: Record<MassingId, { faces: Face[]; footprint: P3[]; ghostHouse?: boolean }> = {
  rear: { faces: box(2.4, 13, 0, 9.2, 17.2, 3.1), footprint: [[2.4, 13, 0], [9.2, 13, 0], [9.2, 17.2, 0], [2.4, 17.2, 0]] },
  side: { faces: box(10, 5, 0, 12.8, 15.6, 3.1), footprint: [[10, 5, 0], [12.8, 5, 0], [12.8, 15.6, 0], [10, 15.6, 0]] },
  'two-storey': { faces: box(6, 13, 0, 10, 16.8, 5.6), footprint: [[6, 13, 0], [10, 13, 0], [10, 16.8, 0], [6, 16.8, 0]] },
  roof: {
    faces: [
      { tone: 'left', pts: [[3.5, 11.6, 6.53], [8.5, 11.6, 6.53], [8.5, 11.6, 8.4], [3.5, 11.6, 8.4]] },
      { tone: 'right', pts: [[8.5, 11.6, 6.53], [8.5, 11.6, 8.4], [8.5, 8.8, 8.4]] },
      { tone: 'top', pts: [[3.5, 8.8, 8.4], [8.5, 8.8, 8.4], [8.5, 11.6, 8.4], [3.5, 11.6, 8.4]] },
    ],
    footprint: [],
  },
  studio: { faces: box(7.6, 20.4, 0, 12.6, 24, 2.8), footprint: [[7.6, 20.4, 0], [12.6, 20.4, 0], [12.6, 24, 0], [7.6, 24, 0]] },
  'new-house': {
    faces: [...box(1.5, 4.5, 0, 11.2, 11.4, 6.2), ...box(1.5, 11.4, 0, 6.6, 18.2, 3.2)],
    footprint: [[1.5, 4.5, 0], [11.2, 4.5, 0], [11.2, 11.4, 0], [6.6, 11.4, 0], [6.6, 18.2, 0], [1.5, 18.2, 0]],
    ghostHouse: true,
  },
};

/** A shadow on the ground, cast away from the light (towards +x, +y). */
const shadowOf = (footprint: P3[]) => footprint.map(([x, y, z]) => [x + 0.9, y + 0.6, z] as P3);

function Tree() {
  const [tx, ty] = project([2.6, 21.5, 0]);
  const [, crown] = project([2.6, 21.5, 5.2]);
  return (
    <g className="massing-tree">
      <ellipse cx={tx + 16} cy={ty + 5} rx={48} ry={20} className="massing-shadow" />
      <line x1={tx} y1={ty} x2={tx} y2={crown + 20} className="massing-line" />
      <circle cx={tx} cy={crown} r={46} className="massing-crown" />
    </g>
  );
}

/** The drawing for one volume. Exported for the tests' sake only through its markup (data-volume). */
function Drawing({ volume }: { volume: MassingId }) {
  const v = VOLUMES[volume];
  return (
    <svg className="massing-drawing" viewBox="0 0 804 556" role="img" aria-labelledby="massing-drawing-title" data-volume={volume} focusable="false">
      <title id="massing-drawing-title">{`Axonometric drawing of a two-storey house on its plot, with a proposed ${LABELS[volume].toLowerCase()} shown as a solid volume.`}</title>
      <polygon points={pts(PLOT)} className="massing-plot" />
      <polygon points={pts(PATH)} className="massing-path" />
      {v.footprint.length ? <polygon key={`shadow-${volume}`} points={pts(shadowOf(v.footprint))} className="massing-shadow massing-shadow--volume" /> : null}
      <g className={v.ghostHouse ? 'massing-house massing-house--ghost' : 'massing-house'}>
        {HOUSE.map((f, i) => (
          <polygon key={i} points={pts(f.pts)} className={`face face--${f.tone}`} />
        ))}
        {v.ghostHouse ? null : OPENINGS.map((o, i) => <polygon key={`o${i}`} points={pts(o)} className="opening" />)}
      </g>
      <g key={volume} className="massing-volume">
        {v.faces.map((f, i) => (
          <polygon key={i} points={pts(f.pts)} className={`face face--${f.tone}`} />
        ))}
      </g>
      <Tree />
    </svg>
  );
}

const LABELS: Record<MassingId, string> = {
  rear: 'Rear extension',
  side: 'Side or wraparound',
  'two-storey': 'Two storeys',
  roof: 'Rooms in the roof',
  studio: 'Garden studio',
  'new-house': 'A new house',
};
/** Link words: "Start a brief for a rear extension". */
const BRIEF_WORDS: Record<MassingId, string> = {
  rear: 'a rear extension',
  side: 'a side extension',
  'two-storey': 'a two-storey extension',
  roof: 'rooms in the roof',
  studio: 'a garden studio',
  'new-house': 'a new house',
};

export function MassingStudy() {
  const { data } = useSite();
  const href = useHref();
  const mounted = useMounted();
  const v = data.values;
  const volumes = MASSING.filter((m) => text(v, `massing.${m.id}`).trim());
  const [chosen, setChosen] = useState<MassingId>(volumes[0]?.id ?? 'rear');
  if (!volumes.length) return null;
  const current = volumes.find((m) => m.id === chosen) ?? volumes[0]!;
  const service = data.services.find((s) => s.slug === current.service) ?? null;
  const briefHref = (m: (typeof MASSING)[number]) => {
    const has = data.services.some((s) => s.slug === m.service);
    return href(has ? `/quote/?service=${m.service}&massing=${m.id}` : '/quote/');
  };
  return (
    <section className="massing" id="massing-study" aria-labelledby="massing-title">
      <div className="massing-head">
        <p className="datum" aria-hidden="true">
          <span>▽</span> Study
        </p>
        <h2 id="massing-title" className="display massing-title">
          {text(v, 'massing.title') || 'A massing study of your own'}
        </h2>
        {text(v, 'massing.intro') ? <p className="massing-intro">{text(v, 'massing.intro')}</p> : null}
      </div>
      <div className="massing-body">
        <div className="massing-picker" role="group" aria-label="Kinds of project">
          {volumes.map((m, i) => (
            <button key={m.id} type="button" className="massing-option" aria-pressed={m.id === current.id} onClick={() => setChosen(m.id)}>
              <span className="massing-option-no" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="massing-option-name">{LABELS[m.id]}</span>
            </button>
          ))}
        </div>
        <figure className="massing-figure">
          <Drawing volume={current.id} />
          <figcaption className="massing-legend">
            <span className="massing-key massing-key--existing">Existing house</span>
            <span className="massing-key massing-key--proposed">Proposed volume</span>
            <span className="massing-caveat">Schematic — not a design, not to scale, not advice on your building.</span>
          </figcaption>
        </figure>
        <div className="massing-card" aria-live={mounted ? 'polite' : undefined}>
          <h3>{LABELS[current.id]}</h3>
          {paragraphs(text(v, `massing.${current.id}`)).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {service ? (
            <p className="massing-service">
              Usually part of{' '}
              <a href={href(`/services/${service.slug}/`)} className="link-quiet">
                {service.name}
              </a>
            </p>
          ) : null}
          <a className="button button--accent" href={briefHref(current)}>
            Start a brief for {BRIEF_WORDS[current.id]}
          </a>
        </div>
        <ol className="massing-list">
          {volumes.map((m) => (
            <li key={m.id}>
              <h3>{LABELS[m.id]}</h3>
              {paragraphs(text(v, `massing.${m.id}`)).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <a className="link-arrow" href={briefHref(m)}>
                Start a brief for {BRIEF_WORDS[m.id]}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
