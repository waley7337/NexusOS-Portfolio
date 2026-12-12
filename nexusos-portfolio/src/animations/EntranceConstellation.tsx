/**
 * EntranceConstellation — the layout of the entrance screen: the identity
 * card in the centre, the owner's professional affiliations on one side and
 * his independent engineering projects on the other, tied to the card by
 * thin neutral lines.
 *
 * Restraint is the brief: no glow, no drift, no gradients. The lines are
 * 1px, low-opacity neutral grey, measured once per resize / language change
 * (never per frame) and clipped at the edge of each logo box and of the card,
 * so they never cross text. Below 1200px the groups move under the card as
 * two labelled rows and the lines are dropped.
 *
 * Captions state only what is documented: Applify GmbH is the current
 * position; ETAS High-Tech Systems GmbH carries its company name alone;
 * NexusOS and Ghost Protocol are the owner's own projects (said once, by the
 * group label). Logo provenance: docs/brand-logos.md.
 */
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { L10n } from "~/i18n/l10n";
import { usePick, usePortfolioLanguage } from "~/i18n/language";
import { ui } from "~/i18n/ui";

type NodeId = "applify" | "etas" | "nexusos" | "ghost";
type GroupId = "affiliations" | "projects";

type ConstellationNode = {
  id: NodeId;
  src: string;
  width: number;
  height: number;
  name: string;
  role?: L10n<string>;
  alt: L10n<string>;
  /** Display height in px at desktop size; tuned for equal optical weight. */
  logoHeight: number;
};

type ConstellationGroup = {
  id: GroupId;
  label: L10n<string>;
  nodes: readonly ConstellationNode[];
};

export const CONSTELLATION_GROUPS: readonly ConstellationGroup[] = [
  {
    id: "affiliations",
    label: ui.entranceAffiliations,
    nodes: [
      {
        id: "applify",
        src: "/brand/applify.png",
        width: 256,
        height: 236,
        name: "Applify GmbH",
        role: ui.entranceApplifyRole,
        alt: ui.entranceApplifyAlt,
        logoHeight: 26,
      },
      {
        id: "etas",
        src: "/brand/etas.png",
        width: 1920,
        height: 899,
        name: "ETAS High-Tech Systems GmbH",
        alt: ui.entranceEtasAlt,
        logoHeight: 19,
      },
    ],
  },
  {
    id: "projects",
    label: ui.entranceProjects,
    nodes: [
      {
        id: "nexusos",
        src: "/brand/nexusos-mark.png",
        width: 132,
        height: 165,
        name: "NexusOS",
        alt: ui.entranceNexusAlt,
        logoHeight: 27,
      },
      {
        id: "ghost",
        src: "/brand/ghost-protocol.png",
        width: 686,
        height: 843,
        name: "Ghost Protocol",
        alt: ui.entranceGhostAlt,
        logoHeight: 30,
      },
    ],
  },
];

export const CONSTELLATION_NODES: readonly ConstellationNode[] = CONSTELLATION_GROUPS.flatMap((g) => g.nodes);

type Point = { x: number; y: number };
type Rect = { left: number; top: number; right: number; bottom: number };
type Segment = { key: string; a: Point; b: Point };
type Geometry = { w: number; h: number; segments: Segment[] };

const DESKTOP_QUERY = "(min-width: 1200px)";
/** Clear space between a line end and the box it points at. */
const GAP = 10;

const centre = (r: Rect): Point => ({ x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2 });
const grow = (r: Rect, by: number): Rect => ({
  left: r.left - by,
  top: r.top - by,
  right: r.right + by,
  bottom: r.bottom + by,
});

/** Where a ray from the centre of `r` towards `toward` leaves `r`. */
function exitPoint(r: Rect, toward: Point): Point {
  const c = centre(r);
  const dx = toward.x - c.x;
  const dy = toward.y - c.y;
  const hw = (r.right - r.left) / 2;
  const hh = (r.bottom - r.top) / 2;
  const tx = dx !== 0 ? hw / Math.abs(dx) : Infinity;
  const ty = dy !== 0 ? hh / Math.abs(dy) : Infinity;
  const t = Math.min(tx, ty, 1);
  return { x: c.x + dx * t, y: c.y + dy * t };
}

function measure(root: HTMLElement): Geometry | null {
  if (typeof window.matchMedia !== "function" || !window.matchMedia(DESKTOP_QUERY).matches) return null;
  const card = root.querySelector<HTMLElement>(".se-card");
  if (!card || !root.offsetWidth || !root.offsetHeight) return null;
  const origin = root.getBoundingClientRect();
  const rel = (el: Element): Rect => {
    const r = el.getBoundingClientRect();
    return { left: r.left - origin.left, top: r.top - origin.top, right: r.right - origin.left, bottom: r.bottom - origin.top };
  };

  const cardRect = rel(card);
  const cardCentre = centre(cardRect);
  const segments: Segment[] = [];

  for (const group of CONSTELLATION_GROUPS) {
    const boxes = group.nodes.map((n) => {
      const el = root.querySelector(`.se-node--${n.id} .se-node__mark`);
      return el ? grow(rel(el), GAP) : null;
    });
    if (boxes.some((b) => !b)) return null;
    boxes.forEach((box, i) => {
      const c = centre(box!);
      // Aim between the node's own height and the card centre, so the lines
      // converge gently instead of all meeting in one point.
      const target = { x: cardCentre.x, y: cardCentre.y + (c.y - cardCentre.y) * 0.55 };
      segments.push({
        key: `card-${group.nodes[i].id}`,
        a: exitPoint(box!, target),
        b: exitPoint(grow(cardRect, GAP - 4), c),
      });
    });
  }
  return { w: root.offsetWidth, h: root.offsetHeight, segments };
}

function Group({ group }: { group: ConstellationGroup }) {
  const t = usePick();
  const labelId = `se-group-${group.id}`;
  return (
    <section className={`se-group se-group--${group.id}`} aria-labelledby={labelId}>
      <h2 className="se-group__label" id={labelId}>
        {t(group.label)}
      </h2>
      <ul className="se-group__nodes">
        {group.nodes.map((n) => (
          <li key={n.id} className={`se-node se-node--${n.id}`}>
            <span className="se-node__mark">
              <img
                className="se-node__logo"
                src={n.src}
                alt={t(n.alt)}
                width={n.width}
                height={n.height}
                style={{ "--se-logo-h": `${n.logoHeight}px` } as CSSProperties}
                draggable={false}
              />
            </span>
            <span className="se-node__caption">
              <span className="se-node__name">{n.name}</span>
              {n.role ? (
                <span className="se-node__role">
                  <span className="sr-only"> — </span>
                  {t(n.role)}
                </span>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function EntranceConstellation({ children }: { children: ReactNode }) {
  const { language } = usePortfolioLanguage();
  const root = useRef<HTMLDivElement>(null);
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const [affiliations, projects] = CONSTELLATION_GROUPS;

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setGeometry(measure(el)));
    };
    setGeometry(measure(el));
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(update) : null;
    observer?.observe(el);
    const imgs = Array.from(el.querySelectorAll("img"));
    imgs.forEach((img) => img.addEventListener("load", update));
    // Web fonts can change caption widths after first layout.
    document.fonts?.ready.then(update).catch(() => {});
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      imgs.forEach((img) => img.removeEventListener("load", update));
      window.removeEventListener("resize", update);
    };
  }, [language]);

  return (
    <div className="se-stage" data-testid="entrance-constellation" ref={root}>
      {geometry ? (
        <svg
          className="se-lines"
          aria-hidden="true"
          focusable="false"
          viewBox={`0 0 ${geometry.w} ${geometry.h}`}
          preserveAspectRatio="none"
        >
          {geometry.segments.map((s) => (
            <line key={s.key} x1={s.a.x} y1={s.a.y} x2={s.b.x} y2={s.b.y} />
          ))}
        </svg>
      ) : null}
      {/* Card first in reading order; CSS grid areas place the groups. */}
      <div className="se-centre">{children}</div>
      <Group group={affiliations} />
      <Group group={projects} />
    </div>
  );
}
