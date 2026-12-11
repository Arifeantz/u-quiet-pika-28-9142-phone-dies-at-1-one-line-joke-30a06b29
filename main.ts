import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line: the phone spends its last percent on Mum, not the selfie —
// and the charger was in the tote all along.
const line =
  "At 1%, I skipped Priya's 47th selfie to text Mum 'home safe,' then died — while my charger sat smug and silent in her tote.";

// Harness sets MAKEFUN_OUTPUT_DIR; standalone runs write to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
