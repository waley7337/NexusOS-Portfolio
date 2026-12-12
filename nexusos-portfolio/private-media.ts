/**
 * Client media that is not yet approved for publication.
 *
 * DispoMonster screenshots and the walkthrough video live in
 * `private-media/dispomonster/`, which is gitignored and vercelignored, so a
 * clone, a CI run or a Git-triggered deployment never contains them.
 *
 * A build includes them only when PORTFOLIO_DISPOMONSTER_MEDIA=approved is set
 * explicitly (local review, or after the client has approved publication).
 * Without it, the page shows a confidentiality notice instead, and the build
 * fails if any DispoMonster media reached the output by another route.
 */
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { PORTFOLIO_ROOT } from "./nexus.config";

export const PRIVATE_MEDIA_ROOT = path.join(PORTFOLIO_ROOT, "private-media");

/** Served path prefix → folder under private-media/. */
const MOUNTS: Record<string, string> = {
  "/images/dispomonster/": "dispomonster/images",
  "/videos/dispomonster/": "dispomonster/videos",
  "/documents/dispomonster/": "dispomonster/documents",
};

const TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
  ".vtt": "text/vtt; charset=utf-8",
};

export function dispomonsterMediaApproved(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.PORTFOLIO_DISPOMONSTER_MEDIA === "approved";
}

function resolveMounted(url: string): string | null {
  const pathname = decodeURIComponent(url.split("?")[0]);
  for (const [prefix, folder] of Object.entries(MOUNTS)) {
    if (!pathname.startsWith(prefix)) continue;
    const root = path.join(PRIVATE_MEDIA_ROOT, folder);
    const file = path.normalize(path.join(root, pathname.slice(prefix.length)));
    if (!file.startsWith(root + path.sep)) return null;
    return fs.existsSync(file) && fs.statSync(file).isFile() ? file : null;
  }
  return null;
}

function findLeaks(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const leaks: string[] = [];
  for (const prefix of Object.keys(MOUNTS)) {
    const mounted = path.join(dir, prefix);
    if (fs.existsSync(mounted)) leaks.push(path.relative(dir, mounted));
  }
  return leaks;
}

export function privateMedia(approved: boolean): Plugin {
  let outDir = "dist";
  return {
    name: "portfolio-private-media",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
      if (approved) {
        for (const folder of Object.values(MOUNTS)) {
          if (!fs.existsSync(path.join(PRIVATE_MEDIA_ROOT, folder))) {
            throw new Error(`PORTFOLIO_DISPOMONSTER_MEDIA=approved, but private-media/${folder} is missing.`);
          }
        }
      }
    },
    configureServer(server) {
      if (!approved) return;
      server.middlewares.use((req, res, next) => {
        const file = req.url ? resolveMounted(req.url) : null;
        if (!file) return next();
        const size = fs.statSync(file).size;
        const type = TYPES[path.extname(file)] ?? "application/octet-stream";
        const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? "");
        res.setHeader("Accept-Ranges", "bytes");
        res.setHeader("Content-Type", type);
        if (range) {
          const start = range[1] ? Number(range[1]) : 0;
          const end = range[2] ? Number(range[2]) : size - 1;
          res.statusCode = 206;
          res.setHeader("Content-Range", `bytes ${start}-${end}/${size}`);
          res.setHeader("Content-Length", end - start + 1);
          fs.createReadStream(file, { start, end }).pipe(res);
          return;
        }
        res.setHeader("Content-Length", size);
        fs.createReadStream(file).pipe(res);
      });
    },
    writeBundle() {
      if (approved) {
        for (const [prefix, folder] of Object.entries(MOUNTS)) {
          fs.cpSync(path.join(PRIVATE_MEDIA_ROOT, folder), path.join(outDir, prefix), { recursive: true });
        }
        return;
      }
      const leaks = findLeaks(outDir);
      if (leaks.length) {
        throw new Error(
          `Unapproved DispoMonster media reached the build output: ${leaks.join(", ")}. ` +
            "Keep it in private-media/ and build with PORTFOLIO_DISPOMONSTER_MEDIA=approved only after publication is approved.",
        );
      }
    },
  };
}
