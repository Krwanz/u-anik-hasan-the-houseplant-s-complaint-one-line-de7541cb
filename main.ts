import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Houseplant's Complaint, One Line — entry for make.fun.
// One text message the houseplant sends its owner after a week without water.
const line =
  "Seven days, no water, and you just photographed me for Instagram. I am dying, not modelling.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
