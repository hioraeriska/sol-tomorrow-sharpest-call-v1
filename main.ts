import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LEAD = "SOL targets $69.33 tomorrow, ";
const TAIL = "the 61.8% retracement of the $73.65-$62.35 slide, with flush-low defence at $62.35 intact; invalid under $66.59.";
const ENTRY = LEAD + TAIL;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
