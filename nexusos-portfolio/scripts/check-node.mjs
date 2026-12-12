// Fails fast when the build or tests run on anything but the pinned Node major.
// Node 25+ ships a built-in Web Storage global that shadows jsdom's
// localStorage, which makes the test suite fail for reasons unrelated to the code.
import { readFileSync } from "node:fs";

const wanted = readFileSync(new URL("../.nvmrc", import.meta.url), "utf8").trim();
const actual = process.versions.node.split(".")[0];

if (actual !== wanted) {
  console.error(
    `Node ${wanted}.x is required (found ${process.versions.node}). ` +
      `Run \`nvm use\`, or put a Node ${wanted} binary first on PATH.`,
  );
  process.exit(1);
}
