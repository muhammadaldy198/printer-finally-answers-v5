// Printer Finally Answers — v5 (rombak total)
// The office printer answers back: it jammed the termination letter,
// It measures success in copies that never arrived: three in, zero out.
// and the human still has a job because of it.
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I jammed your termination letter. Three copies, zero delivered. You're still hired.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(`Wrote ${outPath} (${ENTRY.length} chars)`);
