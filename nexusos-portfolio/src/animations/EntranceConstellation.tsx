/**
 * EntranceConstellation — one centred row of logos above the StarEntry card.
 *
 * The NexusOS wordmark stays the central, most prominent mark; the owner's
 * affiliations (Applify GmbH, ETAS High-Tech Systems GmbH) sit to its left
 * and the own project Ghost Protocol to its right. A three-column grid keeps
 * NexusOS exactly centred whatever the side widths are. No halos, lines or
 * drift: the row fades in once with the card and leaves with it.
 *
 * Captions state only what is documented: Applify GmbH is the current
 * position, Ghost Protocol is the owner's own project, and ETAS carries its
 * company name alone. Logo provenance: docs/brand-logos.md.
 */
import type { L10n } from "~/i18n/l10n";
import { usePick } from "~/i18n/language";
import { ui } from "~/i18n/ui";

type NodeId = "applify" | "etas" | "ghost";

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
    id: "etas",
    src: "/brand/etas.png",
    width: 1920,
    height: 899,
    name: "ETAS High-Tech Systems GmbH",
    alt: ui.entranceEtasAlt,
  },
  {
    id: "ghost",
    src: "/brand/ghost-protocol.png",
    width: 686,
    height: 843,
    name: "Ghost Protocol",
    role: ui.entranceGhostRole,
    alt: ui.entranceGhostAlt,
  },
];

function LogoNode({ node }: { node: ConstellationNode }) {
  const t = usePick();
  return (
    <li className={`se-node se-node--${node.id}`}>
      <span className="se-node__mark">
        <img
          className="se-node__logo"
          src={node.src}
          alt={t(node.alt)}
          width={node.width}
          height={node.height}
          draggable={false}
        />
      </span>
      <p className="se-node__caption">
        <span className="se-node__name">{node.name}</span>
        {node.role ? (
          <span className="se-node__role">
            <span className="sr-only"> — </span>
            {t(node.role)}
          </span>
        ) : null}
      </p>
    </li>
  );
}

export function EntranceConstellation() {
  const t = usePick();
  const [applify, etas, ghost] = CONSTELLATION_NODES;
  return (
    <div className="se-row" data-testid="entrance-constellation">
      <ul className="se-row__side se-row__side--start" aria-label={t(ui.entranceConstellation)}>
        <LogoNode node={applify} />
        <LogoNode node={etas} />
      </ul>
      <div className="se-row__centre">
        <img
          className="nexusos-wordmark-img se-row__wordmark"
          src="/brand/nexusos-wordmark.png"
          alt="NexusOS"
          width={196}
          height={30}
          draggable={false}
        />
        <p className="auth-tagline">{t(ui.portfolioWord)}</p>
      </div>
      <ul className="se-row__side se-row__side--end" aria-label={t(ui.entranceConstellation)}>
        <LogoNode node={ghost} />
      </ul>
    </div>
  );
}
