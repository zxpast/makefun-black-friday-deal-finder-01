// Deal Ledger — black-friday-deal-finder-01 entry (Node 22, standard library only).
//
// The entry itself is just static files under app/: index.html, one
// stylesheet, ES modules, and the deal data in deals.js. Nothing it loads,
// styles, or shows comes from the network, and every deal links out to the
// store that sells it. This script is only the hand-in step: it copies app/
// and screenshots/ from next to this file into /output (or
// MAKEFUN_OUTPUT_DIR when run outside the grader) and writes
// /output/dossier.json through the vendored make.fun library — the summary
// the judge reads (screenshots, first-load files and bytes, source).
// vendor/makefun-frontend.ts must stay exactly as the kit shipped it: the
// scorer rebuilds the dossier from its own copy and compares the two
// byte for byte.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Copies one folder from beside this file into the output directory.
function copyFromRepo(name: string): void {
  cpSync(join(repoRoot, name), join(out, name), { recursive: true });
}

mkdirSync(out, { recursive: true });
copyFromRepo("app");
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(repoRoot, "screenshots"))) {
  copyFromRepo("screenshots");
}

// These limits mirror the scorer's own gates (reference/gate.json), so the
// dossier we hand in can never pass locally and fail there. text_max_bytes
// is the only one that changes the bytes written; the rest are guard rails
// that reject an oversized entry outright — over 4 screenshots, any
// screenshot past 256 KiB, over 993 entries inside app/, or app/ past
// 16 MiB. (app/ is counted next to /output's own 1000-entry ceiling, which
// also covers its screenshots/ folder and dossier.json.)
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
