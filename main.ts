// Planet Earth v2.0 Patch Notes — make.fun entry
// Writes a single patch-note line to /output/entry.txt.
// Gate: UTF-8 text, 1-180 characters, not only whitespace.
// The line below is 110 characters: one fix, one consequence,
// straight engineer's face, no setup and no explanation.
// Deterministic: the line is a fixed constant, so every run
// produces the exact same file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fixed a bug where dryers silently uninstalled one sock per pair. Matched pairs now persist across wash cycles.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
