import fs from "node:fs";
import path from "node:path";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useUiStore } from "@/stores/ui";
import { StarEntry } from "~/animations/StarEntry";
import { CONSTELLATION_GROUPS, CONSTELLATION_NODES } from "~/animations/EntranceConstellation";
import { LanguageProvider } from "~/i18n/language";

const root = path.resolve(__dirname, "..");
const css = fs.readFileSync(path.join(root, "src/animations/entrance-constellation.css"), "utf8");

function renderEntrance(language: "en" | "de" | "fr", onEnter: () => void = () => {}) {
  window.localStorage.setItem("nexusos-portfolio:language", language);
  render(
    <LanguageProvider>
      <StarEntry onEnter={onEnter} />
    </LanguageProvider>,
  );
  return screen.getByTestId("entrance-constellation");
}

describe("entrance screen", () => {
  beforeEach(() => {
    window.localStorage.clear();
    useUiStore.setState({ spaceStage: "off", isAuthEntryActive: false, pendingCinematicReveal: false });
  });

  it.each([
    ["en", "Backend & Systems Engineer", "Secure SaaS · APIs · System Architecture · DevOps", "Explore my work"],
    ["de", "Backend- & Systems-Engineer", "Sichere SaaS · APIs · Systemarchitektur · DevOps", "Meine Arbeit ansehen"],
    ["fr", "Ingénieur backend & systèmes", "SaaS sécurisé · API · Architecture système · DevOps", "Découvrir mon travail"],
  ] as const)("leads with the owner's name and %s identity copy", (language, role, focus, cta) => {
    renderEntrance(language);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Waley El-Nagdi");
    expect(screen.getByText(role)).toBeInTheDocument();
    expect(screen.getByText((_, el) => el?.classList.contains("se-card__focus") === true)).toHaveTextContent(focus);
    expect(screen.getByRole("button", { name: cta })).toBeInTheDocument();
  });

  it("no longer shows the NexusOS wordmark above the card", () => {
    renderEntrance("en");
    expect(screen.queryByAltText("NexusOS")).not.toBeInTheDocument();
    expect(document.querySelector('img[src="/brand/nexusos-wordmark.png"]')).toBeNull();
  });

  it("enters through the button (arms the exit, then calls onEnter)", () => {
    vi.useFakeTimers();
    try {
      const onEnter = vi.fn();
      renderEntrance("en", onEnter);
      fireEvent.click(screen.getByRole("button", { name: "Explore my work" }));
      expect(useUiStore.getState().isAuthEntryActive).toBe(true);
      expect(screen.getByTestId("star-entry")).toHaveAttribute("data-auth-stage", "leaving");
      vi.runAllTimers();
      expect(onEnter).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it.each([
    ["en", "Professional affiliations", "Independent engineering projects", "Current position", "Applify GmbH logo"],
    ["de", "Berufliche Zugehörigkeiten", "Eigene Engineering-Projekte", "Aktuelle Position", "Logo der Applify GmbH"],
    ["fr", "Affiliations professionnelles", "Projets d'ingénierie indépendants", "Poste actuel", "Logo d'Applify GmbH"],
  ] as const)("separates affiliations from projects with accurate %s captions", (language, affLabel, projLabel, applifyRole, applifyAlt) => {
    const constellation = renderEntrance(language);
    const affiliations = within(constellation).getByRole("region", { name: affLabel });
    const projects = within(constellation).getByRole("region", { name: projLabel });

    const [applify, etas] = within(affiliations).getAllByRole("listitem");
    expect(within(affiliations).getAllByRole("listitem")).toHaveLength(2);
    expect(within(applify).getByRole("img", { name: applifyAlt })).toHaveAttribute("src", "/brand/applify.png");
    expect(applify).toHaveTextContent("Applify GmbH");
    expect(applify).toHaveTextContent(applifyRole);
    // ETAS: company name only, no relationship label.
    expect(within(etas).getByRole("img")).toHaveAttribute("src", "/brand/etas.png");
    expect(within(etas).getByRole("img").getAttribute("alt")).toMatch(/ETAS High-Tech Systems GmbH/);
    expect(etas.querySelector(".se-node__caption")?.textContent).toBe("ETAS High-Tech Systems GmbH");

    const [nexus, ghost] = within(projects).getAllByRole("listitem");
    expect(within(projects).getAllByRole("listitem")).toHaveLength(2);
    expect(within(nexus).getByRole("img")).toHaveAttribute("src", "/brand/nexusos-mark.png");
    expect(nexus).toHaveTextContent("NexusOS");
    expect(within(ghost).getByRole("img")).toHaveAttribute("src", "/brand/ghost-protocol.png");
    expect(ghost).toHaveTextContent("Ghost Protocol");
  });

  it("serves every logo from public/brand with documented provenance", () => {
    const logos = fs.readFileSync(path.join(root, "docs/brand-logos.md"), "utf8");
    expect(CONSTELLATION_GROUPS.map((g) => g.nodes.length)).toEqual([2, 2]);
    for (const node of CONSTELLATION_NODES) {
      expect(fs.existsSync(path.join(root, "public", node.src)), node.src).toBe(true);
      expect(logos).toContain(path.basename(node.src));
    }
  });

  it("is matte: no glow, blur, gradient or drop shadow in the entrance styles", () => {
    const body = css.replace(/\/\*[\s\S]*?\*\//g, "");
    expect(body).not.toMatch(/gradient\(/);
    expect(body).not.toMatch(/drop-shadow|blur\(|box-shadow|text-shadow|filter\s*:/);
  });

  it("animates only opacity and transform, once, and stops under reduced motion", () => {
    const body = css.replace(/\/\*[\s\S]*?\*\//g, "");
    const keyframes = [...body.matchAll(/@keyframes[^{]+\{([\s\S]*?\})\s*\}/g)].map((m) => m[1]);
    expect(keyframes.length).toBeGreaterThan(0);
    for (const kf of keyframes) {
      const props = [...kf.matchAll(/([a-z-]+)\s*:/g)].map((m) => m[1]);
      for (const prop of props) expect(["opacity", "transform"]).toContain(prop);
    }
    expect(body).not.toMatch(/infinite/);
    const reduced = body.slice(body.indexOf("@media (prefers-reduced-motion: reduce)"));
    expect(reduced).toMatch(/animation:\s*none/);
  });
});
