/**
 * The work (Upwork-safe) build is verified on its generated files by
 * scripts/check-work-build.mjs. These tests make sure that check really
 * fails on contact data and passes on demo-login data only.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

const script = resolve(__dirname, "../scripts/check-work-build.mjs");

function run(files: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), "work-build-"));
  mkdirSync(join(dir, "assets"));
  for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
  try {
    execFileSync(process.execPath, [script, dir, "--force"], { stdio: "pipe" });
    return { ok: true, out: "" };
  } catch (error) {
    return { ok: false, out: String((error as { stderr: Buffer }).stderr) };
  }
}

describe("check-work-build", () => {
  it("passes a bundle that only carries the demo logins", () => {
    expect(run({ "assets/a.js": 'const d={email:"waleyelnagdi7@gmail.com"},g={email:"nagdi9697@gmail.com"};' }).ok).toBe(true);
  });

  it.each([
    ["phone with spaces", 'x="+43 676 5119613"'],
    ["phone without spaces", 'x="tel:+436765119613"'],
    ["Applify address", 'x="waley.elnagdi@applify.at"'],
    ["ETAS address", 'x="waley.elnagdi@etas.at"'],
    ["any other address", 'x="someone@example.com"'],
    ["mailto link with an address", 'x="mailto:waleyelnagdi7@gmail.com"'],
    ["personal address beyond the single demo occurrence", 'a="waleyelnagdi7@gmail.com";b="waleyelnagdi7@gmail.com"'],
  ])("fails on %s", (_label, js) => {
    const result = run({ "assets/a.js": js });
    expect(result.ok).toBe(false);
    expect(result.out).toContain("FAILED");
  });

  it("checks HTML and subtitle files too, not only JavaScript", () => {
    expect(run({ "index.html": "<p>+43 676 5119613</p>" }).ok).toBe(false);
    expect(run({ "assets/en.vtt": "WEBVTT\n\nwaley.elnagdi@applify.at" }).ok).toBe(false);
  });
});
