import fs from "node:fs";
import path from "node:path";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useUiStore } from "@/stores/ui";
import { StarEntry } from "~/animations/StarEntry";
import { CONSTELLATION_NODES } from "~/animations/EntranceConstellation";
import { LanguageProvider } from "~/i18n/language";

const root = path.resolve(__dirname, "..");
const css = fs.readFileSync(path.join(root, "src/animations/entrance-constellation.css"), "utf8");

function renderEntrance(language: "en" | "de" | "fr") {
  window.localStorage.setItem("nexusos-portfolio:language", language);
  render(
    <LanguageProvider>
      <StarEntry onEnter={() => {}} />
    </LanguageProvider>,
  );
  return screen.getByTestId("entrance-constellation");
}

describe("entrance constellation", () => {
  beforeEach(() => {
    window.localStorage.clear();
    useUiStore.setState({ spaceStage: "off", isAuthEntryActive: false, pendingCinematicReveal: false });
  });

  it("keeps the card, the NexusOS wordmark and the enter button", () => {
    renderEntrance("en");
    expect(screen.getByRole("img", { name: "NexusOS" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /enter portfolio/i })).toBeInTheDocument();
  });

  it.each([
    ["en", "current position", "own project", "Applify GmbH logo"],
    ["de", "aktuelle Position", "eigenes Projekt", "Logo der Applify GmbH"],
    ["fr", "poste actuel", "projet personnel", "Logo d'Applify GmbH"],
  ] as const)("shows the three logos with accurate %s captions and alt text", (language, applifyRole, ghostRole, applifyAlt) => {
    const constellation = renderEntrance(language);
    const items = within(constellation).getAllByRole("listitem");
    expect(items).toHaveLength(3);

    const [applify, ghost, etas] = items;
    expect(within(applify).getByRole("img", { name: applifyAlt })).toHaveAttribute("src", "/brand/applify.png");
    expect(applify).toHaveTextContent("Applify GmbH");
    expect(applify).toHaveTextContent(applifyRole);

    expect(within(ghost).getByRole("img")).toHaveAttribute("src", "/brand/ghost-protocol.png");
    expect(ghost).toHaveTextContent("Ghost Protocol");
    expect(ghost).toHaveTextContent(ghostRole);

    // ETAS: company name only, no relationship label.
    expect(within(etas).getByRole("img")).toHaveAttribute("src", "/brand/etas.png");
    expect(within(etas).getByRole("img").getAttribute("alt")).toMatch(/ETAS High-Tech Systems GmbH/);
    expect(etas.querySelector(".se-node__caption")?.textContent).toBe("ETAS High-Tech Systems GmbH");
  });

  it("serves every logo from public/brand with documented provenance", () => {
    const logos = fs.readFileSync(path.join(root, "docs/brand-logos.md"), "utf8");
    for (const node of CONSTELLATION_NODES) {
      expect(fs.existsSync(path.join(root, "public", node.src)), node.src).toBe(true);
      expect(logos).toContain(path.basename(node.src));
    }
    expect(fs.existsSync(path.join(root, "public/brand/nexusos.png"))).toBe(true);
    expect(logos).toContain("nexusos.png");
  });

  it("animates only opacity and transform, and stops under reduced motion", () => {
    const keyframes = [...css.matchAll(/@keyframes[^{]+\{([\s\S]*?\})\s*\}/g)].map((m) => m[1]);
    expect(keyframes.length).toBeGreaterThan(0);
    for (const body of keyframes) {
      const props = [...body.matchAll(/([a-z-]+)\s*:/g)].map((m) => m[1]);
      for (const prop of props) expect(["opacity", "transform"]).toContain(prop);
    }
    const reduced = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)"));
    expect(reduced).toMatch(/animation:\s*none/);
  });
});
