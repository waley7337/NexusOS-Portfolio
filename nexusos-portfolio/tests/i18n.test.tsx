import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import App from "~/App";
import { LanguageSwitch } from "~/components/LanguageSwitch";
import { ProjectProgress } from "~/components/ProjectProgress";
import { translationCatalog, pick, type PortfolioLanguage } from "~/i18n/l10n";
import { LanguageProvider } from "~/i18n/language";
import { SECTIONS } from "~/sections/registry";
import { about } from "~/data/positioning";
import "~/data/assets";
import "~/data/ghostProtocol";
import "~/data/nexusos";
import "~/data/profile";
import "~/data/projects";
import "~/data/workflow";
import "~/data/positioning";
import "~/data/dispomonsterEngineering";
import "~/i18n/ui";

describe("portfolio languages", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
    document.documentElement.lang = "en";
    window.history.replaceState(null, "", "/#services");
  });

  it("stores a complete catalog with no empty language", () => {
    expect(translationCatalog().length).toBeGreaterThan(80);
    for (const entry of translationCatalog()) {
      for (const language of ["en", "de", "fr"] as const) {
        expect(entry[language].trim().length, language).toBeGreaterThan(0);
      }
    }
    for (const section of SECTIONS) {
      for (const language of ["en", "de", "fr"] as const) {
        expect(section.labels[language].trim().length).toBeGreaterThan(0);
        if (section.groupLabels) expect(section.groupLabels[language].trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("throws instead of falling back when a language is missing", () => {
    const incomplete = { en: "English only", de: "Nur Deutsch" } as Record<PortfolioLanguage, string>;
    expect(() => pick(incomplete, "fr")).toThrow(/Missing fr translation/);
  });

  it("offers English, Deutsch and Français and switches the visible UI without leaving the section", () => {
    render(<App />);
    expect(screen.getAllByRole("button", { name: "English" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("button", { name: "Deutsch" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("button", { name: "Français" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("button", { name: "English" })[0]).toHaveAttribute("aria-pressed", "true");

    expect(screen.getByRole("region", { name: "Services" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Request a technical consultation" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Overview" }).length).toBeGreaterThan(0);
    expect(document.title).toMatch(/Backend & Systems Engineer/);

    fireEvent.click(screen.getAllByRole("button", { name: "Français" })[0]);
    expect(window.location.hash).toBe("#services");
    expect(document.documentElement).toHaveAttribute("lang", "fr");
    expect(window.localStorage.getItem("nexusos-portfolio:language")).toBe("fr");
    expect(screen.getAllByRole("button", { name: "Français" })[0]).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("region", { name: "Services" })).toHaveTextContent("Architecture et développement backend");
    expect(screen.getAllByRole("link", { name: "Aperçu" }).length).toBeGreaterThan(0);
    expect(screen.queryByRole("link", { name: "Overview" })).not.toBeInTheDocument();
    expect(screen.queryAllByRole("link", { name: "Request a technical consultation" })).toHaveLength(0);
    expect(screen.getAllByRole("link", { name: "Demander un échange technique" }).length).toBeGreaterThan(0);
    expect(screen.getByRole("region", { name: "À propos" })).toHaveTextContent(about.positionBody.fr.replace(/[\u00a0\u202f]/g, " "));
    expect(screen.getByRole("region", { name: "Services" })).not.toHaveTextContent("Backend architecture & development");
    expect(document.title).toMatch(/Ingénieur backend et systèmes/);

    fireEvent.click(screen.getAllByRole("button", { name: "Deutsch" })[0]);
    expect(window.location.hash).toBe("#services");
    expect(screen.getByRole("region", { name: "Leistungen" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Technische Beratung anfragen" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Überblick" }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: "Ausgewählte Projekte" }).length).toBeGreaterThan(0);
    expect(screen.queryByRole("link", { name: "Selected work" })).not.toBeInTheDocument();
    expect(screen.getAllByText("In Entwicklung").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Nicht bewertet").length).toBeGreaterThan(0);
    expect(screen.queryByText("In Progress")).not.toBeInTheDocument();
    expect(screen.queryByText("Not assessed")).not.toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute("lang", "de");
  });

  it("switches the progress chrome in French without inventing a percentage", () => {
    render(
      <LanguageProvider>
        <LanguageSwitch />
        <ProjectProgress id="pentest-report-generator" />
        <ProjectProgress id="nexusos" />
      </LanguageProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Français" }));
    const pentest = screen.getByRole("progressbar", { name: "Pentest Report Generator (v1) avancement" });
    expect(pentest).toHaveAttribute("aria-valuetext", "Non évalué");
    expect(within(pentest.parentElement as HTMLElement).getByText("Non évalué")).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: "NexusOS avancement" })).toHaveAttribute("aria-valuenow", "82");
    expect(screen.getAllByText("En cours").length).toBeGreaterThan(0);
    expect(screen.getByText("Évalué le 16 octobre 2026")).toBeInTheDocument();
    expect(screen.queryByText("In Progress")).not.toBeInTheDocument();
    expect(screen.queryByText("Not assessed")).not.toBeInTheDocument();
  });
});
