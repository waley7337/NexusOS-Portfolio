import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { architectureSlides, diagramStatusLabels } from "~/data/dispomonsterEngineering";
import { DISPOMONSTER_MEDIA_APPROVED } from "~/data/mediaApproval";
import { LanguageProvider } from "~/i18n/language";
import type { PortfolioLanguage } from "~/i18n/l10n";
import { DispomonsterArchitectureCarousel, DispomonsterArchitectureSection } from "~/sections/DispomonsterSections";

const FILES = [
  "system-architecture",
  "security-architecture-implemented",
  "security-architecture-proposed",
  "availability-pipeline",
  "migration-strategy",
];

function renderCarousel() {
  window.localStorage.clear();
  return render(
    <LanguageProvider>
      <DispomonsterArchitectureCarousel />
    </LanguageProvider>,
  );
}

function renderIn(language: PortfolioLanguage) {
  window.localStorage.clear();
  window.localStorage.setItem("nexusos-portfolio:language", language);
  return render(
    <LanguageProvider>
      <DispomonsterArchitectureCarousel />
    </LanguageProvider>,
  );
}

function current(container: HTMLElement) {
  return container.querySelector<HTMLButtonElement>('.arch-card[aria-current="true"]');
}

function activeCaption(container: HTMLElement) {
  return container.querySelector<HTMLElement>('.arch-caption[data-active="true"]')!;
}

describe("DispoMonster architecture carousel", () => {
  it("renders five original 2560 × 1440 PNG diagrams, one per slide", () => {
    const { container } = renderCarousel();
    const cards = container.querySelectorAll<HTMLButtonElement>(".arch-card");
    expect(cards).toHaveLength(5);
    cards.forEach((card, i) => {
      const src = card.querySelector("img")?.getAttribute("src");
      expect(src).toBe(`/images/dispomonster/architecture/${FILES[i]}.png`);
    });
    expect(container.querySelectorAll('.arch-card[aria-current="true"]')).toHaveLength(1);
    expect(container.querySelector(".dispo-carousel")).not.toBeNull();
    expect(architectureSlides.map((slide) => slide.id)).toEqual(FILES);
  });

  it("moves with Previous/Next, updates the counter and wraps", () => {
    const { container } = renderCarousel();
    const counter = screen.getByTestId("diagram-counter");
    expect(counter).toHaveTextContent("01 / 05");
    expect(counter).toHaveTextContent("Diagram 1 of 5");
    expect(activeCaption(container)).toHaveTextContent("System architecture");

    fireEvent.click(screen.getByRole("button", { name: "Next DispoMonster architecture diagram" }));
    expect(counter).toHaveTextContent("02 / 05");
    expect(activeCaption(container)).toHaveTextContent("Security architecture: implemented");

    fireEvent.click(screen.getByRole("button", { name: "Previous DispoMonster architecture diagram" }));
    fireEvent.click(screen.getByRole("button", { name: "Previous DispoMonster architecture diagram" }));
    expect(counter).toHaveTextContent("05 / 05");
    expect(activeCaption(container)).toHaveTextContent("Expand–contract migration strategy");
  });

  it("jumps with the indicator dots", () => {
    const { container } = renderCarousel();
    const dots = within(screen.getByRole("group", { name: "Choose a diagram" })).getAllByRole("button");
    expect(dots).toHaveLength(5);
    expect(dots[0]).toHaveAttribute("aria-current", "true");
    fireEvent.click(screen.getByRole("button", { name: "Show diagram 4: Availability computation" }));
    expect(dots[3]).toHaveAttribute("aria-current", "true");
    expect(dots[0]).not.toHaveAttribute("aria-current");
    expect(screen.getByTestId("diagram-counter")).toHaveTextContent("04 / 05");
    expect(current(container)).toHaveAccessibleName("Inspect Availability computation");
    expect(dots[2]).toHaveAttribute("data-status", "proposed");
  });

  it("navigates with the arrow keys", () => {
    const { container } = renderCarousel();
    const next = screen.getByRole("button", { name: "Next DispoMonster architecture diagram" });
    fireEvent.keyDown(next, { key: "ArrowRight" });
    fireEvent.keyDown(next, { key: "ArrowRight" });
    expect(screen.getByTestId("diagram-counter")).toHaveTextContent("03 / 05");
    expect(activeCaption(container)).toHaveTextContent("Security architecture: proposed, not implemented");
    fireEvent.keyDown(next, { key: "ArrowLeft" });
    expect(screen.getByTestId("diagram-counter")).toHaveTextContent("02 / 05");
  });

  it("swipes between slides with a horizontal drag", () => {
    const { container } = renderCarousel();
    const track = container.querySelector<HTMLElement>(".arch-linear")!;
    track.setPointerCapture = () => undefined;
    track.hasPointerCapture = () => false;
    // jsdom has no PointerEvent, so send mouse-shaped pointer events that keep clientX.
    const pointer = (type: string, clientX: number) =>
      fireEvent(track, new MouseEvent(type, { bubbles: true, button: 0, clientX, clientY: 100 }));
    pointer("pointerdown", 300);
    pointer("pointermove", 200);
    pointer("pointerup", 180);
    expect(screen.getByTestId("diagram-counter")).toHaveTextContent("02 / 05");
    pointer("pointerdown", 100);
    pointer("pointermove", 200);
    pointer("pointerup", 220);
    expect(screen.getByTestId("diagram-counter")).toHaveTextContent("01 / 05");
  });

  it("labels every slide Implemented, Verified or Proposed, with the proposed slide never shown as built", () => {
    const { container } = renderCarousel();
    const badges = [...container.querySelectorAll<HTMLElement>('.arch-caption [data-testid="diagram-status"]')];
    expect(badges.map((b) => b.textContent)).toEqual([
      "Implemented",
      "Verified",
      "Proposed — not implemented",
      "Implemented",
      "Verified",
    ]);
    const proposed = container.querySelector<HTMLButtonElement>('.arch-card[data-status="proposed"]')!;
    expect(proposed).toHaveAccessibleName("Inspect Security architecture: proposed, not implemented");
    expect(proposed.querySelector("img")?.getAttribute("src")).toContain("security-architecture-proposed.png");
    expect(badges[2]).toHaveAttribute("data-status", "proposed");
    expect(badges[2].className).toMatch(/text-warning/);
    expect(activeCaption(container)).not.toHaveTextContent("Proposed");
  });

  it.each([
    ["de", "Umgesetzt", "Verifiziert", "Vorgeschlagen — nicht umgesetzt", "Diagramm 1 von 5", "Nächstes DispoMonster-Architekturdiagramm", "Sicherheitsarchitektur: vorgeschlagen, nicht umgesetzt"],
    ["fr", "En place", "Vérifié", "Proposé — non mis en œuvre", "Schéma 1 sur 5", "Suivant : schéma d’architecture DispoMonster", "Architecture de sécurité : proposée, non mise en œuvre"],
    ["en", "Implemented", "Verified", "Proposed — not implemented", "Diagram 1 of 5", "Next DispoMonster architecture diagram", "Security architecture: proposed, not implemented"],
  ] as const)("translates badges, counter and titles (%s)", (language, implemented, verified, proposed, position, next, proposedTitle) => {
    const { container } = renderIn(language);
    expect(diagramStatusLabels.proposed[language]).toBe(proposed);
    const badges = [...container.querySelectorAll<HTMLElement>('.arch-caption [data-testid="diagram-status"]')].map((b) => b.textContent);
    expect(badges).toEqual([implemented, verified, proposed, implemented, verified]);
    expect(screen.getByTestId("diagram-counter")).toHaveTextContent(position);
    fireEvent.click(screen.getByRole("button", { name: next }));
    fireEvent.click(screen.getByRole("button", { name: next }));
    expect(activeCaption(container)).toHaveTextContent(proposedTitle);
    expect(activeCaption(container)).toHaveTextContent(proposed);
    const flat = (text: string) => text.replace(/[\s\u00a0\u202f]+/g, " ");
    expect(flat(activeCaption(container).textContent ?? "")).toContain(flat(architectureSlides[2].description[language]));
  });

  it("opens the original PNG fullscreen, zooms, steps and closes on Escape with focus restored", () => {
    renderCarousel();
    const card = screen.getByRole("button", { name: "Inspect Security architecture: proposed, not implemented" });
    fireEvent.click(card);
    const dialog = screen.getByRole("dialog", { name: "Security architecture: proposed, not implemented" });
    expect(dialog.closest(".arch-inspect")).toHaveClass("dispo-carousel");
    const img = within(dialog).getByRole("img", { name: "Security architecture: proposed, not implemented" });
    expect(img.getAttribute("src")).toBe("/images/dispomonster/architecture/security-architecture-proposed.png");
    expect(within(dialog).getByTestId("diagram-status")).toHaveTextContent("Proposed — not implemented");
    expect(dialog).toHaveTextContent("03 / 05");

    const level = within(dialog).getByTestId("zoom-level");
    expect(level).toHaveTextContent("100%");
    expect(within(dialog).getByRole("button", { name: "Zoom out" })).toBeDisabled();
    fireEvent.click(within(dialog).getByRole("button", { name: "Zoom in" }));
    expect(level).toHaveTextContent("150%");
    expect(img.style.transform).toContain("scale(1.5)");
    fireEvent.keyDown(document, { key: "+" });
    expect(level).toHaveTextContent("225%");
    fireEvent.click(within(dialog).getByRole("button", { name: "Reset zoom" }));
    expect(level).toHaveTextContent("100%");

    fireEvent.keyDown(document, { key: "ArrowRight" });
    expect(screen.getByRole("dialog", { name: "Availability computation" })).toBeInTheDocument();
    expect(within(screen.getByRole("dialog")).getByTestId("diagram-status")).toHaveTextContent("Implemented");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Inspect Security architecture: proposed, not implemented" })).toHaveFocus();
  });

  it("is not rendered by the section while DispoMonster media is not approved", () => {
    expect(DISPOMONSTER_MEDIA_APPROVED).toBe(false);
    window.localStorage.clear();
    const { container } = render(
      <LanguageProvider>
        <DispomonsterArchitectureSection />
      </LanguageProvider>,
    );
    expect(screen.queryByTestId("dispomonster-architecture-carousel")).not.toBeInTheDocument();
    expect(container.querySelector('img[src*="dispomonster"]')).toBeNull();
    expect(screen.getByTestId("dispomonster-security-architecture")).toBeInTheDocument();
  });
});
