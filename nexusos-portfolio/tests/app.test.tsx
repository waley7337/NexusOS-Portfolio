import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { cleanup, createEvent, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useUiStore } from "@/stores/ui";
import App from "~/App";
import { cv } from "~/data/assets";
import {
  DEMO_SIGN_IN_AVAILABLE,
  demoAccessPausedNote,
  demoSignInPaused,
  ghostDemoAccount,
  nexusDemoAccount,
  nexusGithub,
} from "~/data/demoAccess";
import { ghostDocs } from "~/data/ghostProtocol";
import { engineering } from "~/data/dispomonsterEngineering";
import { DISPOMONSTER_MEDIA_APPROVED } from "~/data/mediaApproval";
import { about, hero, position, proof, services } from "~/data/positioning";
import { walkthroughs } from "~/data/walkthroughs";
import { profile } from "~/data/profile";
import { PROJECT_TAB_LABELS, SECTIONS } from "~/sections/registry";

describe("App", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.localStorage.clear();
    document.documentElement.lang = "en";
    window.history.replaceState(null, "", "/");
    useUiStore.setState({ spaceStage: "off", isAuthEntryActive: false });
  });

  it("disables text selection on the page and leaves text fields selectable", () => {
    const css = readFileSync(path.join(process.cwd(), "src/styles/portfolio.css"), "utf8");
    expect(css).toMatch(/html\s*\{[^}]*-webkit-user-select:\s*none;/);
    expect(css).toMatch(/html\s*\{[^}]*user-select:\s*none;/);
    expect(css).toMatch(
      /html :is\(input, textarea, select, \[contenteditable="true"\]\)\s*\{[^}]*-webkit-user-select:\s*text;[^}]*user-select:\s*text;/s,
    );
  });

  it("opens on the star-entry door with the NexusOS space field", () => {
    render(<App />);
    const door = screen.getByTestId("star-entry");
    expect(door).toBeInTheDocument();
    expect(screen.getByTestId("space-field")).toHaveAttribute("data-space-stage", "idle");
    const menu = createEvent.contextMenu(door);
    fireEvent(door, menu);
    expect(menu.defaultPrevented).toBe(true);
    expect(screen.getByRole("button", { name: /enter portfolio/i })).toBeEnabled();
  });

  it("deep links skip the intro and render every section", () => {
    window.history.replaceState(null, "", "/#contact");
    render(<App />);
    expect(screen.getByTestId("portfolio-shell")).toBeInTheDocument();
    for (const name of [
      "Overview",
      "Services",
      "DispoMonster",
      "DispoMonster Engineering",
      "DispoMonster Architecture",
      "NexusOS",
      "NexusOS Workflow",
      "NexusOS Architecture",
      "NexusOS Library",
      "Ghost Protocol",
      "Ghost Protocol Workflow",
      "Ghost Protocol Architecture",
      "Ghost Protocol Library",
      "Selected work",
      "About",
      "Live demos & access",
      "Contact",
    ]) {
      expect(screen.getByRole("region", { name })).toBeInTheDocument();
    }
    for (const label of SECTIONS.map((section) => section.label)) {
      expect(screen.getAllByRole("link", { name: label }).length).toBeGreaterThanOrEqual(1);
    }
    const interfaceShot = screen.getByRole("img", { name: "Mission Control — dark" });
    const shotMenu = createEvent.contextMenu(interfaceShot);
    fireEvent(interfaceShot, shotMenu);
    expect(shotMenu.defaultPrevented).toBe(true);
    expect(screen.getByTestId("project-status")).toHaveTextContent(
      "actively developed software platform with core modules implemented and further development ongoing.",
    );
    expect(screen.getByRole("link", { name: "+43 676 5119613" })).toHaveAttribute("href", "tel:+436765119613");
  });

  it("publishes no educational background, CV download or degree", () => {
    window.history.replaceState(null, "", "/#overview");
    const { container } = render(<App />);
    expect(screen.queryByRole("region", { name: "CV" })).not.toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Education" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Download" })).not.toBeInTheDocument();
    const text = container.textContent ?? "";
    for (const term of ["Strasbourg", "Licence", "LISAA", "degree", "apprenticeship", "Ausbildung", "Diplom"]) {
      expect(text).not.toContain(term);
    }
    expect(container.querySelector('a[href^="/documents/cv"], a[href^="/documents/education"]')).toBeNull();
    expect(cv.status).toBe("withheld");
  });

  it("leads with the professional position, positioning and a direct call to action", () => {
    window.history.replaceState(null, "", "/#overview");
    render(<App />);
    const overview = screen.getByRole("region", { name: "Overview" });
    expect(within(overview).getByTestId("current-position")).toHaveTextContent("Backend & Systems Engineer at Applify GmbH, Austria");
    expect(overview).toHaveTextContent(position.positioning.en);
    expect(within(overview).getByRole("heading", { level: 1 })).toHaveTextContent(hero.headline.en);
    expect(overview).toHaveTextContent(hero.current.en);
    expect(within(overview).getByTestId("hero-primary-cta")).toHaveAttribute("href", "#contact");
    expect(within(overview).getByRole("link", { name: hero.secondaryCta.en })).toHaveAttribute("href", "#dispomonster");
    for (const item of proof) expect(overview).toHaveTextContent(item.value);
    const text = document.body.textContent ?? "";
    for (const phrase of [/passionate/i, /bringing ideas to life/i, /innovative solutions/i, /\bDeveloper\b(?! ID)/]) {
      expect(text).not.toMatch(phrase);
    }
  });

  it("lists every service with an outcome and a link to the work that proves it", () => {
    window.history.replaceState(null, "", "/#services");
    render(<App />);
    const region = screen.getByRole("region", { name: "Services" });
    for (const service of services) {
      const heading = within(region).getByRole("heading", { level: 3, name: service.title.en });
      const card = heading.closest("li") as HTMLElement;
      expect(card).toHaveTextContent(service.outcome.en);
      for (const link of service.proof) {
        expect(document.getElementById(link.href.slice(1))).not.toBeNull();
      }
    }
    expect(within(region).getByRole("link", { name: "Request a technical consultation" }).getAttribute("href")).toMatch(
      new RegExp(`^mailto:${profile.email}\\?subject=`),
    );
  });

  it("presents DispoMonster first as an in-page case study at Applify GmbH", () => {
    window.history.replaceState(null, "", "/#dispomonster");
    render(<App />);
    const ids = [...document.querySelectorAll("main section")].map((section) => section.id);
    expect(ids.slice(0, 7)).toEqual([
      "overview", "transparency", "contact", "services", "dispomonster", "dispomonster-engineering", "dispomonster-architecture",
    ]);
    expect(ids.indexOf("dispomonster-architecture")).toBeLessThan(ids.indexOf("nexusos"));
    const region = screen.getByRole("region", { name: "DispoMonster" });
    expect(region).toHaveTextContent("Applify GmbH");
    expect(region).toHaveTextContent("In development");
    expect(within(region).getByTestId("dispomonster-glance")).toHaveTextContent("Business problem");
    const overall = within(region).getByRole("progressbar", { name: /DispoMonster: tasks with pass evidence/i });
    expect(overall).toHaveAttribute("aria-valuenow", "32");
    expect(region).toHaveTextContent("133 of 414 in-scope tasks");
    const release = within(region).getByRole("progressbar", { name: /Production release, 12 December/i });
    expect(release).toHaveAttribute("aria-valuenow", "100");
    expect(region).toHaveTextContent("post-deployment soak test is still pending");
    expect(region).not.toHaveTextContent("still pending at the last verified production checkpoint");
    const engineeringRegion = screen.getByRole("region", { name: "DispoMonster Engineering" });
    for (const area of engineering.areas) {
      expect(within(engineeringRegion).getByRole("heading", { level: 3, name: area.title.en })).toBeInTheDocument();
      expect(engineeringRegion).toHaveTextContent(area.value.en);
    }
    const architectureRegion = screen.getByRole("region", { name: "DispoMonster Architecture" });
    expect(architectureRegion).toHaveTextContent("Disaster recovery is therefore not claimed");
    expect(document.querySelector('a[href^="/dispomonster"]')).toBeNull();
  });

  it("keeps unapproved DispoMonster media out of the page and out of public/", () => {
    window.history.replaceState(null, "", "/#dispomonster");
    render(<App />);
    const region = screen.getByRole("region", { name: "DispoMonster" });
    expect(DISPOMONSTER_MEDIA_APPROVED).toBe(false);
    expect(within(region).getByTestId("dispomonster-media-withheld")).toBeInTheDocument();
    expect(region.querySelector("video, img")).toBeNull();
    expect(document.querySelector('[src*="dispomonster"], [href*="/images/dispomonster"], [href*="/videos/dispomonster"]')).toBeNull();
    for (const dir of ["public/images/dispomonster", "public/videos/dispomonster"]) {
      expect(existsSync(path.join(process.cwd(), dir)), dir).toBe(false);
    }
  });

  it("keeps NexusOS sign-in links and the public application links", () => {
    window.history.replaceState(null, "", "/#nexusos");
    const { container } = render(<App />);
    const nexus = screen.getByRole("region", { name: "NexusOS" });
    const nexusLinks = [...nexus.querySelectorAll<HTMLAnchorElement>('a[href*="nexuops"]')];
    const loginLinksInNexus = nexusLinks.filter((anchor) => anchor.getAttribute("href") === "https://nexuops.com/login");
    const liveLinksInNexus = nexusLinks.filter((anchor) => anchor.getAttribute("href") === "https://nexuops.com");
    expect(loginLinksInNexus.length).toBeGreaterThanOrEqual(3);
    expect(liveLinksInNexus.map((anchor) => anchor.getAttribute("data-testid"))).toEqual([
      "nexusos-live-application-overview",
      "nexusos-open-live-overview",
    ]);
    expect(screen.getByTestId("live-app-link")).toHaveTextContent("Live app · sign in");
    expect(screen.getByTestId("live-app-note")).toHaveTextContent("Opens the sign-in page of the live NexusOS app.");
    expect(screen.getByTestId("live-app-note")).not.toHaveTextContent("No demo account");
    expect(within(nexus).getByRole("link", { name: "Open Demo" })).toHaveAttribute("href", "https://nexuops.com/login");
    expect(within(nexus).getByRole("progressbar", { name: "NexusOS completion" })).toHaveAttribute("aria-valuenow", "82");
    expect(container.querySelectorAll('input[type="password"]')).toHaveLength(0);
    expect(container.textContent).not.toMatch(/nexusos\.com|sk-|api[_-]?key|ghp_|AKIA/i);
  });

  it("opens a deep link on the requested section inside the shell", () => {
    window.history.replaceState(null, "", "/#demos");
    const spy = vi.spyOn(HTMLElement.prototype, "scrollIntoView").mockImplementation(() => {});
    render(<App />);
    const demos = document.getElementById("demos");
    expect(demos).not.toBeNull();
    expect(spy.mock.instances).toContain(demos);
    spy.mockRestore();
  });

  it("keeps demo links but pauses sign-in without rendering any credentials", () => {
    window.history.replaceState(null, "", "/#demos");
    const { container } = render(<App />);
    const demos = screen.getByRole("region", { name: "Live demos & access" });
    const nexus = within(demos.querySelector<HTMLElement>('[data-demo="NexusOS"]')!);
    const ghost = within(demos.querySelector<HTMLElement>('[data-demo="Ghost Protocol"]')!);
    expect(DEMO_SIGN_IN_AVAILABLE).toBe(false);
    expect(nexus.getByTestId("nexusos-open-live")).toHaveAttribute("href", "https://nexuops.com");
    expect(nexus.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", nexusGithub);
    expect(ghost.getByRole("link", { name: "Open Ghost Protocol Demo" })).toHaveAttribute(
      "href", "https://ghost-protocol-pi.vercel.app",
    );
    expect(nexus.getByTestId("nexusos-sign-in-paused")).toHaveTextContent(demoSignInPaused.en);
    expect(ghost.getByTestId("ghost-sign-in-paused")).toHaveTextContent(demoSignInPaused.en);
    expect(screen.getByTestId("demo-access-footer")).toHaveTextContent(demoAccessPausedNote.en);
    const text = container.textContent ?? "";
    expect(text).not.toContain(nexusDemoAccount.password);
    expect(text).not.toContain(ghostDemoAccount.password);
    expect(text).not.toContain(ghostDemoAccount.email);
  });

  it("hides every direct contact channel in the Upwork view", () => {
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/?view=upwork#contact");
    const { container } = render(<App />);
    expect(screen.getByTestId("upwork-contact")).toBeInTheDocument();
    expect(container.querySelector('a[href^="mailto:"], a[href^="tel:"]')).toBeNull();
    expect(container.textContent).not.toContain(profile.email);
    expect(container.textContent).not.toContain(profile.phone);
    expect(container.textContent).not.toMatch(/@applify\.at|@etas\.at/);
    expect(screen.getAllByRole("link", { name: "Message me on Upwork" })[0]).toHaveAttribute("href", "#contact");
    expect(container.querySelector('a[href="https://github.com/waley7337"]')).toBeNull();
    cleanup();
    window.history.replaceState(null, "", "/?view=full#contact");
    const stillUpwork = render(<App />);
    expect(stillUpwork.container.querySelector('a[href^="mailto:"]')).toBeNull();
    cleanup();
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/#contact");
    const full = render(<App />);
    expect(full.container.querySelector(`a[href^="mailto:${profile.email}"]`)).not.toBeNull();
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it("separates the personal contact from professional affiliations, with copy controls", async () => {
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/#contact");
    render(<App />);
    const independent = within(screen.getByTestId("contact-independent"));
    const orgs = within(screen.getByTestId("contact-affiliations"));
    expect(independent.getByTestId("contact-personal-email")).toHaveAttribute("href", `mailto:${profile.email}`);
    expect(orgs.getByTestId("contact-email-applify")).toHaveAttribute("href", "mailto:waley.elnagdi@applify.at");
    expect(orgs.getByTestId("contact-email-etas")).toHaveAttribute("href", "mailto:waley.elnagdi@etas.at");
    expect(orgs.getByRole("img", { name: "Applify GmbH logo" })).toBeInTheDocument();
    expect(orgs.getByRole("img", { name: "ETAS High-Tech Systems GmbH logo" })).toBeInTheDocument();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    fireEvent.click(orgs.getByRole("button", { name: "Copy email address waley.elnagdi@applify.at" }));
    expect(writeText).toHaveBeenCalledWith("waley.elnagdi@applify.at");
    expect(await orgs.findByText("Copied")).toBeInTheDocument();
  });

  it("keeps nav tabs in the same order as the page sections", () => {
    window.history.replaceState(null, "", "/#overview");
    render(<App />);
    const ids = [...document.querySelectorAll("main section")].map((section) => section.id);
    expect(ids).toEqual(SECTIONS.map((section) => section.id));
    const hrefs = (nav: Element) => [...nav.querySelectorAll("a")].map((link) => link.getAttribute("href"));
    const expected = SECTIONS.map((section) => `#${section.id}`);
    expect(hrefs(document.querySelector("aside nav") as Element)).toEqual(expected);
    expect(hrefs(document.querySelector("nav.portfolio-nav-scroll") as Element)).toEqual(expected);
    const labels = [...document.querySelectorAll("aside nav a")].map((link) => link.textContent);
    expect(labels.slice(labels.indexOf("DispoMonster"), labels.indexOf("DispoMonster") + PROJECT_TAB_LABELS.length)).toEqual([
      ...PROJECT_TAB_LABELS,
    ]);
    expect(ids.indexOf("ghost-protocol-library")).toBeLessThan(ids.indexOf("projects"));
    expect(ids.slice(0, 4)).toEqual(["overview", "transparency", "contact", "services"]);
    expect(ids.slice(-2)).toEqual(["projects", "demos"]);
    const groups = [...document.querySelectorAll("[data-nav-group]")].map((node) => ({ tag: node.tagName, text: node.textContent }));
    expect(groups).toEqual([
      { tag: "P", text: "DispoMonster" },
      { tag: "P", text: "NexusOS" },
      { tag: "P", text: "Ghost Protocol" },
      { tag: "P", text: "DispoMonster" },
      { tag: "P", text: "NexusOS" },
      { tag: "P", text: "Ghost Protocol" },
    ]);
    expect(document.querySelector("[data-nav-group] button, [data-nav-group] a")).toBeNull();
  });

  it("embeds captioned walkthroughs with localized chapters in the public project overviews", () => {
    window.history.replaceState(null, "", "/#nexusos");
    render(<App />);
    for (const [name, slug] of [["NexusOS", "nexusos"], ["Ghost Protocol", "ghost-protocol"]] as const) {
      // ByRole matches a string name against the full accessible name (exact by
      // default; `exact` is not a ByRole option), so "NexusOS" never matches
      // "NexusOS Workflow".
      const section = screen.getByRole("region", { name });
      const video = section.querySelector("video")!;
      expect(video).toHaveAttribute("controls");
      expect(video).toHaveAttribute("poster", `/videos/${slug}/poster.jpg`);
      expect(video.querySelector("source")).toHaveAttribute("src", `/videos/${slug}/walkthrough.mp4`);
      const captions = [...video.querySelectorAll('track[kind="captions"]')] as HTMLTrackElement[];
      expect(captions.map((track) => track.srclang)).toEqual(["en", "de", "fr"]);
      expect(video.querySelector('track[kind="chapters"]')).toHaveAttribute("src", `/videos/${slug}/chapters.en.vtt`);
      for (const file of ["walkthrough.mp4", "poster.jpg", "en.vtt", "de.vtt", "fr.vtt", "chapters.en.vtt", "chapters.de.vtt", "chapters.fr.vtt"]) {
        expect(existsSync(path.join(process.cwd(), "public/videos", slug, file)), `${slug}/${file}`).toBe(true);
      }
      const chapters = walkthroughs[slug].chapters;
      const list = within(section).getByRole("navigation", { name: /Chapters/ });
      const buttons = within(list).getAllByRole("button");
      expect(buttons).toHaveLength(chapters.length);
      expect(buttons[0]).toHaveTextContent(chapters[0].title.en);
      fireEvent.click(buttons[1]);
      expect(video.currentTime).toBeCloseTo(chapters[1].start, 1);
    }
  });

  it("shows Ghost Protocol screenshots and documentation cards", () => {
    window.history.replaceState(null, "", "/#ghost-protocol");
    render(<App />);
    const region = screen.getByRole("region", { name: "Ghost Protocol" });
    expect(within(region).getByTestId("ghost-project-status")).toHaveTextContent(
      "In progress. The web client is deployed. Password reset, signed public desktop builds and conflict-safe multi-device sync are not.",
    );
    expect(within(region).getByRole("progressbar", { name: "Ghost Protocol completion" })).toHaveAttribute("aria-valuenow", "78");
    expect(within(region).queryByRole("tablist")).not.toBeInTheDocument();
    expect(within(region).queryByRole("button", { name: "Previous Ghost Protocol screenshot" })).not.toBeInTheDocument();
    expect(within(region).queryByRole("button", { name: "Next Ghost Protocol screenshot" })).not.toBeInTheDocument();
    for (const title of ["Operations", "Mission lab", "Ranks"]) {
      expect(within(region).queryByRole("button", { name: `Inspect ${title}` })).not.toBeInTheDocument();
    }
    expect(within(region).getByRole("button", { name: "Boot sequence" })).toBeInTheDocument();
    for (const project of ["NexusOS", "Ghost Protocol"]) {
      const overview = screen.getByRole("region", { name: project });
      const name = `${project} live sign-in`;
      fireEvent.click(within(overview).getByRole("button", { name }));
      const preview = screen.getByRole("dialog", { name });
      expect(within(preview).getByRole("img", { name })).toBeInTheDocument();
      expect(within(preview).getByRole("link", { name: "Open in Full Resolution" })).toHaveAttribute(
        "href", expect.stringMatching(/live-sign-in\.jpg$/),
      );
      fireEvent.click(within(preview).getByRole("button", { name: "Close gallery" }));
    }
    expect(region.querySelector('[data-layout="horizontal"]')).not.toBeNull();
    const library = screen.getByRole("region", { name: "Ghost Protocol Library" });
    fireEvent.click(within(library).getByRole("button", { name: /Interface/ }));
    expect(within(library).getByRole("button", { name: "Boot sequence" })).toBeInTheDocument();
    expect(within(region).getAllByRole("link", { name: /^Open / })).toHaveLength(ghostDocs.length + 1);
    for (const entry of ghostDocs) {
      expect(within(region).getByRole("link", { name: `Open ${entry.title.en}` })).toHaveAttribute("href", entry.href);
    }
    expect(region).not.toHaveTextContent("waleyelnagdi7@gmail.com");
  });

  it("states the current position and separates own contribution from team work in About", () => {
    window.history.replaceState(null, "", "/#transparency");
    render(<App />);
    const tab = screen.getByRole("region", { name: "About" });
    expect(within(tab).getByTestId("about-position")).toHaveTextContent("Backend & Systems Engineer · Applify GmbH · Austria");
    expect(tab).toHaveTextContent(about.positionBody.en);
    expect(tab).toHaveTextContent(about.teamBody.en);
    expect(tab).toHaveTextContent(about.tools.en);
    for (const step of about.method) expect(tab).toHaveTextContent(step.en);
    expect(document.documentElement).toHaveAttribute("lang", "en");
  });

  it("switches positioning, case studies and navigation to German", () => {
    window.history.replaceState(null, "", "/#overview");
    render(<App />);
    fireEvent.click(screen.getAllByRole("button", { name: "Deutsch" })[0]);
    const overviewDe = screen.getByRole("region", { name: "Überblick" });
    expect(overviewDe).toHaveTextContent(hero.eyebrow.de);
    expect(overviewDe).toHaveTextContent(hero.headline.de);
    expect(overviewDe).not.toHaveTextContent(hero.headline.en);
    expect(screen.getByRole("region", { name: "Leistungen" })).toHaveTextContent(services[0].outcome.de);
    expect(screen.getByRole("region", { name: "DispoMonster-Engineering" })).toHaveTextContent(engineering.areas[3].decision.de);
    expect(screen.getByRole("region", { name: "Über mich" })).toHaveTextContent(about.positionBody.de);
    for (const label of ["DispoMonster-Architektur", "NexusOS-Arbeitsablauf", "Ghost-Protocol-Bibliothek"]) {
      expect(screen.getAllByRole("link", { name: label }).length).toBeGreaterThanOrEqual(1);
    }
    expect(screen.queryByRole("link", { name: "NexusOS Workflow" })).not.toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute("lang", "de");
    expect(window.localStorage.getItem("nexusos-portfolio:language")).toBe("de");

    cleanup();
    window.history.replaceState(null, "", "/#transparency");
    render(<App />);
    expect(screen.getByRole("region", { name: "Über mich" })).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute("lang", "de");
  });

  it("shows the NexusOS workflow without a floating motion", () => {
    window.history.replaceState(null, "", "/#overview");
    render(<App />);
    const workflow = screen.getByRole("region", { name: "NexusOS Workflow" });
    expect(workflow).toHaveTextContent(
      "NexusOS is developed using an iterative, modular full-stack development workflow designed to maintain clear separation of concerns, scalability, and maintainability.",
    );
    expect(within(workflow).getByText("Architecture & Codebase Structure")).toBeInTheDocument();
    expect(within(workflow).getByText("Deployment & Production")).toBeInTheDocument();
    expect(workflow).toHaveTextContent("Architecture → Implementation → Integration → Testing → Refinement → Deployment");
    expect(workflow).toHaveTextContent("React · TypeScript · FastAPI · PostgreSQL · Redis · Git · GitHub · Vercel · Railway · Cloudflare");
    fireEvent.click(screen.getAllByRole("link", { name: "NexusOS Workflow" })[0]);
    expect(workflow.dataset.spatial).toBeUndefined();
    expect(window.location.hash).toBe("#workflow");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    const css = readFileSync(path.join(process.cwd(), "src/styles/portfolio.css"), "utf8");
    expect(css).not.toMatch(/@keyframes (?:spatial-float|workflow-step-float|contact-window)/);
  });

  it("opens contact in the page instead of a floating window", () => {
    window.history.replaceState(null, "", "/#overview");
    render(<App />);
    fireEvent.click(screen.getAllByRole("link", { name: "Contact" })[0]);
    expect(window.location.hash).toBe("#contact");
    expect(document.getElementById("contact")?.dataset.contactPose).toBeUndefined();
    expect(document.getElementById("contact")?.dataset.spatial).toBeUndefined();
    expect(screen.queryByRole("dialog", { name: "Contact" })).not.toBeInTheDocument();
    const contact = screen.getByRole("region", { name: "Contact" });
    expect(within(contact).getByRole("link", { name: "Ghost Protocol" })).toHaveAttribute(
      "href",
      "https://ghost-protocol-pi.vercel.app",
    );
  });

  it("keeps architecture carousels and libraries specific to each project", () => {
    window.history.replaceState(null, "", "/#architecture");
    render(<App />);
    const nexusArch = screen.getByRole("region", { name: "NexusOS Architecture" });
    for (const img of nexusArch.querySelectorAll("img")) {
      expect(img.getAttribute("src") ?? "").not.toContain("ghost-protocol");
    }
    expect(within(nexusArch).getByRole("button", { name: "Inspect System Architecture" }).querySelector("img")).toHaveAttribute(
      "src",
      "/images/architecture/system-architecture.preview.webp",
    );
    expect(nexusArch.querySelector("[role='progressbar']")).toBeNull();

    const ghostArch = screen.getByRole("region", { name: "Ghost Protocol Architecture" });
    const ghostDiagram = within(ghostArch).getByRole("button", { name: "Inspect System Architecture" });
    expect(ghostDiagram.querySelector("img")).toHaveAttribute("src", "/images/ghost-protocol/system-architecture.preview.webp");
    for (const img of ghostArch.querySelectorAll("img")) {
      const src = img.getAttribute("src") ?? "";
      expect(src).toContain("/images/ghost-protocol/");
      expect(src).not.toContain("/images/architecture/");
      expect(src).not.toContain("/images/screenshots/");
    }
    expect(ghostArch).toHaveTextContent("preload bridge");
    expect(ghostArch).not.toHaveTextContent("Routers stay thin");
    expect(within(ghostArch).getByRole("button", { name: "Inspect Security Architecture" }).querySelector("img")).toHaveAttribute(
      "src",
      "/images/ghost-protocol/security-architecture.preview.webp",
    );
    expect(within(ghostArch).getAllByRole("button", { name: /Inspect / })).toHaveLength(2);
    fireEvent.click(ghostDiagram);
    const dialog = screen.getByRole("dialog", { name: "System Architecture" });
    expect(within(dialog).getByRole("img", { name: "System Architecture" })).toHaveAttribute(
      "src",
      "/images/ghost-protocol/system-architecture.png",
    );
    expect(within(dialog).getByRole("link", { name: "Open in Full Resolution" })).toHaveAttribute(
      "href",
      "/images/ghost-protocol/system-architecture.png",
    );
    expect(within(dialog).queryByRole("link", { name: "Download" })).not.toBeInTheDocument();

    const nexusLib = screen.getByRole("region", { name: "NexusOS Library" });
    const ghostLib = screen.getByRole("region", { name: "Ghost Protocol Library" });
    for (const img of nexusLib.querySelectorAll("img")) {
      expect(img.getAttribute("src") ?? "").not.toContain("ghost-protocol");
    }
    for (const img of ghostLib.querySelectorAll("img")) {
      const src = img.getAttribute("src") ?? "";
      expect(src).toMatch(/\/(images|documents)\/ghost-protocol\//);
      expect(src).not.toContain("/images/screenshots/");
      expect(src).not.toContain("/images/architecture/");
    }
    fireEvent.click(within(nexusLib).getByRole("button", { name: /System & interface/ }));
    expect(within(nexusLib).getByRole("button", { name: "Mission Control — dark" })).toBeInTheDocument();
    fireEvent.click(within(nexusLib).getByRole("button", { name: "Back to library" }));
    const caseStudy = within(nexusLib).getByTestId("nexus-case-study");
    expect(within(caseStudy).getByRole("button", { name: "NexusOS — Engineering Case Study" })).toBeInTheDocument();
    expect(within(caseStudy).queryByRole("button", { name: "NexusOS — Project Summary (redacted copy)" })).not.toBeInTheDocument();
    expect(within(caseStudy).getByRole("button", { name: "NexusOS — Portfolio Summary" })).toBeInTheDocument();
    expect(within(nexusLib).queryByRole("button", { name: "Boot sequence" })).not.toBeInTheDocument();
    fireEvent.click(within(ghostLib).getByRole("button", { name: /Workflow/ }));
    expect(within(ghostLib).getByRole("button", { name: "Development Roadmap" })).toBeInTheDocument();
    expect(within(ghostLib).queryByRole("button", { name: "Mission Control — dark" })).not.toBeInTheDocument();

    const ghostWorkflow = screen.getByRole("region", { name: "Ghost Protocol Workflow" });
    expect(within(ghostWorkflow).getByRole("button", { name: "Inspect Development Roadmap" })).toBeInTheDocument();
    expect(within(ghostWorkflow).getByRole("button", { name: "Inspect Engineering Case Study" })).toBeInTheDocument();
    expect(ghostWorkflow).toHaveTextContent("A roadmap is not a claim that later phases are operational.");
    expect(ghostWorkflow).not.toHaveTextContent("FastAPI");
    const nexusWorkflow = screen.getByRole("region", { name: "NexusOS Workflow" });
    expect(nexusWorkflow).not.toHaveTextContent("Development Roadmap");
  });
});
