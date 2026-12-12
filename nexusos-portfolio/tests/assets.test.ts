import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { describe, expect, it } from "vitest";
import {
  caseStudy,
  implementationStatus,
  portfolioSummary,
  currentDesignShots,
  cv,
  folders,
  ghostLibraryFolders,
  ghostProtocolArchitecture,
  nexusCaseStudyPreviews,
  nexusLibraryFolders,
  projectSummaryRedacted,
} from "~/data/assets";

const root = path.resolve(__dirname, "..");
const publicDir = path.join(root, "public");
const all = [
  ...new Map(
    [...folders.flatMap((f) => f.assets), ...nexusCaseStudyPreviews].map((a) => [a.id, a]),
  ).values(),
];
const onDisk = (p: string) => fs.existsSync(path.join(publicDir, p));
const served = (p: string) => fs.readFileSync(path.join(publicDir, p));

/** Raw bytes plus every inflatable stream, so text inside compressed content streams is visible. */
function pdfPlainBytes(file: Buffer): string {
  const parts = [file.toString("latin1")];
  let at = 0;
  for (;;) {
    const start = file.indexOf("stream", at, "latin1");
    if (start < 0) break;
    const body = start + (file[start + 6] === 0x0d ? 8 : 7);
    const end = file.indexOf("endstream", body, "latin1");
    if (end < 0) break;
    try {
      parts.push(zlib.inflateSync(file.subarray(body, end)).toString("latin1"));
    } catch {
      /* not a flate stream */
    }
    at = end + 9;
  }
  return parts.join("\n");
}

const walk = (dir: string): string[] =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));

describe("asset registry", () => {
  it("every published asset and its preview exists under public/", () => {
    for (const a of all.filter((x) => x.status === "published")) {
      expect(onDisk(a.src), a.src).toBe(true);
      if (a.preview) expect(onDisk(a.preview), a.preview).toBe(true);
    }
  });

  it("withheld documents are never shipped as static files", () => {
    for (const a of all.filter((x) => x.status === "withheld")) {
      expect(onDisk(a.src), `${a.src} must not be in public/ while withheld`).toBe(false);
    }
  });

  it("asset ids are unique across folders", () => {
    const ids = folders.flatMap((f) => f.assets.map((a) => `${f.id}/${a.id}`));
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("personal documents", () => {
  it("withholds the CV and degree certificate from the public site", () => {
    expect(cv.status).toBe("withheld");
    expect(folders.flatMap((f) => f.assets).some((a) => a.id === cv.id)).toBe(false);
    expect(onDisk(cv.src)).toBe(false);
    expect(onDisk("/documents/education/licence-etudes-anglophones-strasbourg-2020.pdf")).toBe(false);
  });

  it("serves the edited NexusOS case study with its historical status", () => {
    expect(caseStudy.src).toBe("/documents/technical-documentation/nexusos-case-study.pdf");
    expect(caseStudy.meta.en).toContain("outdated relative to main");
    expect(served(caseStudy.src).subarray(0, 5).toString()).toBe("%PDF-");
  });

  it("publishes PDFs without educational background or developer positioning", () => {
    for (const asset of [caseStudy, portfolioSummary, implementationStatus]) {
      const plain = pdfPlainBytes(served(asset.src));
      for (const gone of ["Self-taught", "Software Developer", "Full-Stack"]) {
        expect(plain.includes(gone), `${asset.src} still contains ${gone}`).toBe(false);
      }
    }
  });

  it("withholds the project summary whose header contradicts the current positioning", () => {
    expect(projectSummaryRedacted.status).toBe("withheld");
    expect(onDisk(projectSummaryRedacted.src)).toBe(false);
  });
});

describe("links and screenshots", () => {
  it("never links the private repository", () => {
    const files = [...walk(path.join(root, "src")), path.join(root, "index.html")];
    for (const f of files) {
      const text = fs.readFileSync(f, "utf8");
      // The NexusOS demo card links to github.com/waley7337/NexusOS, the repository the owner named.
      // Redacted PDFs still must not contain that path. nexusos.com stays unpublished.
      expect(text, f).not.toMatch(/nexusos\.com/i);
    }
  });

  it("keeps each library on its own images and pins the Ghost Protocol architecture diagram", () => {
    const nexusSrcs = nexusLibraryFolders.flatMap((folder) => folder.assets.map((asset) => asset.src));
    const ghostSrcs = ghostLibraryFolders.flatMap((folder) => folder.assets.map((asset) => asset.src));
    expect(nexusSrcs.some((src) => src.includes("ghost-protocol"))).toBe(false);
    expect(ghostSrcs.some((src) => src.includes("/images/screenshots/") || src.includes("/images/architecture/"))).toBe(false);
    expect(new Set(ghostSrcs).size).toBe(ghostSrcs.length);
    expect(ghostProtocolArchitecture.map((asset) => asset.src)).toEqual([
      "/images/ghost-protocol/system-architecture.png",
      "/images/ghost-protocol/security-architecture.png",
    ]);
    const originals = fs
      .readdirSync(path.join(publicDir, "images/ghost-protocol"))
      .filter((name) => /\.(png|jpg)$/.test(name))
      .sort();
    expect(originals).toHaveLength(20);
    const ghostImages = ghostSrcs.filter((src) => src.startsWith("/images/"));
    expect(ghostImages.map((src) => src.split("/").pop()).sort()).toEqual(originals);
    expect(ghostSrcs.filter((src) => !src.startsWith("/images/"))).toEqual([
      "/documents/ghost-protocol/ghost-protocol-engineering-case-study.pdf",
    ]);
    expect(onDisk("/documents/ghost-protocol/ghost-protocol-engineering-case-study.pdf")).toBe(true);
    const bytes = fs.readFileSync(path.join(publicDir, "images/ghost-protocol/system-architecture.png"));
    expect(crypto.createHash("sha256").update(bytes).digest("hex")).toBe(
      "26d18cc9ea19383df38c9eb3f706977daaf9d76759a0741e0cde0878998c52dd",
    );
    expect(onDisk("/images/ghost-protocol/system-architecture.preview.webp")).toBe(true);
    expect(nexusLibraryFolders.map((folder) => [folder.label.en, folder.assets.length])).toEqual([
      ["Architecture & System Design", 2],
      ["Security & Access Control", 1],
      ["System & interface", 16],
      ["Project Documentation", 2],
    ]);
    expect(nexusLibraryFolders.every((folder) => folder.assets.length > 0)).toBe(true);
    expect(nexusCaseStudyPreviews.map((asset) => asset.title.en)).toEqual([
      "NexusOS — Engineering Case Study",
      "NexusOS — Portfolio Summary",
    ]);
    expect(ghostLibraryFolders.map((folder) => [folder.label.en, folder.assets.length])).toEqual([
      ["Technical Documentation", 1],
      ["Architecture & System Design", 1],
      ["Security & Access Control", 1],
      ["Workflow", 2],
      ["Web client", 4],
      ["Interface", 12],
    ]);
    expect(ghostLibraryFolders.every((folder) => folder.assets.length > 0)).toBe(true);
  });

  it("shows current-design screenshots only; legacy originals are not served", () => {
    for (const s of currentDesignShots) expect(s.src).toMatch(/^\/images\/screenshots\/current-design\//);
    expect(fs.existsSync(path.join(publicDir, "images/screenshots/legacy"))).toBe(false);
    expect(fs.existsSync(path.join(publicDir, "images/system"))).toBe(false);
    expect(fs.readdirSync(path.join(root, "assets/screenshots/legacy")).filter((f) => f.endsWith(".png"))).toHaveLength(16);
  });
});

describe("excluded projects", () => {
  it("contains no NeuroSecure reference in source, public assets, page metadata or tests' fixtures", () => {
    const roots = ["src", "public", "index.html", "vercel.json"].map((p) => path.join(process.cwd(), p));
    const hits: string[] = [];
    const walk = (p: string) => {
      if (!fs.existsSync(p)) return;
      if (fs.statSync(p).isDirectory()) return fs.readdirSync(p).forEach((f) => walk(path.join(p, f)));
      if (/neuro\s*-?\s*secure/i.test(fs.readFileSync(p).toString("latin1"))) hits.push(p);
    };
    roots.forEach(walk);
    expect(hits).toEqual([]);
  });
});
