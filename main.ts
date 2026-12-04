// This little program ships the finished poster.
// The artwork already exists as entry.png next to this file, so the
// program's only job is to place an exact copy of it where the
// competition harness expects output, creating that folder first.
// It touches no network, uses no randomness and renders nothing, so
// running it twice writes the same bytes twice.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

if (!existsSync(source)) {
  throw new Error("entry.png is missing next to main.ts; nothing to copy.");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const destination = join(outDir, "entry.png");
copyFileSync(source, destination);
