// The Dinner Table Argument Line — entry program.
// Writes one single-sentence unpopular food opinion to /output/entry.txt.
// Node standard library only; runs offline; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Soup is a drink with delusions of dinner.`;

const points = [...TEXT].length;
if (points < 1 || points > 180) {
  throw new Error(`entry.txt must be 1..180 characters, got ${points}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${points} characters)`);
