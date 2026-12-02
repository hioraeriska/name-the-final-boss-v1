// Output contract: one short original boss name (1-60 chars).
// Written as raw bytes with no trailing newline, per the entry gate.
// "The Hollow Choir" — 16 chars, no newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Hollow Choir";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
