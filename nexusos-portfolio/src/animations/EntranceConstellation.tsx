/**
 * EntranceConstellation — the owner's affiliation and own project, placed in
 * the negative space around the StarEntry card and tied to it with faint
 * lines, like stars of one constellation.
 *
 * CSS does the staging (staggered fade-in after the sky resolves, slow drift,
 * exit together with the card); only transform and opacity are animated.
 * The line geometry is measured once per resize / language change (never per
 * frame) so every line stops at the edge of a logo's caption block and at the
 * edge of the card instead of crossing text. Below 1200px the nodes leave
 * the sky and sit in one row under the card, without lines, so nothing can
 * cover the card or the button. Under prefers-reduced-motion it is static.
 *
 * Captions state only what is documented: Applify GmbH is the current
 * position, Ghost Protocol is the owner's own project, and ETAS carries its
 * company name alone. Logo provenance: docs/brand-logos.md.
 */
import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import type { L10n } from "~/i18n/l10n";
import { usePick, usePortfolioLanguage } from "~/i18n/language";
import { ui } from "~/i18n/ui";

type NodeId = "applify" | "ghost" | "etas";

type ConstellationNode = {
  id: NodeId;
  src: string;
  width: number;
  height: number;
  name: string;
  role?: L10n<string>;
  alt: L10n<string>;
};

export const CONSTELLATION_NODES: readonly ConstellationNode[] = [
  {
    id: "applify",
    src: "/brand/applify.png",
    width: 256,
    height: 236,
    name: "Applify GmbH",
    role: ui.entranceApplifyRole,
    alt: ui.entranceApplifyAlt,
  },
  {
    id: "ghost",
    src: "/brand/ghost-protocol.png",
    width: 553,
    height: 640,
    name: "Ghost Protocol",
    role: ui.entranceGhostRole,
    alt: ui.entranceGhostAlt,
  },
  {
    id: "etas",
    src: "/brand/etas.png",
    width: 1920,
    height: 899,
    name: "ETAS High-Tech Systems GmbH",
    alt: ui.entranceEtasAlt,
  },
];

/** Links between nodes; every node is also linked to the card. */
const NODE_LINKS: readonly [NodeId, NodeId][] = [["applify", "etas"]];

type Point = { x: number; y: number };
/** Keep-out box around a node, relative to its logo centre. */
type Box = { left: number; right: number; top: number; bottom: number };
type Segment = { key: string; a: Point; b: Point; dot: boolean };
type Geometry = { w: number; h: number; segments: Segment[] };

const DESKTOP_QUERY = "(min-width: 1200px)";
const GAP = 10;

/** Where a ray from `c` (inside `box`) towards `toward` leaves the box. */
function exitPoint(c: Point, box: Box, toward: Point): Point {
  const dx = toward.x - c.x;
  const dy = toward.y - c.y;
  const tx = dx > 0 ? box.right / dx : dx < 0 ? box.left / dx : Infinity;
  const ty = dy > 0 ? box.bottom / dy : dy < 0 ? box.top / dy : Infinity;
  const t = Math.min(tx, ty, 1);
  return { x: c.x + dx * t, y: c.y + dy * t };
}

function measure(root: HTMLElement): Geometry | null {
  if (typeof window.matchMedia !== "function" || !window.matchMedia(DESKTOP_QUERY).matches) return null;
  const w = root.offsetWidth;
  const h = root.offsetHeight;
  const card = root.parentElement?.querySelector<HTMLElement>(".auth-surface");
  if (!w || !h || !card) return null;

  // Layout boxes only (offset*), so running transforms never skew the lines.
  const origin = root.getBoundingClientRect();
  const cardRect = card.getBoundingClientRect();
  const cardCentre = { x: cardRect.left - origin.left + cardRect.width / 2, y: cardRect.top - origin.top + cardRect.height / 2 };
  const cardBox: Box = { left: -cardRect.width / 2, right: cardRect.width / 2, top: -cardRect.height / 2, bottom: cardRect.height / 2 };

  const nodes = new Map<NodeId, { c: Point; box: Box }>();
  for (const n of CONSTELLATION_NODES) {
    const li = root.querySelector<HTMLElement>(`.se-node--${n.id}`);
    const logo = li?.querySelector<HTMLElement>(".se-node__logo");
    const caption = li?.querySelector<HTMLElement>(".se-node__caption");
    const mark = li?.querySelector<HTMLElement>(".se-node__mark");
    if (!logo || !caption || !mark) return null;
    const half = Math.max(logo.offsetWidth, caption.offsetWidth) / 2 + GAP;
    const top = -mark.offsetHeight / 2;
    // CSS places the node; its layout box gives the logo centre.
    nodes.set(n.id, {
      c: { x: li!.offsetLeft + li!.offsetWidth / 2, y: li!.offsetTop - top },
      box: { left: -half, right: half, top: top - GAP, bottom: top + caption.offsetTop + caption.offsetHeight + GAP },
    });
  }

  const segments: Segment[] = [];
  for (const [id, node] of nodes) {
    segments.push({
      key: `card-${id}`,
      a: exitPoint(node.c, node.box, cardCentre),
      b: exitPoint(cardCentre, cardBox, node.c),
      dot: true,
    });
  }
  for (const [from, to] of NODE_LINKS) {
    const a = nodes.get(from)!;
    const b = nodes.get(to)!;
    segments.push({ key: `${from}-${to}`, a: exitPoint(a.c, a.box, b.c), b: exitPoint(b.c, b.box, a.c), dot: false });
  }
  return { w, h, segments };
}

export function EntranceConstellation() {
  const t = usePick();
  const { language } = usePortfolioLanguage();
  const root = useRef<HTMLDivElement>(null);
  const [geometry, setGeometry] = useState<Geometry | null>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setGeometry(measure(el)));
    };
    setGeometry(measure(el));
    const card = el.parentElement?.querySelector(".auth-surface");
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(update) : null;
    observer?.observe(el);
    if (card) observer?.observe(card);
    // Logos load after first layout; captions can reflow once they do.
    el.querySelectorAll("img").forEach((img) => img.addEventListener("load", update));
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      el.querySelectorAll("img").forEach((img) => img.removeEventListener("load", update));
      window.removeEventListener("resize", update);
    };
  }, [language]);

  return (
    <div className="se-constellation" data-testid="entrance-constellation" ref={root}>
      {geometry ? (
        <svg
          className="se-lines"
          aria-hidden="true"
          focusable="false"
          viewBox={`0 0 ${geometry.w} ${geometry.h}`}
          preserveAspectRatio="none"
        >
          <defs>
            {geometry.segments.map((s) => (
              <linearGradient
                key={s.key}
                id={`se-grad-${s.key}`}
                gradientUnits="userSpaceOnUse"
                x1={s.a.x}
                y1={s.a.y}
                x2={s.b.x}
                y2={s.b.y}
              >
                <stop offset="0" stopColor="rgb(170 196 255)" stopOpacity="0.05" />
                <stop offset="0.3" stopColor="rgb(170 196 255)" stopOpacity="0.3" />
                <stop offset="1" stopColor="rgb(170 196 255)" stopOpacity={s.dot ? "0.2" : "0.05"} />
              </linearGradient>
            ))}
          </defs>
          {geometry.segments.map((s, i) => (
            <g key={s.key} className="se-line" style={{ "--se-i": i } as CSSProperties}>
              <line x1={s.a.x} y1={s.a.y} x2={s.b.x} y2={s.b.y} stroke={`url(#se-grad-${s.key})`} />
              {s.dot ? <circle className="se-line__dot" cx={s.b.x} cy={s.b.y} r={1.75} /> : null}
            </g>
          ))}
        </svg>
      ) : null}

      <ul className="se-nodes" aria-label={t(ui.entranceConstellation)}>
        {CONSTELLATION_NODES.map((n, i) => (
          <li
            key={n.id}
            className={`se-node se-node--${n.id}`}
            style={{ "--se-i": i } as CSSProperties}
          >
            <div className="se-node__in">
              <div className="se-node__drift">
                <span className="se-node__halo" aria-hidden="true" />
                <span className="se-node__mark">
                  <img
                    className="se-node__logo"
                    src={n.src}
                    alt={t(n.alt)}
                    width={n.width}
                    height={n.height}
                    draggable={false}
                  />
                </span>
                <p className="se-node__caption">
                  <span className="se-node__name">{n.name}</span>
                  {n.role ? (
                    <span className="se-node__role">
                      <span className="sr-only"> — </span>
                      {t(n.role)}
                    </span>
                  ) : null}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
