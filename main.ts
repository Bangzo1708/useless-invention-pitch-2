// The Useless Invention Pitch Tank — round 2 entry.
// Writes one deterministic pitch line to /output/entry.txt.
// No network, no model calls, no randomness: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Chosen pitch (139 characters): the Polite Doorbell inverts its one job
// completely — it only rings when nobody is home — and the deadpan payoff
// ("the inconvenience of an actual visitor") closes on the strongest beat.
const PITCH =
  "Investors, meet the Polite Doorbell: it only rings when nobody's home, so you'll never again suffer the inconvenience of an actual visitor.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

// Gate check, mirroring the sealed scorer: 1–200 characters, not blank.
if (PITCH.length < 1 || PITCH.length > 200 || PITCH.trim().length === 0) {
  throw new Error(`Pitch must be 1-200 characters, got ${PITCH.length}`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, PITCH, "utf8");
