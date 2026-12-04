import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PART_A = "SOL targets $69.33 tomorrow, the 61.8% retracement of the ";
const PART_B = "$73.65-$62.35 slide, with flush-low defence at $62.35 intact; invalid under $66.59.";
const ENTRY = PART_A + PART_B;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
