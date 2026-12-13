// Verifies the generated files of the work (Upwork-safe) build, not the UI:
// no phone number and no contact email may appear in any emitted text file.
// Runs after every `npm run build`; it only enforces when PORTFOLIO_VARIANT=work
// (or --force, used by build:work).
//
// Exception, stated on purpose: the NexusOS and Ghost Protocol demo logins in
// src/data/demoAccess.ts are published credentials that must stay usable on
// the work site. One of them is the same address as the personal email, so
// that string can appear once per demo card, inside the demo-account data only.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, resolve, extname } from "node:path";

const dist = resolve(process.argv[2] ?? "dist");
const enforce = process.env.PORTFOLIO_VARIANT === "work" || process.argv.includes("--force");
if (!enforce) {
  console.log("check-work-build: not a work build, skipped");
  process.exit(0);
}

const FORBIDDEN = [
  { label: "phone", re: /\+?43[\s-]?676[\s-]?5119613|0676[\s-]?5119613|6765119613/ },
  { label: "Applify address", re: /waley\.elnagdi@applify\.at/i },
  { label: "ETAS address", re: /waley\.elnagdi@etas\.at/i },
  { label: "tel: link with a number", re: /tel:\+?\d/ },
  { label: "mailto: link with an address", re: /mailto:[\w.+-]+@/i },
];
const DEMO_ONLY = ["waleyelnagdi7@gmail.com", "nagdi9697@gmail.com"];
const TEXT = new Set([".js", ".mjs", ".css", ".html", ".json", ".svg", ".txt", ".vtt", ".xml", ".webmanifest", ".map"]);

const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(p);
  }
})(dist);

const problems = [];
let scanned = 0;
for (const file of files) {
  if (!TEXT.has(extname(file))) continue;
  scanned += 1;
  const text = readFileSync(file, "utf8");
  for (const { label, re } of FORBIDDEN) if (re.test(text)) problems.push(`${label} in ${file.slice(dist.length + 1)}`);
  for (const email of text.match(/[\w.+-]+@[\w-]+\.[\w.-]*[a-z]/gi) ?? []) {
    if (/\.(png|jpe?g|webp|svg|woff2?)$/i.test(email) || /^[\w.-]+@\d/.test(email)) continue; // asset@version strings
    if (!DEMO_ONLY.includes(email.toLowerCase())) problems.push(`email ${email} in ${file.slice(dist.length + 1)}`);
  }
  for (const email of DEMO_ONLY) {
    const n = text.split(email).length - 1;
    if (n > 1) problems.push(`${email} appears ${n} times in ${file.slice(dist.length + 1)} (demo data allows 1)`);
  }
}
if (problems.length) {
  console.error(`check-work-build: FAILED\n  ${[...new Set(problems)].join("\n  ")}`);
  process.exit(1);
}
console.log(`check-work-build: ${scanned} text files clean (demo logins only)`);
